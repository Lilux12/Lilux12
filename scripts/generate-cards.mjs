import { showcase, projectArt } from "./showcase.mjs";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const colors = {
  "#2b1c15": "#0a090c",
  "#261811": "#0e0d11",
  "#36271f": "#201c24",
  "#423129": "#342e3c",
  "#783200": "#73300d",
  "#604003": "#523972",
  "#613f1f": "#483064",
  "#ffdcc0": "#e6d3ff",
  "#ffb690": "#ff9649",
  "#f8ddd1": "#fff1e5",
  "#dfc0b2": "#dfd2e0",
  "#542100": "#301303",
  "#eebf78": "#c6a4ff",
  "#eebd93": "#ffdc86",
  "#574237": "#503b32",
};
const stars = (x, y) =>
  `<g transform="translate(${x} ${y})"><path class="spark" fill="#ffb065" d="M0 -14Q1 -2 12 0Q1 2 0 14Q-1 2 -12 0Q-1 -2 0 -14"/><path class="spark" style="animation-delay:-1.3s" fill="#d6b7ff" d="M-25 -14Q-24 -7 -18 -6Q-24 -5 -25 2Q-26 -5 -32 -6Q-26 -7 -25 -14"/></g>`;
const halloween =
  `
<g transform="translate(744 85)"><g class="float">
<path fill="#d6bcff" d="M-39 33V0a39 39 0 0 1 78 0v34q0 12 -11 4t-19 0q-9 9 -18 0t-19 0q-11 8 -11 -5"/>
<g fill="#191020"><ellipse cx="-18" cy="-2" rx="5" ry="9"/><ellipse cx="4" cy="-2" rx="5" ry="9"/><ellipse cx="-7" cy="12" rx="4" ry="5"/></g>
</g></g>
<g transform="translate(219 228) rotate(-13)"><g class="float" style="animation-delay:-2s">
<path fill="#a5cb73" d="M-6 -26Q-9 -43 11 -49L17 -41Q4 -36 6 -23Z"/>
<ellipse cx="-17" rx="25" ry="30" fill="#ee6518"/><ellipse cx="17" rx="25" ry="30" fill="#ee6518"/><ellipse rx="23" ry="33" fill="#ff943b"/>
<path fill="#21121a" d="M-28 -4L-18 -18L-8 -3M28 -4L18 -18L8 -3M-27 4L-14 8V13H-8V9H9V13H15V8L27 4Q0 37 -27 4"/>
</g></g>` +
  stars(60, 55) +
  stars(656, 99) +
  stars(796, 164);
const css = `<style>
@media (prefers-reduced-motion:no-preference){
.spark,.float{transform-box:fill-box;transform-origin:center}
.spark{animation:glow 3.2s ease-in-out infinite}
.float{animation:hovering 4.5s ease-in-out infinite}
@keyframes hovering{0%,100%{transform:translateY(3px) rotate(-6deg)}50%{transform:translateY(-7px) rotate(6deg)}}
@keyframes glow{0%,100%{opacity:.55;transform:scale(.62)}50%{opacity:1;transform:scale(1.08)}}
}
</style>`;
function customize(name, svg) {
  svg = svg.replace(/#[a-f0-9]{6}\b/g, (c) => colors[c] || c);
  if (name === "hero" && !svg.includes('<image href="data:image/'))
    throw Error("Missing GitHub avatar");
  if (name === "hero") svg = svg.replace("#73300d", "#52210c");
  if (name === "project-lunarmod")
    svg = svg
      .replaceAll("#201c24", "#251b34")
      .replaceAll("#73300d", "#5a388a")
      .replaceAll("#ff9649", "#d2acff");
  if (name === "project-backrooms-lan")
    svg = svg.replaceAll("#201c24", "#301c14");
  if (name.startsWith("button-"))
    svg = svg.replace(
      /<path [^>]+\/>/,
      (path) => '<g class="float">' + path + "</g>",
    );
  if (name === "hero") {
    svg = svg.replace(
      /(<animate(?:Transform)? [^>]*?values=")([^"]+)(" keyTimes=")([^"]+)(" calcMode="discrete" dur=")([\d.]+)s" fill="freeze"/g,
      (_, tag, values, mid, times, end, duration) => {
        const total = Number(duration) + 9;
        const scaled = times
          .split(";")
          .map((t) => ((Number(t) * duration) / total).toFixed(5));
        return (
          tag +
          values +
          ";" +
          values.split(";").at(-1) +
          mid +
          scaled.join(";") +
          ";1" +
          end +
          total +
          's" repeatCount="indefinite"'
        );
      },
    );
  }
  if (name === "about") {
    const phone = showcase(svg, true).replace("</svg>", css + "</svg>");
    fs.writeFileSync("assets/expressive/badges-mobile.svg", phone);
    svg = showcase(svg);
  }
  if (name.startsWith("project-"))
    svg = svg.replace("</svg>", projectArt(name) + "</svg>");
  const extra =
    name === "hero"
      ? halloween
      : ["stack", "stats", "streak"].includes(name)
        ? stars(793, 46)
        : "";
  return svg.replace("</svg>", css + extra + "</svg>");
}
const temp = fs.mkdtempSync(join(tmpdir(), "expressive-"));
try {
  fs.copyFileSync("profile.json", join(temp, "profile.json"));
  execFileSync(process.execPath, [resolve("vendor/expressive/render.mjs")], {
    cwd: temp,
    stdio: "inherit",
  });
  const dir = "assets/expressive";
  fs.mkdirSync(dir, { recursive: true });
  let md = fs.readFileSync(join(temp, "README.md"), "utf8");
  md = md.replace(
    /^<a [^\n]*src="assets\/credit-light\.svg"[^\n]*<\/a>\r?\n\r?\n/m,
    "",
  );
  md = md.replace(
    /<picture>.*?<img src="assets\/([\w-]+)-light.svg"([^>]+)><\/picture>/g,
    (_, name, attrs) => {
      const svg = customize(
        name,
        fs.readFileSync(join(temp, "assets", name + "-dark.svg"), "utf8"),
      );
      const alias = {
        hero: "tema",
        about: "badges",
        "project-lunarmod": "lunar-app",
        "project-backrooms-lan": "backrooms-lan",
        "button-2": "download-lunar",
      };
      if (name === "hero") attrs = attrs.replace(/alt="[^"]*"/, `alt="Привет, я Тёма. ${JSON.parse(fs.readFileSync("profile.json","utf8")).hero.subtitle}"`);
      const target =
        name === "stats"
          ? "assets/stats.svg"
          : dir + "/" + (alias[name] || name) + ".svg";
      fs.writeFileSync(target, svg);
      const url =
        name === "stats"
          ? "https://raw.githubusercontent.com/Lilux12/Lilux12/main/assets/stats.svg?v=expressive3"
          : target;
      if (name === "about")
        return (
          '<picture><source media="(max-width: 600px)" srcset="assets/expressive/badges-mobile.svg"><img src="' +
          url +
          '" width="100%" alt="Достижения в проектах: 11 уровней, релиз LunarMod, кооператив до 8 игроков, мод для Minecraft, Bluetooth, три языка программирования"></picture>'
        );
      return '<img src="' + url + '"' + attrs + ">";
    },
  );
  const snake = await fetch(
    "https://raw.githubusercontent.com/Lilux12/Lilux12/output/github-snake-dark.svg",
  ).catch(() => null);
  if (snake?.ok) {
    const svg = await snake.text();
    if (svg.startsWith("<svg "))
      fs.writeFileSync(
        "assets/langs.svg",
        svg
          // Preserve the snake path above the calendar, remove the bottom progress bar.
          .replace(/<rect class="u [^>]+\/>/g, "")
          .replace(
            "<desc>",
            '<rect x="-16" y="-32" width="880" height="192" rx="32" fill="#0e0d11"/><desc>',
          )
          .replaceAll("100%{fill:var(--ce)}", "100%{fill:#985331}")
          .replaceAll("#FF7A1A", "#CFB5FF")
          .replaceAll("#1A1828", "#36303f")
          .replaceAll("#0C4A6E", "#794128")
          .replaceAll("#0369A1", "#b95822")
          .replaceAll("#0EA5E9", "#ff8b38")
          .replaceAll("#38BDF8", "#ffcc80"),
      );
  }
  fs.copyFileSync("assets/langs.svg", dir + "/snake.svg");
  md = md.replace(
    '<img src="assets/expressive/streak.svg"',
    '<img src="assets/expressive/snake.svg" width="100%" alt="Змейка на графике активности">\n\n<img src="assets/expressive/streak.svg"',
  );
  fs.writeFileSync("README.md", md);
  if (process.env.GITHUB_ACTIONS === "true")
    execFileSync("git", ["add", "--", "README.md", dir]);
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
