/* FUNKE project result page.
   To change the content, edit only the PARTS list below (keep the order = order of delivery). */

const PARTS = [
  { name: "Hamza", time: "12/6/2026, 4:27:30 PM", sentences: [
    "Deutschland hat viele Autos.",
    "Deutschland hat auch viele Maschinen.",
    "Viele Menschen arbeiten in Fabriken.",
    "Dort bauen sie neue Autos.",
    "Roboter helfen ihnen dabei."
  ] },
  { name: "moatz", time: "12/6/2026, 5:20:12 PM", sentences: [
    "Die Roboter arbeiten jeden Tag.",
    "Sie sind sehr schnell.",
    "Computer helfen den Robotern.",
    "Sie sparen Zeit.",
    "Die Arbeit ist jetzt leichter."
  ] },
  { name: "belal", time: "12/6/2026, 5:34:51 PM", sentences: [
    "Computer sind sehr wichtig.",
    "Sie sehen kleine Fehler.",
    "Sie helfen den Maschinen.",
    "Die Maschinen arbeiten besser.",
    "So bauen die Firmen gute Autos."
  ] },
  { name: "Amr", time: "12/6/2026, 6:12:51 PM", sentences: [
    "Viele Roboter arbeiten in großen Fabriken.",
    "Sie tragen große Kisten.",
    "Sensoren helfen den Maschinen.",
    "So gibt es weniger Probleme.",
    "Die Fabriken arbeiten jeden Tag."
  ] },
  { name: "zied", time: "12/6/2026, 6:28:48 PM", sentences: [
    "Die Fabriken sind sehr modern.",
    "Viele Computer helfen dort.",
    "KI hilft den Menschen.",
    "Sie findet kleine Fehler.",
    "Die Arbeit wird immer besser."
  ] },
  { name: "amira", time: "12/6/2026, 7:28:07 PM", sentences: [
    "Die Autos sind jetzt sehr gut.",
    "Viele Menschen kaufen deutsche Autos.",
    "Sie mögen diese Autos.",
    "Die Fabriken brauchen viele Menschen.",
    "So haben viele Menschen Arbeit."
  ] },
  { name: "taim", time: "12/6/2026, 7:33:11 PM", sentences: [
    "Auch junge Menschen arbeiten dort.",
    "Sie lernen neue Dinge.",
    "Sie sehen viele Roboter.",
    "Auch Schulen lernen über KI.",
    "Deutschland hat eine gute Zukunft."
  ] },
  { name: "Nadine", time: "12/8/2026", sentences: [
    "Die jungen Menschen lernen viel.",
    "Sie arbeiten mit Robotern.",
    "Sie lernen auch am Computer.",
    "Sie bauen neue Maschinen.",
    "Sie helfen den Firmen."
  ] },
  { name: "Marly", time: "12/8/2026", sentences: [
    "Die Firmen bekommen neue Maschinen.",
    "Die Maschinen arbeiten sehr schnell.",
    "Sie helfen bei der Arbeit.",
    "Die Autos werden immer besser.",
    "Viele Menschen kaufen sie."
  ] },
  { name: "Ahmed", time: "12/8/2026", sentences: [
    "Die Autos fahren in viele Länder.",
    "Viele Menschen mögen deutsche Autos.",
    "Die Firmen sind sehr froh.",
    "Sie bauen noch mehr Autos.",
    "Sie brauchen neue Ideen."
  ] },
  { name: "Mohamed", time: "12/8/2026", sentences: [
    "Neue Ideen sind sehr wichtig.",
    "Die Menschen lernen neue Dinge.",
    "Roboter helfen auch in Zukunft.",
    "Computer helfen den Menschen.",
    "Deutschland hat eine gute Zukunft."
  ] }
];


const $ = id => document.getElementById(id);
// Build elements with textContent only, so names/sentences are never interpreted as HTML.
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function renderStats() {
  const sentences = PARTS.reduce((n, p) => n + p.sentences.length, 0);
  const names = new Set(PARTS.map(p => p.name.toLowerCase()));
  [[PARTS.length, "Contributions"], [sentences, "Sentences"], [names.size, "Contributors"]].forEach(([n, label]) => {
    const box = el("div", "stat");
    box.append(el("b", "", n), el("span", "", label));
    $("stats").append(box);
  });
}

function renderOrder() {
  PARTS.forEach((p, i) => {
    const li = el("li");
    li.append(el("span", "n", i + 1), el("span", "", p.name), el("span", "t", p.time));
    $("order").append(li);
  });
}

function renderParts() {
  PARTS.forEach((p, i) => {
    const card = el("article", "part");
    const head = el("header");
    head.append(el("span", "badge", "PART " + (i + 1)), el("span", "name", p.name), el("span", "time", p.time));
    const ol = el("ol");
    p.sentences.forEach(s => ol.append(el("li", "", s)));
    card.append(head, ol);
    $("parts").append(card);
  });
}

function renderFullText() {
  PARTS.forEach((p, i) => {
    const para = el("p");
    para.append(el("span", "by", "PART " + (i + 1) + " · " + p.name), document.createTextNode(p.sentences.join(" ")));
    $("fulltext").append(para);
  });
}

function show(view) {
  const parts = view === "parts";
  $("parts").hidden = !parts;
  $("fulltext").hidden = parts;
  $("tab-parts").setAttribute("aria-selected", parts);
  $("tab-text").setAttribute("aria-selected", !parts);
  $("viewtitle").textContent = parts ? "By contributor" : "Full text";
}

function toast(msg) {
  const t = el("div", "toast", msg);
  t.setAttribute("role", "status");
  document.body.append(t);
  setTimeout(() => t.remove(), 1800);
}

async function copyText() {
  const text = PARTS.map((p, i) => `Part ${i + 1} - ${p.name}\n` + p.sentences.map((s, j) => `${j + 1}. ${s}`).join("\n")).join("\n\n");
  try { await navigator.clipboard.writeText(text); toast("Copied!"); }
  catch {
    const ta = el("textarea"); ta.value = text; document.body.append(ta); ta.select();
    try { document.execCommand("copy"); toast("Copied!"); } catch { toast("Copy not possible here"); }
    ta.remove();
  }
}

renderStats(); renderOrder(); renderParts(); renderFullText();
$("tab-parts").onclick = () => show("parts");
$("tab-text").onclick = () => show("text");
$("copy").onclick = copyText;
$("print").onclick = () => window.print();
