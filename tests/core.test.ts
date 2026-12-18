import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, validate, DEMO_INPUT, InputError } from "../src/core.ts";
test("demo: six rounds, session 23:00, work 18:00", ()=>{
  const d = analyze(DEMO_INPUT);
  assert.equal(d.rounds.length, 6);
  assert.equal(d.totals.workSec, 1080);
  assert.equal(d.totals.sessionSec, 1380);
  assert.equal(d.metrics[0].v, "23:00");
});
test("demo intensities match the chart series", ()=>{
  assert.deepEqual(analyze(DEMO_INPUT).hero.values, [60,70,76,72,78,68]);
});
test("more rounds means more work and punches", ()=>{
  const a = analyze({...DEMO_INPUT, rounds:3}), b = analyze({...DEMO_INPUT, rounds:9});
  assert.ok(b.totals.workSec > a.totals.workSec && b.totals.punches > a.totals.punches);
});
test("advanced throws more punches than beginner", ()=>{
  const a = analyze({...DEMO_INPUT, level:"beginner"});
  const b = analyze({...DEMO_INPUT, level:"advanced"});
  assert.ok(b.totals.punches > a.totals.punches);
});
test("conditioning focus raises intensity", ()=>{
  const a = analyze({...DEMO_INPUT, focus:"defense"});
  const b = analyze({...DEMO_INPUT, focus:"conditioning"});
  assert.ok(b.totals.avgIntensity > a.totals.avgIntensity);
});
test("invalid inputs are rejected", ()=>{
  assert.throws(()=>validate({...DEMO_INPUT, rounds:0}), InputError);
  assert.throws(()=>validate({...DEMO_INPUT, rounds:99}), InputError);
  assert.throws(()=>validate({...DEMO_INPUT, level:"pro"}), InputError);
  assert.throws(()=>validate({...DEMO_INPUT, focus:"sparring"}), InputError);
  assert.throws(()=>validate(null), InputError);
});
test("result shape for the page", ()=>{
  const d = analyze(DEMO_INPUT);
  assert.equal(d.metrics.length, 4);
  assert.equal(d.table.rows.length, 6);
  assert.ok(d.notes.includes("note_sparring"));
});
