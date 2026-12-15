
/* FUNKE project result page.
   To change the content, edit only the PARTS list below.
   Keep the order = order of delivery. */

const PARTS = [
  { name: "Hamza : 202600000500 ", time: "12/6/2026, 4:27:30 PM", sentences: [
    "Deutschland hat viele Autos.",
    "Deutschland hat auch viele Maschinen.",
    "Viele Menschen arbeiten in Fabriken.",
    "Dort bauen sie neue Autos.",
    "Roboter helfen ihnen dabei."
  ] },

  { name: "moatz : 202600000564 ", time: "12/6/2026, 5:20:12 PM", sentences: [
    "Die Roboter arbeiten jeden Tag.",
    "Sie sind sehr schnell.",
    "Computer helfen den Robotern.",
    "Sie sparen Zeit.",
    "Die Arbeit ist jetzt leichter."
  ] },

  { name: "belal : 202600000568 ", time: "12/6/2026, 5:34:51 PM", sentences: [
    "Computer sind sehr wichtig.",
    "Sie sehen kleine Fehler.",
    "Sie helfen den Maschinen.",
    "Die Maschinen arbeiten besser.",
    "So bauen die Firmen gute Autos."
  ] },

  { name: "Amr : 202600000650 ", time: "12/6/2026, 6:12:51 PM", sentences: [
    "Viele Roboter arbeiten in großen Fabriken.",
    "Sie tragen große Kisten.",
    "Sensoren helfen den Maschinen.",
    "So gibt es weniger Probleme.",
    "Die Fabriken arbeiten jeden Tag."
  ] },

  { name: "zied : 202600005193 ", time: "12/6/2026, 6:28:48 PM", sentences: [
    "Die Fabriken sind sehr modern.",
    "Viele Computer helfen dort.",
    "KI hilft den Menschen.",
    "Sie findet kleine Fehler.",
    "Die Arbeit wird immer besser."
  ] },

  { name: "Marly : 202600001420 ", time: "12/6/2026, 7:28:07 PM", sentences: [
    "Die Autos sind jetzt sehr gut.",
    "Viele Menschen kaufen deutsche Autos.",
    "Sie mögen diese Autos.",
    "Die Fabriken brauchen viele Menschen.",
    "So haben viele Menschen Arbeit."
  ] },

  { name: "taim : 202600005237 ", time: "12/6/2026, 7:33:11 PM", sentences: [
    "Auch junge Menschen arbeiten dort.",
    "Sie lernen neue Dinge.",
    "Sie sehen viele Roboter.",
    "Auch Schulen lernen über KI.",
    "Deutschland hat eine gute Zukunft."
  ] },

  { name: "Nadine : 202600000421 ", time: "12/8/2026", sentences: [
    "Die jungen Menschen lernen viel.",
    "Sie arbeiten mit Robotern.",
    "Sie lernen auch am Computer.",
    "Sie bauen neue Maschinen.",
    "Sie helfen den Firmen."
  ] },

  { name: "amira : 202600003160 ", time: "12/8/2026", sentences: [
    "Die Firmen bekommen neue Maschinen.",
    "Die Maschinen arbeiten sehr schnell.",
    "Sie helfen bei der Arbeit.",
    "Die Autos werden immer besser.",
    "Viele Menschen kaufen sie."
  ] },

  { name: "Ahmed : 202600001092 ", time: "12/8/2026", sentences: [
    "Die Autos fahren in viele Länder.",
    "Viele Menschen mögen deutsche Autos.",
    "Die Firmen sind sehr froh.",
    "Sie bauen noch mehr Autos.",
    "Sie brauchen neue Ideen."
  ] },

  { name: "Mohamed : 202600000642", time: "12/8/2026", sentences: [
    "Neue Ideen sind sehr wichtig.",
    "Die Menschen lernen neue Dinge.",
    "Roboter helfen auch in Zukunft.",
    "Computer helfen den Menschen.",
    "Deutschland hat eine gute Zukunft."
  ] }
];

const $ = id => document.getElementById(id);

// Build elements safely using textContent.
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function renderStats() {
  const sentences = PARTS.reduce(
    (total, part) => total + part.sentences.length, 0
  );

  const names = new Set(
    PARTS.map(part => part.name.toLowerCase())
  );

  $("stats").replaceChildren();

  [
    [PARTS.length, "Contributions"],
    [sentences, "Sentences"],
    [names.size, "Contributors"]
  ].forEach(([n, label]) => {
    const box = el("div", "stat");
    box.append(
      el("b", "", n),
      el("span", "", label)
    );
    $("stats").append(box);
  });
}

function renderOrder() {
  $("order").replaceChildren();

  PARTS.forEach((p, i) => {
    const li = el("li");

    li.append(
      el("span", "n", i + 1),
      el("span", "", p.name),
      el("span", "t", p.time)
    );

    $("order").append(li);
  });
}

function renderParts() {
  $("parts").replaceChildren();

  PARTS.forEach((p, i) => {
    const card = el("article", "part");
    const head = el("header");

    head.append(
      el("span", "badge", "PART " + (i + 1)),
      el("span", "name", p.name),
      el("span", "time", p.time)
    );

    const ol = el("ol");

    p.sentences.forEach(sentence => {
      ol.append(el("li", "", sentence));
    });

    card.append(head, ol);
    $("parts").append(card);
  });
}

function renderFullText() {
  $("fulltext").replaceChildren();

  PARTS.forEach((p, i) => {
    const para = el("p");

    para.append(
      el("span", "by", "PART " + (i + 1) + " · " + p.name),
      document.createTextNode(" " + p.sentences.join(" "))
    );

    $("fulltext").append(para);
  });
}

function show(view) {
  const parts = view === "parts";

  $("parts").hidden = !parts;
  $("fulltext").hidden = parts;

  $("tab-parts").setAttribute(
    "aria-selected", String(parts)
  );

  $("tab-text").setAttribute(
    "aria-selected", String(!parts)
  );

  $("viewtitle").textContent =
    parts ? "By contributor" : "Full text";
}

function toast(msg) {
  const t = el("div", "toast", msg);

  t.setAttribute("role", "status");
  document.body.append(t);

  setTimeout(() => t.remove(), 1800);
}

async function copyText() {
  const text = PARTS.map((p, i) =>
    `Part ${i + 1} - ${p.name}\n` +
    p.sentences.map((s, j) => `${j + 1}. ${s}`).join("\n")
  ).join("\n\n");

  try {
    await navigator.clipboard.writeText(text);
    toast("Copied!");
  } catch {
    const ta = el("textarea");
    ta.value = text;

    document.body.append(ta);
    ta.select();

    try {
      const success = document.execCommand("copy");
      toast(success ? "Copied!" : "Copy not possible here");
    } catch {
      toast("Copy not possible here");
    }

    ta.remove();
  }
}

// Render page.
renderStats();
renderOrder();
renderParts();
renderFullText();

// Navigation.
$("tab-parts").onclick = () => show("parts");
$("tab-text").onclick = () => show("text");

// Actions.
$("copy").onclick = copyText;
$("print").onclick = () => window.print();
