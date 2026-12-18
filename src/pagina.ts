// pagina.ts — trilingual page (EN default, PT, ES) for ARA 1761.
export const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1761 — Boxing Round Planner</title>
<style>
*{box-sizing:border-box}:root{--accent:#38bdf8}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#38bdf833,transparent 60%),linear-gradient(160deg,#070b13,#0b101c 55%,#070b13);color:#eef2f8;min-height:100vh}
.wrap{max-width:1140px;margin:0 auto;padding:28px 18px 48px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
.badge{color:var(--accent);font-weight:900;letter-spacing:.22em}
h1{font-size:clamp(28px,5vw,46px);margin:4px 0;line-height:1.05}h2{margin:0 0 14px;font-size:20px}
.sub{color:#9fb0c3;max-width:660px;line-height:1.5}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);padding:5px;border-radius:999px;border:1px solid rgba(255,255,255,.1)}
.langs button{border:0;background:transparent;color:#eef2f8;padding:8px 16px;border-radius:999px;cursor:pointer;font-weight:800}
.langs button.on{background:var(--accent);color:#08101c}
.grid{display:grid;gap:18px;margin-top:20px;grid-template-columns:1.05fr 1fr}
@media(max-width:860px){.grid{grid-template-columns:1fr}}
.card{background:rgba(17,24,39,.78);border:1px solid #38bdf855;border-radius:24px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.45);min-width:0}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:16px}
.metric{background:rgba(255,255,255,.05);border-radius:18px;padding:16px;min-width:0}
.metric b{font-size:clamp(22px,4vw,34px);display:block;color:var(--accent);overflow-wrap:anywhere}
.metric span,.fld span{color:#9fb0c3;font-size:13px}
form{display:flex;flex-wrap:wrap;gap:12px;align-items:end}
.fld{display:flex;flex-direction:column;gap:6px;flex:1 1 150px;min-width:0}
.fld.wide{flex:1 1 100%}
.fld.check{flex-direction:row;align-items:center;gap:10px;background:rgba(255,255,255,.04);padding:12px;border-radius:14px}
input,select,textarea{background:#0a0f1a;border:1px solid #334155;color:#eef2f8;border-radius:12px;padding:12px;font-size:16px;width:100%;font-family:inherit}
input[type=checkbox]{width:22px;height:22px;accent-color:var(--accent);flex:none}
button.go{background:var(--accent);color:#08101c;border:0;border-radius:999px;padding:13px 26px;font-weight:900;cursor:pointer}
button.ghost{background:transparent;color:var(--accent);border:1px solid var(--accent);border-radius:999px;padding:12px 20px;font-weight:800;cursor:pointer}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:9px 6px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left;overflow-wrap:anywhere}
th{color:var(--accent)}td:last-child,th:last-child{text-align:right}
.scroll{overflow-x:auto}
.motif-note{color:#9fb0c3;text-align:center}
.notes li{margin:6px 0;color:#cbd5e1}
.disclaimer{border-color:#f59e0b66;color:#e7dcc3;line-height:1.55}
footer{color:#8fa1b5;margin-top:22px;font-size:13px}
svg.bars{width:100%;height:auto;display:block}
.ring{position:relative;aspect-ratio:1;max-width:340px;margin:6px auto;border:3px solid var(--accent);border-radius:14px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 2px,transparent 2px 34px),linear-gradient(145deg,#0d2233,#0a1420);box-shadow:inset 0 0 0 10px rgba(56,189,248,.12),0 18px 40px rgba(0,0,0,.4)}.corner{position:absolute;width:34px;height:34px;border-radius:50%;cursor:pointer;border:3px solid #e2e8f0}.c1{top:-14px;left:-14px;background:#ef4444}.c2{top:-14px;right:-14px;background:#2563eb}.c3{bottom:-14px;left:-14px;background:#e2e8f0}.c4{bottom:-14px;right:-14px;background:#e2e8f0}.ring-center{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;letter-spacing:.2em;color:var(--accent);font-size:22px}
</style></head><body><div class="wrap">
<header><div><div class="badge">ARA 1761</div><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="grid">
<section class="card"><h2 data-i18n="hero"></h2><div class="ring" id="ring"><span class="corner c1" data-k="corner_red"></span><span class="corner c2" data-k="corner_blue"></span><span class="corner c3" data-k="corner_neutral"></span><span class="corner c4" data-k="corner_neutral"></span><div class="ring-center">ARA 1761</div></div><p class="motif-note" id="motifNote" data-i18n="corner_click"></p><div id="hero"></div><div class="metrics" id="metrics"></div></section>
<section class="card"><h2 data-i18n="inputs"></h2>
<form id="form"><label class="fld"><span data-i18n="in_rounds"></span><input id="f_rounds" type="number" step="any" value="6"></label><label class="fld"><span data-i18n="in_roundSeconds"></span><input id="f_roundSeconds" type="number" step="any" value="180"></label><label class="fld"><span data-i18n="in_restSeconds"></span><input id="f_restSeconds" type="number" step="any" value="60"></label><label class="fld"><span data-i18n="in_level"></span><select id="f_level"><option value="beginner" data-i18n="opt_beginner"></option><option value="intermediate" selected data-i18n="opt_intermediate"></option><option value="advanced" data-i18n="opt_advanced"></option></select></label><label class="fld"><span data-i18n="in_focus"></span><select id="f_focus"><option value="combinations" selected data-i18n="opt_combinations"></option><option value="footwork" data-i18n="opt_footwork"></option><option value="defense" data-i18n="opt_defense"></option><option value="conditioning" data-i18n="opt_conditioning"></option></select></label><button class="go" type="submit" data-i18n="calculate"></button>
<button class="ghost" type="button" id="demoBtn" data-i18n="demo"></button></form>
<h2 style="margin-top:20px" data-i18n="result"></h2><div id="rows"></div>
<div class="scroll" id="tableWrap"></div>
<h2 style="margin-top:18px" data-i18n="notes"></h2><ul class="notes" id="notes"></ul></section>
</div>
<section class="card disclaimer" style="margin-top:18px"><h2 data-i18n="disclaimer"></h2><p data-i18n="disclaimerText"></p></section>
<footer data-i18n="footer"></footer></div>
<script>
var I18N = {"en": {"subtitle": "Plan every round before the bell: combinations, footwork and corner notes.", "hero": "Ring canvas and corner plan", "inputs": "Your inputs", "calculate": "Calculate", "demo": "Load demo", "result": "Result", "notes": "Notes", "disclaimer": "Honest limits & safety", "footer": "ARA 1761 · local and private · 127.0.0.1:17610 · no data leaves this machine", "error": "Check the inputs and try again.", "language": "Language", "title": "Boxing Round Planner", "in_rounds": "Rounds", "in_roundSeconds": "Round seconds", "in_restSeconds": "Rest seconds", "in_level": "Level", "in_focus": "Focus", "opt_beginner": "Beginner", "opt_intermediate": "Intermediate", "opt_advanced": "Advanced", "opt_combinations": "Combinations", "opt_footwork": "Footwork", "opt_defense": "Defense", "opt_conditioning": "Conditioning", "m_session": "Session time", "m_work": "Work time", "m_punches": "Est. punches", "m_load": "Load score /100", "r_ratio": "Work : rest", "r_avgIntensity": "Average intensity", "r_corner": "Corner note", "r_recommendation": "Recommendation", "corner_breathe": "Breathe, hands up, jab to measure", "corner_angles": "Step off at angles after combinations", "corner_body": "Invest in the body, then go upstairs", "corner_finish": "Finish exchanges, do not admire your work", "rec_build": "Good base: add one round next week", "rec_hold": "Solid session: hold this structure", "rec_ease": "Heavy load: shorten rounds or add rest", "h_round": "Round", "h_combo": "Combination", "h_footwork": "Footwork cue", "h_intensity": "Intensity", "h_punches": "Punches", "combo_jab_cross": "Jab – cross", "combo_double_jab": "Double jab – cross", "combo_hook_body": "Jab – cross – hook to body", "combo_upper": "Jab – slip – uppercut", "combo_one_two_hook": "1–2 – hook – pivot", "combo_feint": "Feint – jab – cross to body", "foot_in_out": "In and out on the jab", "foot_pivot": "Pivot after the hook", "foot_lateral": "Lateral steps, never cross feet", "foot_cut_ring": "Cut the ring, small steps", "note_warmup": "Warm up 8–10 minutes and shadowbox before round one.", "note_guard": "Hands return to the chin after every punch.", "note_sparring": "Sparring only with a coach present and agreed intensity.", "corner_click": "Tap a corner of the ring", "corner_red": "Red corner: breathe and listen", "corner_blue": "Blue corner: water, ice, one instruction", "corner_neutral": "Neutral corner: reset your stance", "disclaimerText": "Training-planning aid only: boxing is a contact sport. Train under a qualified coach, use proper protective equipment, respect medical clearance and stop if you feel dizzy, hurt or unwell. This tool does not replace coaching or medical advice."}, "pt": {"subtitle": "Planeje cada round antes do gongo: combinações, footwork e notas do córner.", "hero": "Lona do ringue e plano dos córneres", "inputs": "Suas entradas", "calculate": "Calcular", "demo": "Carregar demo", "result": "Resultado", "notes": "Notas", "disclaimer": "Limites honestos e segurança", "footer": "ARA 1761 · local e privado · 127.0.0.1:17610 · nenhum dado sai desta máquina", "error": "Confira as entradas e tente de novo.", "language": "Idioma", "title": "Boxing Round Planner", "in_rounds": "Rounds", "in_roundSeconds": "Segundos por round", "in_restSeconds": "Segundos de descanso", "in_level": "Nível", "in_focus": "Foco", "opt_beginner": "Iniciante", "opt_intermediate": "Intermediário", "opt_advanced": "Avançado", "opt_combinations": "Combinações", "opt_footwork": "Footwork", "opt_defense": "Defesa", "opt_conditioning": "Condicionamento", "m_session": "Tempo da sessão", "m_work": "Tempo de trabalho", "m_punches": "Golpes estimados", "m_load": "Carga /100", "r_ratio": "Trabalho : descanso", "r_avgIntensity": "Intensidade média", "r_corner": "Nota do córner", "r_recommendation": "Recomendação", "corner_breathe": "Respire, mãos altas, jab para medir", "corner_angles": "Saia em ângulo após as combinações", "corner_body": "Invista no corpo e depois suba", "corner_finish": "Termine as trocas, não admire o golpe", "rec_build": "Boa base: adicione um round na próxima semana", "rec_hold": "Sessão sólida: mantenha esta estrutura", "rec_ease": "Carga pesada: encurte rounds ou aumente o descanso", "h_round": "Round", "h_combo": "Combinação", "h_footwork": "Dica de footwork", "h_intensity": "Intensidade", "h_punches": "Golpes", "combo_jab_cross": "Jab – direto", "combo_double_jab": "Jab duplo – direto", "combo_hook_body": "Jab – direto – gancho no corpo", "combo_upper": "Jab – esquiva – uppercut", "combo_one_two_hook": "1–2 – gancho – pivô", "combo_feint": "Finta – jab – direto no corpo", "foot_in_out": "Entra e sai no jab", "foot_pivot": "Pivô após o gancho", "foot_lateral": "Passos laterais, nunca cruze os pés", "foot_cut_ring": "Feche o ringue, passos curtos", "note_warmup": "Aqueça 8–10 minutos e faça sombra antes do primeiro round.", "note_guard": "As mãos voltam ao queixo após cada golpe.", "note_sparring": "Sparring só com treinador presente e intensidade combinada.", "corner_click": "Toque um córner do ringue", "corner_red": "Córner vermelho: respire e escute", "corner_blue": "Córner azul: água, gelo, uma instrução", "corner_neutral": "Córner neutro: reajuste a base", "disclaimerText": "Apenas ajuda de planejamento de treino: boxe é esporte de contato. Treine com treinador qualificado, use equipamento de proteção adequado, respeite liberação médica e pare se sentir tontura, dor ou mal-estar. Não substitui treinador nem orientação médica."}, "es": {"subtitle": "Planifica cada asalto antes de la campana: combinaciones, juego de pies y notas de la esquina.", "hero": "Lona del ring y plan de esquinas", "inputs": "Tus datos", "calculate": "Calcular", "demo": "Cargar demo", "result": "Resultado", "notes": "Notas", "disclaimer": "Límites honestos y seguridad", "footer": "ARA 1761 · local y privado · 127.0.0.1:17610 · ningún dato sale de esta máquina", "error": "Revisa los datos e inténtalo de nuevo.", "language": "Idioma", "title": "Boxing Round Planner", "in_rounds": "Asaltos", "in_roundSeconds": "Segundos por asalto", "in_restSeconds": "Segundos de descanso", "in_level": "Nivel", "in_focus": "Enfoque", "opt_beginner": "Principiante", "opt_intermediate": "Intermedio", "opt_advanced": "Avanzado", "opt_combinations": "Combinaciones", "opt_footwork": "Juego de pies", "opt_defense": "Defensa", "opt_conditioning": "Acondicionamiento", "m_session": "Tiempo de sesión", "m_work": "Tiempo de trabajo", "m_punches": "Golpes estimados", "m_load": "Carga /100", "r_ratio": "Trabajo : descanso", "r_avgIntensity": "Intensidad media", "r_corner": "Nota de la esquina", "r_recommendation": "Recomendación", "corner_breathe": "Respira, manos arriba, jab para medir", "corner_angles": "Sal en ángulo tras las combinaciones", "corner_body": "Invierte en el cuerpo y luego sube", "corner_finish": "Termina los intercambios, no admires tu golpe", "rec_build": "Buena base: añade un asalto la próxima semana", "rec_hold": "Sesión sólida: mantén esta estructura", "rec_ease": "Carga pesada: acorta asaltos o añade descanso", "h_round": "Asalto", "h_combo": "Combinación", "h_footwork": "Clave de pies", "h_intensity": "Intensidad", "h_punches": "Golpes", "combo_jab_cross": "Jab – directo", "combo_double_jab": "Doble jab – directo", "combo_hook_body": "Jab – directo – gancho al cuerpo", "combo_upper": "Jab – esquiva – uppercut", "combo_one_two_hook": "1–2 – gancho – pivote", "combo_feint": "Finta – jab – directo al cuerpo", "foot_in_out": "Entra y sal con el jab", "foot_pivot": "Pivota tras el gancho", "foot_lateral": "Pasos laterales, nunca cruces los pies", "foot_cut_ring": "Corta el ring, pasos cortos", "note_warmup": "Calienta 8–10 minutos y haz sombra antes del primer asalto.", "note_guard": "Las manos vuelven a la barbilla tras cada golpe.", "note_sparring": "Sparring solo con entrenador presente e intensidad acordada.", "corner_click": "Toca una esquina del ring", "corner_red": "Esquina roja: respira y escucha", "corner_blue": "Esquina azul: agua, hielo, una instrucción", "corner_neutral": "Esquina neutral: reajusta tu guardia", "disclaimerText": "Solo ayuda para planificar el entrenamiento: el boxeo es un deporte de contacto. Entrena con un entrenador cualificado, usa protección adecuada, respeta el apto médico y detente si te mareas, te duele o te sientes mal. No sustituye al entrenador ni al consejo médico."}};
var FIELDS = [{"id": "rounds", "type": "number"}, {"id": "roundSeconds", "type": "number"}, {"id": "restSeconds", "type": "number"}, {"id": "level", "type": "select"}, {"id": "focus", "type": "select"}];
var lang = localStorage.getItem("ara1761-lang") || "en";
if (!I18N[lang]) lang = "en";
var last = null;
function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function val(v){ v = String(v); return v.charAt(0) === "@" ? t(v.slice(1)) : v; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll(".langs button").forEach(function(b){ b.classList.toggle("on", b.dataset.lang === lang); });
  if (last) render(last);
}
document.querySelectorAll(".langs button").forEach(function(b){ b.onclick = function(){
  lang = b.dataset.lang; localStorage.setItem("ara1761-lang", lang); applyLang();
}; });
function render(d){
  last = d;
  document.getElementById("metrics").innerHTML = d.metrics.map(function(m){
    return '<div class="metric"><b>' + esc(val(m.v)) + '</b><span>' + esc(t("m_" + m.k)) + '</span></div>';
  }).join("");
  document.getElementById("rows").innerHTML = "<table>" + d.rows.map(function(r){
    return "<tr><td>" + esc(t("r_" + r.k)) + "</td><td>" + esc(val(r.v)) + "</td></tr>";
  }).join("") + "</table>";
  if (d.table && d.table.rows.length) {
    document.getElementById("tableWrap").innerHTML = "<table><tr>" +
      d.table.headers.map(function(h){ return "<th>" + esc(t("h_" + h)) + "</th>"; }).join("") + "</tr>" +
      d.table.rows.map(function(row){ return "<tr>" + row.map(function(c){ return "<td>" + esc(val(c)) + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</table>";
  } else document.getElementById("tableWrap").innerHTML = "";
  document.getElementById("notes").innerHTML = (d.notes || []).map(function(k){
    return "<li>" + esc(t(k)) + "</li>";
  }).join("");
  var values = d.hero.values, labels = d.hero.labels;
  var mx = Math.max.apply(null, values.concat([1]));
  var bw = 700 / Math.max(values.length, 1);
  var bars = values.map(function(v, i){
    var h = 18 + (v / mx) * 170, x = i * bw + 8, w = bw - 16;
    return '<rect x="' + x + '" y="' + (218 - h) + '" width="' + w + '" height="' + h + '" rx="9" fill="#38bdf8" opacity="' + (0.45 + 0.5 * v / mx) + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (208 - h) + '" fill="#eef2f8" font-size="15" font-weight="700" text-anchor="middle">' + v + '</text>' +
      '<text x="' + (x + w / 2) + '" y="240" fill="#9fb0c3" font-size="13" text-anchor="middle">' + esc(labels[i]) + '</text>';
  }).join("");
  document.getElementById("hero").innerHTML = '<svg class="bars" viewBox="0 0 700 252">' + bars + "</svg>";
}
function loadDemo(){ fetch("/api/demo").then(function(r){ return r.json(); }).then(render); }
document.getElementById("demoBtn").onclick = loadDemo;
document.getElementById("form").onsubmit = function(e){
  e.preventDefault();
  var body = {}, safety = {}, hasSafety = false;
  FIELDS.forEach(function(f){
    var el = document.getElementById("f_" + f.id);
    if (f.type === "number") body[f.id] = parseFloat(el.value);
    else if (f.type === "checkbox") { safety[f.id] = el.checked; hasSafety = true; }
    else if (f.type === "textarea") { try { body[f.id] = JSON.parse(el.value); } catch (err) { body[f.id] = []; } }
    else body[f.id] = el.value;
  });
  if (hasSafety) body.safety = safety;
  fetch("/api/plan", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)})
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(render)
    .catch(function(){ document.getElementById("rows").innerHTML = "<p>" + esc(t("error")) + "</p>"; });
};
document.querySelectorAll(".corner").forEach(function(c){c.onclick=function(){document.getElementById("motifNote").textContent=t(c.dataset.k);};});
applyLang(); loadDemo();
</script></body></html>
`;
