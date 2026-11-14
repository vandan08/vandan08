// Generates assets/hero.svg: a terminal that types itself once, then idles on a blinking cursor.
// Run: node scripts/build-hero.js
// Edit LINES below, re-run, commit the SVG. No dependencies.
const fs = require("fs");
const path = require("path");

const W = 720;
const CW = 9; // forced character width (textLength), so layout is identical in every font
const X = 32;
const Y0 = 92;
const LH = 27;

const C = {
  bg: "#0d1117",
  bar: "#161b22",
  border: "#30363d",
  dim: "#7d8590",
  text: "#c9d1d9",
  bright: "#f0f6fc",
  teal: "#2dd4bf",
  amber: "#f2b84b",
};

// Keep every line at 73 characters or fewer.
const LINES = [
  { cmd: "whoami" },
  {
    out: [
      ["Vandan Sheth", C.bright, 700],
      [" · backend engineer · Ahmedabad, India", C.dim, 400],
    ],
  },
  { cmd: "cat focus.txt" },
  { out: [["I build security and reliability infrastructure in Java and Go.", C.text, 400]] },
  { cmd: "ls ~/live" },
  { out: [["portfolio/  lab/  concept-atlas/  ledgerline/  preflight/  credlayer/", C.teal, 400]] },
  { cmd: "cat now.txt" },
  { out: [["Taking Aegis (zero-trust IAM) to a public demo and v1.0.0.", C.amber, 400]] },
];

const H = Y0 + LINES.length * LH + 28;
const TYPE = 0.06; // seconds per character
const body = [];
const defs = [];
let t = 0.7;

function text(x, y, s, fill, weight, extra) {
  return (
    '<text xml:space="preserve" x="' + x + '" y="' + y + '" fill="' + fill + '" font-weight="' + weight +
    '" textLength="' + s.length * CW + '" lengthAdjust="spacingAndGlyphs"' + (extra || "") + ">" + s + "</text>"
  );
}

LINES.forEach(function (line, i) {
  const y = Y0 + i * LH;
  if (line.cmd) {
    const n = line.cmd.length;
    const x = X + 2 * CW;
    const widths = [];
    const xs = [];
    for (let k = 0; k <= n; k++) {
      widths.push(k * CW);
      xs.push(x + k * CW);
    }
    const dur = (n * TYPE).toFixed(2);
    const start = t + 0.35;
    // prompt
    body.push(
      '<g opacity="0"><set attributeName="opacity" to="1" begin="' + t.toFixed(2) + 's" fill="freeze"/>' +
        text(X, y, "$", C.teal, 700) + "</g>"
    );
    // typed command, revealed one character at a time
    defs.push(
      '<clipPath id="c' + i + '"><rect x="' + x + '" y="' + (y - 17) + '" height="24" width="0">' +
        '<animate attributeName="width" calcMode="discrete" values="' + widths.join(";") +
        '" begin="' + start.toFixed(2) + 's" dur="' + dur + 's" fill="freeze"/></rect></clipPath>'
    );
    body.push(text(x, y, line.cmd, C.bright, 400, ' clip-path="url(#c' + i + ')"'));
    // cursor that rides the command while it types
    const end = start + n * TYPE + 0.3;
    body.push(
      '<rect x="' + x + '" y="' + (y - 13) + '" width="8" height="17" fill="' + C.teal + '" opacity="0">' +
        '<set attributeName="opacity" to="0.9" begin="' + t.toFixed(2) + 's"/>' +
        '<animate attributeName="x" calcMode="discrete" values="' + xs.join(";") +
        '" begin="' + start.toFixed(2) + 's" dur="' + dur + 's" fill="freeze"/>' +
        '<set attributeName="opacity" to="0" begin="' + end.toFixed(2) + 's" fill="freeze"/></rect>'
    );
    t = end;
  } else {
    let x = X;
    const parts = line.out
      .map(function (p) {
        const s = text(x, y, p[0], p[1], p[2]);
        x += p[0].length * CW;
        return s;
      })
      .join("");
    body.push(
      '<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="' + t.toFixed(2) +
        's" dur="0.25s" fill="freeze"/>' + parts + "</g>"
    );
    t += 0.55;
  }
});

// final prompt with a cursor that keeps blinking
const yEnd = Y0 + LINES.length * LH;
body.push(
  '<g opacity="0"><set attributeName="opacity" to="1" begin="' + t.toFixed(2) + 's" fill="freeze"/>' +
    text(X, yEnd, "$", C.teal, 700) +
    '<rect x="' + (X + 2 * CW) + '" y="' + (yEnd - 13) + '" width="8" height="17" fill="' + C.teal + '">' +
    '<animate attributeName="opacity" calcMode="discrete" values="0.9;0" dur="1.1s" begin="' + t.toFixed(2) +
    's" repeatCount="indefinite"/></rect></g>'
);

const title = "vandan@ahmedabad: ~";
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H +
  '" role="img" aria-label="Terminal session introducing Vandan Sheth, backend engineer">\n' +
  "<defs>\n" +
  '<clipPath id="panel"><rect width="' + W + '" height="' + H + '" rx="12"/></clipPath>\n' +
  '<linearGradient id="sweep" x1="0" x2="1" y1="0" y2="0">' +
  '<stop offset="0" stop-color="' + C.teal + '" stop-opacity="0"/>' +
  '<stop offset="0.5" stop-color="' + C.teal + '"/>' +
  '<stop offset="1" stop-color="' + C.teal + '" stop-opacity="0"/></linearGradient>\n' +
  defs.join("\n") +
  "\n</defs>\n" +
  '<g clip-path="url(#panel)">\n' +
  '<rect width="' + W + '" height="' + H + '" fill="' + C.bg + '"/>\n' +
  '<rect width="' + W + '" height="44" fill="' + C.bar + '"/>\n' +
  '<rect y="44" width="' + W + '" height="1" fill="' + C.border + '"/>\n' +
  '<rect x="-260" y="0" width="260" height="2" fill="url(#sweep)">' +
  '<animate attributeName="x" values="-260;' + W + '" dur="5s" repeatCount="indefinite"/></rect>\n' +
  '<circle cx="26" cy="22" r="6" fill="#ff5f57"/><circle cx="46" cy="22" r="6" fill="#febc2e"/><circle cx="66" cy="22" r="6" fill="#28c840"/>\n' +
  '<g font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace" font-size="13">' +
  '<text x="' + (W / 2 - (title.length * 8) / 2) + '" y="27" fill="' + C.dim + '" textLength="' + title.length * 8 +
  '" lengthAdjust="spacingAndGlyphs">' + title + "</text></g>\n" +
  '<g font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace" font-size="15">\n' +
  body.join("\n") +
  "\n</g>\n</g>\n" +
  '<rect x="0.5" y="0.5" width="' + (W - 1) + '" height="' + (H - 1) + '" rx="12" fill="none" stroke="' + C.border + '"/>\n' +
  "</svg>\n";

const out = path.join(__dirname, "..", "assets", "hero.svg");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, svg);
console.log("wrote " + out + " (" + svg.length + " bytes, animation settles at " + t.toFixed(1) + "s)");
