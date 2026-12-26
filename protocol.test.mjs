import test from "node:test";
import assert from "node:assert/strict";
import { tasks, outcomes, record, report } from "./protocol.mjs";

test("each prompt has a distinct id and an observable criterion", () => {
  assert.equal(new Set(tasks.map(task => task.id)).size, 3);
  for (const task of tasks) assert.ok(task.prompt.length && task.criterion.length);
});
test("records trim notes and accept every defined outcome", () => {
  for (const outcome of outcomes) assert.deepEqual(record("washer", outcome, "  Opened ticket.  "), {taskId:"washer",outcome,note:"Opened ticket."});
});
test("incomplete, oversized or unknown observations are rejected", () => {
  for (const args of [["x","Stopped","Paused"],["washer","X","Paused"],["washer","Stopped","  "],["washer","Stopped","a".repeat(401)]]) {
    assert.throws(() => record(...args));
  }
});
test("partial rehearsal labels evidence and keeps missing tasks distinct", () => {
  const output = report("Rehearsal",[record("washer","With help","Rehearsed the carry step.")]);
  for (const expected of ["Practice only.","1 of 3 tasks","With help: 1","Stopped: 0","A torn jacket — Unrecorded"]) assert.ok(output.includes(expected));
});
test("observed session counts tasks and prints them in protocol order", () => {
  const entries = [...tasks].reverse().map(task => record(task.id,"Independent","Example fixture"));
  const output = report("Observed session", entries);
  assert.match(output, /Independent: 3/);
  assert.ok(output.indexOf("A torn jacket") < output.indexOf("A heavy washer"));
  assert.throws(() => report("Unknown",[]));
});
