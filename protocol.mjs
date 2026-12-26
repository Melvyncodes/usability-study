export const tasks = [
  { id: "jacket", title: "A torn jacket", prompt: "Your jacket has a torn sleeve. You can take it across town. Use Mend Ticket to decide what to do before leaving home.", criterion: "Produces the portable clothing ticket and identifies a question about clothing repair." },
  { id: "washer", title: "A heavy washer", prompt: "Your washing machine has stopped working. You cannot lift it. Use the planner to decide your next step.", criterion: "Produces the appliance ticket and explains why to contact the organiser before moving the item." },
  { id: "changed", title: "A change of plan", prompt: "You now have help carrying that same machine. Find out whether the advice changes.", criterion: "Revises the carry answer, generates a fresh ticket and identifies the new preparation step." }
];
export const outcomes = ["Independent", "With help", "Stopped"];
export const modes = ["Rehearsal", "Observed session"];

export function record(taskId, outcome, observation) {
  if (!tasks.some(task => task.id === taskId) || !outcomes.includes(outcome)) {
    throw new Error("Choose a task and an outcome.");
  }
  const note = observation.trim();
  if (!note || note.length > 400) throw new Error("Describe one action in 1 to 400 characters.");
  return { taskId, outcome, note };
}

export function report(mode, entries) {
  if (!modes.includes(mode)) throw new Error("Unknown session type.");
  const counts = outcomes.map(label => entries.filter(entry => entry.outcome === label).length);
  const lines = tasks.map(task => {
    const entry = entries.find(item => item.taskId === task.id);
    return entry ? `${task.title} — ${entry.outcome}\n  ${entry.note}` : `${task.title} — Unrecorded`;
  });
  return [`Field Record / ${mode}`, mode === "Rehearsal" ? "Practice only. Exclude from participant evidence." : "One observed session. Counts refer to tasks.",
    `${entries.length} of ${tasks.length} tasks recorded`, ...outcomes.map((label, i) => `${label}: ${counts[i]}`), "", ...lines].join("\n");
}
