// Generates assets/hero.svg: a terminal that scans me instead of a host.
// Run: node scripts/build-hero.js
// Edit LINES below, re-run, commit the SVG. No dependencies.
const fs = require("fs");
const path = require("path");
const { C, text, rain, doc, glitch } = require("./svg");

const W = 720;
const X = 32;
const CW = 9; // 15px type
const Y0 = 190;
const LH = 25;
const COLS = [11, 10, 10]; // PORT, STATE, SERVICE

const row = (port, state, service, version, color) => {
  const cell = (s, i) => s.padEnd(COLS[i]);
  return { out: [[cell(port, 0), C.bright], [cell(state, 1), color], [cell(service, 2), C.bright], [version, C.text]] };
};

// Keep every line at 73 characters or fewer.
const LINES = [
  { cmd: "whoami" },
  { out: [["software engineer · application security → GRC", C.text]] },
  { cmd: "nmap -sV vandan" },
  { out: [["PORT       STATE     SERVICE   VERSION", C.dim]] },
  row("443/tcp", "open", "iam", "Aegis: OAuth2, OPA, tamper-evident logs", C.green),
  row("8443/tcp", "open", "vuln-mgmt", "ChainSentry: CVSS x EPSS x KEV ranking", C.green),
  row("9093/tcp", "open", "incident", "Vigil: alert dedup, append-only timeline", C.green),
  row("27001/tcp", "opening", "grc", "ISO 27001 + NIST CSF 2.0, studying now", C.amber),
  { cmd: "cat objective.txt" },
  { out: [["GRC analyst, with forensics as the second skill.", C.green]] },
];

const H = Y0 + LINES.length * LH + 24;
const body = [];
let t = 0.5;

LINES.forEach((line, i) => {
  const y = Y0 + i * LH;
  if (line.cmd) {
    const n = line.cmd.length;
    const dur = n * 0.055;
    body.push(
      text(X, y, "$", { fill: C.green, weight: 700, cls: "in", style: `animation-delay:${t.toFixed(2)}s` }) +
        text(X + 2 * CW, y, line.cmd, {
          fill: C.bright,
          cls: "type",
          style: `animation-duration:${dur.toFixed(2)}s;animation-delay:${(t + 0.2).toFixed(2)}s;animation-timing-function:steps(${n})`,
        })
    );
    t += dur + 0.4;
  } else {
    let x = X;
    const parts = line.out
      .map(([s, fill]) => {
        const el = text(x, y, s, { fill });
        x += [...s].length * CW;
        return el;
      })
      .join("");
    body.push(`<g class="in" style="animation-delay:${t.toFixed(2)}s">${parts}</g>`);
    t += 0.28;
  }
});

const yEnd = Y0 + LINES.length * LH;
body.push(
  `<g class="in" style="animation-delay:${t.toFixed(2)}s">` + text(X, yEnd, "$", { fill: C.green, weight: 700 }) +
    `<rect class="blink" x="${X + 2 * CW}" y="${yEnd - 13}" width="9" height="17" fill="${C.green}"/></g>`
);

const svg = doc(
  W, H,
  "Terminal session introducing Vandan Sheth, a software engineer moving from application security into GRC",
  `<defs><clipPath id="p"><rect width="${W}" height="${H}" rx="12"/></clipPath>` +
    `<linearGradient id="f" x1="0" x2="0" y1="0" y2="1"><stop offset="0.15" stop-color="${C.bg}" stop-opacity="0"/><stop offset="0.62" stop-color="${C.bg}"/></linearGradient></defs>` +
    `<g clip-path="url(#p)"><rect width="${W}" height="${H}" fill="${C.bg}"/>${rain(14, W, 150, 27001)}` +
    `<rect width="${W}" height="150" fill="url(#f)"/><rect y="149" width="${W}" height="${H - 149}" fill="${C.bg}"/></g>` +
    glitch(X, 132, "VANDAN SHETH", 46) +
    body.join("\n") +
    `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="none" stroke="${C.line}"/>`
);

const out = path.join(__dirname, "..", "assets", "hero.svg");
fs.writeFileSync(out, svg);
console.log(`wrote ${out} (${svg.length} bytes, settles at ${t.toFixed(1)}s)`);
