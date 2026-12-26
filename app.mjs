import { tasks, outcomes, record, report } from "./protocol.mjs";

const byId = id => document.getElementById(id);
const drafts = new Map();
const saved = new Map();
let current = tasks[0];
const mode = byId("mode");
function guidance() {
  byId("guidance").textContent = mode.value === "Rehearsal"
    ? "Practise alone. The report marks every entry as rehearsal."
    : "Before starting, ask permission to observe and take anonymous notes. Stop if the participant wishes.";
}
mode.addEventListener("change", guidance);
guidance();
for (const outcome of outcomes) {
  const label = document.createElement("label");
  const radio = document.createElement("input");
  Object.assign(radio, { type: "radio", name: "outcome", value: outcome, required: true });
  label.append(radio, " " + outcome);
  byId("choices").append(label);
}
function warnOnExit(event){
  event.preventDefault();
  event.returnValue=true;
}
function markDraft() {
  window.addEventListener('beforeunload',warnOnExit);
  drafts.set(current.id, { outcome: byId("sheet").elements.outcome.value, note: byId("note").value });
  mode.disabled = true;
  saved.delete(current.id);
  byId("status").textContent = "Unsaved changes.";
  updateProgress();
}
function updateProgress() {
  byId("progress").textContent = saved.size + " of " + tasks.length + " tasks saved";
  byId("download").disabled = saved.size === 0;
  for (const task of tasks) {
    const button = byId(task.id);
    button.textContent = task.title + (saved.has(task.id) ? " · Saved" : drafts.has(task.id) ? " · Draft" : "");
    button.setAttribute("aria-current", task === current ? "step" : "false");
  }
}
function showTask(task) {
  current = task;
  byId("title").textContent = task.title;
  byId("prompt").textContent = task.prompt;
  byId("criterion").textContent = task.criterion;
  document.querySelector("details").open = false;
  const draft = drafts.get(task.id);
  for (const radio of byId("sheet").elements.outcome) radio.checked = radio.value === draft?.outcome;
  byId("note").value = draft?.note || "";
  byId("status").textContent = "";
  updateProgress();
}
for (const task of tasks) {
  const button = document.createElement("button");
  button.id = task.id;
  button.addEventListener("click", () => showTask(task));
  byId("tasks").append(button);
}
byId("sheet").addEventListener("input", markDraft);
byId("sheet").addEventListener("submit", event => {
  event.preventDefault();
  try {
    const entry = record(current.id, byId("sheet").elements.outcome.value, byId("note").value);
    drafts.set(current.id, entry);
    saved.set(current.id, entry);
    mode.disabled = true;
    byId("status").textContent = "Task saved.";
    updateProgress();
  } catch (error) { byId("status").textContent = error.message; }
});
byId("download").addEventListener("click", () => {
  if(drafts.size>saved.size&&!confirm("Unsaved drafts are excluded. Download only the saved tasks?"))return;
  const file = new Blob([report(mode.value, [...saved.values()])], {type: "text/plain;charset=utf-8"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "field-record-" + mode.value.toLowerCase().replace(" ", "-") + ".txt";
  link.click();
  if(drafts.size===saved.size)window.removeEventListener("beforeunload",warnOnExit);
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
showTask(current);


