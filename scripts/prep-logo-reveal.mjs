import fs from "fs";

const svg = fs.readFileSync("public/logo.svg", "utf8");
const paths = [...svg.matchAll(/<path[^/]*\/>/g)].map((m) => m[0]);

const groups = {
  "shield-outer": [0],
  "shield-inner": [1],
  icon: [2, 41, 42, 43],
  accurate: [3, 4, 5, 6, 7, 8, 9, 10],
  "pest-control": Array.from({ length: 22 }, (_, i) => 11 + i),
  services: [
    ...Array.from({ length: 8 }, (_, i) => 33 + i),
    ...Array.from({ length: 8 }, (_, i) => 44 + i),
  ],
  registered: [52, 53],
};

const wrap = (name, idxs) =>
  `  <g data-logo="${name}">\n${idxs.map((i) => `    ${paths[i]}`).join("\n")}\n  </g>`;

const markup = `<svg width="318" height="160" viewBox="0 0 318 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="logo-reveal-svg">
${Object.entries(groups)
  .map(([name, idxs]) => wrap(name, idxs))
  .join("\n")}
</svg>`;

fs.writeFileSync(
  "src/components/logo-reveal-markup.ts",
  `/* Generated from public/logo.svg — run: node scripts/prep-logo-reveal.mjs */\nexport const LOGO_REVEAL_SVG = ${JSON.stringify(markup)} as const;\n`,
);

console.log("wrote src/components/logo-reveal-markup.ts");
