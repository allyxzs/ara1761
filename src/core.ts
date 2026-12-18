// core.ts — ARA 1761 Boxing Round Planner core (pure, testable, zero deps).
export class InputError extends Error {}
export interface RoundInput { rounds:number; roundSeconds:number; restSeconds:number; level:string; focus:string; }
export const DEMO_INPUT: RoundInput = { rounds:6, roundSeconds:180, restSeconds:60, level:"intermediate", focus:"combinations" };
const COMBOS: Record<string,string[]> = {
  combinations:["combo_jab_cross","combo_double_jab","combo_hook_body","combo_one_two_hook","combo_feint","combo_upper"],
  footwork:["combo_double_jab","combo_jab_cross","combo_one_two_hook","combo_feint","combo_hook_body","combo_upper"],
  defense:["combo_upper","combo_feint","combo_jab_cross","combo_double_jab","combo_hook_body","combo_one_two_hook"],
  conditioning:["combo_hook_body","combo_one_two_hook","combo_jab_cross","combo_upper","combo_double_jab","combo_feint"],
};
const FOOTWORK = ["foot_in_out","foot_lateral","foot_pivot","foot_cut_ring","foot_in_out","foot_pivot"];
const CORNERS = ["corner_breathe","corner_angles","corner_body","corner_finish"];
const PPM: Record<string,number> = { beginner:28, intermediate:42, advanced:58 };
const BASE: Record<string,number> = { beginner:54, intermediate:62, advanced:72 };
const WAVE = [-6,4,10,6,12,2,8,14,4,10,6,16];
function num(v:unknown, name:string, min:number, max:number):number {
  const x = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(x) || x < min || x > max) throw new InputError(name + " must be between " + min + " and " + max);
  return x;
}
export function validate(raw:any):RoundInput {
  if (!raw || typeof raw !== "object") throw new InputError("input must be a JSON object");
  const level = String(raw.level ?? "intermediate");
  const focus = String(raw.focus ?? "combinations");
  if (!(level in PPM)) throw new InputError("level must be beginner, intermediate or advanced");
  if (!(focus in COMBOS)) throw new InputError("focus must be combinations, footwork, defense or conditioning");
  return {
    rounds: Math.round(num(raw.rounds ?? 6, "rounds", 1, 15)),
    roundSeconds: Math.round(num(raw.roundSeconds ?? 180, "roundSeconds", 30, 300)),
    restSeconds: Math.round(num(raw.restSeconds ?? 60, "restSeconds", 10, 180)),
    level, focus,
  };
}
function fmtTime(sec:number):string {
  const m = Math.floor(sec/60), s = sec % 60;
  return m + ":" + String(s).padStart(2,"0");
}
export function analyze(raw:any):any {
  const input = validate(raw);
  const focusBonus = input.focus === "conditioning" ? 8 : input.focus === "combinations" ? 4 : 0;
  const rounds:any[] = [];
  for (let i=0;i<input.rounds;i++) {
    const intensity = Math.max(20, Math.min(98, BASE[input.level] + focusBonus + WAVE[i % WAVE.length]));
    const punches = Math.round(input.roundSeconds/60 * PPM[input.level] * intensity/70);
    rounds.push({ round:i+1, combo:COMBOS[input.focus][i % 6], footwork:FOOTWORK[i % FOOTWORK.length], intensity, punches });
  }
  const workSec = input.rounds * input.roundSeconds;
  const restSec = Math.max(0, input.rounds-1) * input.restSeconds;
  const sessionSec = workSec + restSec;
  const punches = rounds.reduce((s,r)=>s+r.punches,0);
  const avgIntensity = Math.round(rounds.reduce((s,r)=>s+r.intensity,0)/rounds.length);
  const load = Math.min(100, Math.round(avgIntensity*0.65 + input.rounds*3.2 + (input.roundSeconds/180)*8));
  const recommendation = load >= 82 ? "rec_ease" : load >= 58 ? "rec_hold" : "rec_build";
  return {
    input, rounds,
    metrics:[
      {k:"session", v:fmtTime(sessionSec)}, {k:"work", v:fmtTime(workSec)},
      {k:"punches", v:String(punches)}, {k:"load", v:String(load)},
    ],
    rows:[
      {k:"ratio", v:(input.roundSeconds/input.restSeconds).toFixed(1) + " : 1"},
      {k:"avgIntensity", v:String(avgIntensity)},
      {k:"corner", v:"@" + CORNERS[(input.rounds-1) % CORNERS.length]},
      {k:"recommendation", v:"@" + recommendation},
    ],
    table:{ headers:["round","combo","footwork","intensity","punches"],
      rows: rounds.map(r=>[String(r.round), "@"+r.combo, "@"+r.footwork, String(r.intensity), String(r.punches)]) },
    notes:["note_warmup","note_guard","note_sparring"],
    hero:{ labels:rounds.map(r=>"R"+r.round), values:rounds.map(r=>r.intensity) },
    totals:{ workSec, restSec, sessionSec, punches, avgIntensity, load },
  };
}
export function demoReport():string {
  const d = analyze(DEMO_INPUT);
  const lines = ["ARA 1761 — Boxing Round Planner (demo, 2026-12-18)",
    "6 rounds x 3:00, 1:00 rest, intermediate, combinations focus"];
  for (const r of d.rounds) lines.push("round " + r.round + ": intensity " + r.intensity + ", ~" + r.punches + " punches, " + r.combo.replace("combo_","").replace(/_/g," "));
  lines.push("session " + d.metrics[0].v + " | work " + d.metrics[1].v + " | est. punches " + d.totals.punches + " | load " + d.totals.load + "/100");
  lines.push("Warm up first; sparring only with a coach present. Not medical advice.");
  return lines.join("\n") + "\n";
}
