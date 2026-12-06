/* FUNKE project result page.
   To change the content, edit only the PARTS list below (keep the order = order of delivery). */
const PARTS = [
  { name: "Hamza", time: "12/6/2026, 4:27:30 PM", sentences: [
    "Deutschland ist bekannt für seine vielen Autos und Maschinen.",
    "Viele Menschen arbeiten in deutschen Fabriken.",
    "Firmen wie BMW und Mercedes produzieren moderne Autos.",
    "Auch Roboter und KI helfen bei der Produktion.",
    "Die deutsche Industrie ist sehr wichtig für die Wirtschaft." ] },
  { name: "moatz", time: "12/6/2026, 5:20:12 PM", sentences: [
    "Maschinen sind sehr intelligent",
    "Sie lernen schnell",
    "Computer helfen den Menschen",
    "Sie sparen Zeit und Geld.",
    "Deutsche Firmen sind sehr stark." ] },
  { name: "belal", time: "12/6/2026, 5:34:51 PM", sentences: [
    "Dort prüfen smarte Computer die Qualität der Teile.",
    "Sie finden schnell jeden kleinen Fehler.",
    "Auch das maschinelle Lernen optimiert die Maschinen.",
    "Diese Technik spart viel Zeit und Geld.",
    "So bleibt die deutsche Wirtschaft weltweit stark." ] },
  { name: "Amr", time: "12/6/2026, 6:12:51 PM", sentences: [
    "Neue Roboter arbeiten jetzt in vielen großen Werken.",
    "Sie transportieren schwere Kisten sicher durch die Hallen.",
    "Auch smarte Sensoren kontrollieren alle wichtigen Maschinen.",
    "Das verhindert teure Pausen und lange Ausfälle.",
    "So läuft die Produktion Tag und Nacht weiter." ] },
  { name: "zied", time: "12/6/2026, 6:28:48 PM", sentences: [
    "Ingenieure planen neue Fabriken für die Zukunft.",
    "Dort steuern moderne Computer alle wichtigen Prozesse.",
    "KI erkennt Probleme sofort auf dem Bildschirm.",
    "Mitarbeiter prüfen diese Daten jeden Tag genau.",
    "Alle Betriebe modernisieren ihre Technik sehr schnell." ] },
  { name: "amira", time: "12/6/2026, 7:28:07 PM", sentences: [
    "Viele Kunden kaufen gerne Autos aus Deutschland.",
    "Sie loben die hohe Qualität der Fahrzeuge.",
    "Auch die digitale Technik begeistert viele Menschen.",
    "Moderne Fabriken nutzen dafür smarte KI.",
    "Das sichert Arbeitsplätze im ganzen Land." ] },
  { name: "taim", time: "12/6/2026, 7:33:11 PM", sentences: [
    "Junge Schüler lernen oft den Beruf im Betrieb.",
    "Dort sehen sie die modernen Roboter live.",
    "Viele Firmen suchen kluge Köpfe für die Technik.",
    "Auch die Universitäten forschen an neuer KI.",
    "So bekommt die Industrie gute Fachkräfte." ] }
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
