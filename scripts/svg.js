// Small helpers for hand-built animated SVG. No dependencies.
// Motion is CSS, so prefers-reduced-motion switches it off and everything stays readable.

const C = {
  bg: "#080d0b",
  panel: "#0e1613",
  line: "#1f3029",
  dim: "#7f968b",
  text: "#c6d6ce",
  bright: "#effaf4",
  green: "#3dff9a",
  amber: "#ffc04d",
};

const FONT = "ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Text with a forced width, so the layout is the same whichever monospace font the reader has.
function text(x, y, s, o = {}) {
  const size = o.size || 15;
  const width = [...s].length * size * 0.6;
  const left = o.right ? x - width : x;
  return (
    `<text xml:space="preserve" x="${left.toFixed(1)}" y="${y}" font-size="${size}" fill="${o.fill || C.text}"` +
    ` font-weight="${o.weight || 400}" textLength="${width.toFixed(1)}" lengthAdjust="spacingAndGlyphs"` +
    `${o.cls ? ` class="${o.cls}"` : ""}${o.style ? ` style="${o.style}"` : ""}>${esc(s)}</text>`
  );
}

// Seeded, so rebuilding without changes produces an identical file.
function random(seed) {
  let n = seed;
  return () => {
    n = (n * 1664525 + 1013904223) % 4294967296;
    return n / 4294967296;
  };
}

// The rain is made of real control and category IDs: ISO 27001 Annex A and NIST CSF 2.0.
const IDS = [
  "GV.OC", "GV.RM", "GV.RR", "GV.PO", "GV.OV", "GV.SC", "ID.AM", "ID.RA", "ID.IM", "PR.AA", "PR.AT",
  "PR.DS", "PR.PS", "PR.IR", "DE.CM", "DE.AE", "RS.MA", "RS.AN", "RS.CO", "RS.MI", "RC.RP", "RC.CO",
  "A.5.1", "A.5.15", "A.5.24", "A.5.28", "A.6.3", "A.7.2", "A.8.2", "A.8.8", "A.8.15", "A.8.28",
];

function rain(x0, x1, height, seed) {
  const r = random(seed);
  let out = "";
  for (let x = x0; x < x1; x += 19) {
    let chars = "";
    while (chars.length < 14) chars += IDS[Math.floor(r() * IDS.length)] + " ";
    chars = chars.trim();
    const span = chars.length * 15;
    const glyphs = [...chars]
      .map((ch, i) => {
        const last = i === chars.length - 1;
        const fade = (0.08 + (0.5 * i) / chars.length).toFixed(2);
        return `<text x="${x}" y="${i * 15}" fill="${last ? C.bright : C.green}" opacity="${last ? 0.85 : fade}">${ch}</text>`;
      })
      .join("");
    const dur = (6 + r() * 7).toFixed(1);
    const delay = (-r() * 13).toFixed(1);
    const rest = Math.round(r() * height - span * 0.6);
    out +=
      `<g class="drop" style="--from:${-span}px;--to:${height + 20}px;transform:translateY(${rest}px);` +
      `animation-duration:${dur}s;animation-delay:${delay}s">${glyphs}</g>`;
  }
  return `<g font-size="13" opacity="0.75">${out}</g>`;
}

const CSS = `
.drop{animation:drop 9s linear infinite}
@keyframes drop{from{transform:translateY(var(--from))}to{transform:translateY(var(--to))}}
.in{animation:in .35s ease-out backwards}
@keyframes in{from{opacity:0}}
.type{animation:type 1s backwards}
@keyframes type{from{clip-path:inset(-4px 100% -4px 0)}to{clip-path:inset(-4px 0 -4px 0)}}
.blink{animation:blink 1.1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.g1,.g2{opacity:0;animation:g1 5s steps(1) infinite}
.g2{animation-name:g2}
@keyframes g1{0%,91%,100%{opacity:0}92%{opacity:.9;transform:translate(-5px,1px)}94%{opacity:.7;transform:translate(4px,-1px)}96%{opacity:0}}
@keyframes g2{0%,91%,100%{opacity:0}92%{opacity:.8;transform:translate(5px,-1px)}95%{opacity:.6;transform:translate(-3px,1px)}97%{opacity:0}}
`;

const REDUCED = "@media (prefers-reduced-motion:reduce){*{animation:none!important}}";

function doc(w, h, label, body, css = "") {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">\n` +
    `<style>${CSS}${css}${REDUCED}</style>\n<g font-family="${FONT}">\n${body}\n</g>\n</svg>\n`
  );
}

// A heading that glitches for a moment every few seconds.
function glitch(x, y, s, size) {
  return (
    text(x, y, s, { size, weight: 700, fill: C.amber, cls: "g1" }) +
    text(x, y, s, { size, weight: 700, fill: C.green, cls: "g2" }) +
    text(x, y, s, { size, weight: 700, fill: C.bright })
  );
}

module.exports = { C, esc, text, rain, doc, glitch };
