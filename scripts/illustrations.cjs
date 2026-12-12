const fs = require("fs");
process.chdir(require("path").join(__dirname, ".."));
fs.mkdirSync("assets/halloween", { recursive: true });
const orange = "#ff994f",
  lav = "#cfb5ff",
  white = "#fff1e5",
  black = "#0b090d";
const rect = (x, y, w, h, r, c) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const t = (x, y, s, v, c = white, b = 600) =>
  `<text x="${x}" y="${y}" font-size="${s}" font-weight="${b}" fill="${c}">${v}</text>`;
const path = (d, c) => `<path d="${d}" fill="${c}"/>`;
const group = (x, y, k, v) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${v}</g>`;
const star = (x, y, k, c) =>
  group(x, y, k, path("M0 -16Q2 -2 14 0Q2 2 0 16Q-2 2 -14 0Q-2 -2 0 -16", c));
const bat = (x, y, k) =>
  group(
    x,
    y,
    k,
    path(
      "M0 0L-5 -7L-6 0Q-16 -13 -34 -9Q-25 -5 -24 6Q-13 2 -10 12Q-4 9 0 17Q4 9 10 12Q13 2 24 6Q25 -5 34 -9Q16 -13 6 0L5 -7Z",
      black,
    ),
  );
function save(name, w, h, v, c = black) {
  fs.writeFileSync(
    "assets/halloween/" + name + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Segoe UI,Arial,sans-serif">${rect(0, 0, w, h, 40, c)}${v}</svg>\n`,
  );
}
const moon = Array.from(
  { length: 16 },
  (_, i) => `<circle transform="rotate(${i * 22.5})" cy="-108" r="44"/>`,
).join("");
const cat =
  path(
    "M-87 5L-82 -90Q-81 -99 -72 -93L-38 -63Q0 -74 38 -63L75 -92Q84 -99 84 -87L89 5Q83 56 0 56Q-81 56 -87 5",
    black,
  ) +
  path("M-73 -74L-53 -57L-74 -44M73 -74L53 -57L75 -44", "#694052") +
  [-1, 1]
    .map(
      (i) =>
        `<g transform="scale(${i} 1)"><ellipse cx="36" cy="-13" rx="18" ry="20" fill="#ffce71"/><ellipse cx="34" cy="-13" rx="7" ry="16"/><circle cx="30" cy="-21" r="3" fill="white"/><path d="M66 3l39 -9M66 11l38 6" stroke="${black}" stroke-width="4" stroke-linecap="round"/></g>`,
    )
    .join("") +
  path("M-6 3H6L0 9Z", "#ff9d98") +
  '<path d="M-12 11Q-6 19 0 9Q6 19 12 11" fill="none" stroke="#ffe0bf" stroke-width="3"/>';
const pumpkin =
  path("M-10 42Q-8 20 12 19L17 29Q4 31 7 44", "#90aa69") +
  [-49, 49, -27, 27, 0]
    .map(
      (x, i) =>
        `<ellipse cx="${x}" cy="86" rx="37" ry="${48 + i * 1.6}" fill="${["#e45213", "#e45213", "#ff761d", "#ff761d", "#ff9232"][i]}"/>`,
    )
    .join("") +
  path(
    "M-53 77L-34 55L-17 80M53 77L34 55L17 80M-54 91L-32 96L-32 105L-21 106L-21 98L24 98L24 105L35 103L35 95L54 91Q36 124 5 124L5 116L-6 116L-6 124Q-37 122 -54 91",
    black,
  ) +
  [-55, 55]
    .map(
      (x) =>
        `<rect x="${x - 16}" y="26" width="32" height="23" rx="11" fill="${black}"/>`,
    )
    .join("");
const ghost =
  path(
    "M-32 25V-4A32 32 0 0 1 32 -4V30Q31 42 21 33Q12 24 5 33Q0 41 -8 33Q-15 24 -23 33Q-34 41 -32 25",
    lav,
  ) +
  '<ellipse cx="-14" cy="-6" rx="4" ry="7"/><ellipse cx="3" cy="-6" rx="4" ry="7"/><ellipse cx="-6" cy="5" rx="4" ry="5"/>';
save(
  "banner",
  1000,
  356,
  rect(42, 36, 151, 39, 20, "#382318") +
    t(62, 62, 20, "@Lilux12", orange, 700) +
    star(167, 56, 0.65, orange) +
    t(40, 157, 72, "Привет, я", white, 700) +
    t(389, 157, 72, "Тёма", orange, 700) +
    t(44, 211, 27, "Делаю игры и моды для Minecraft.", white, 400) +
    t(44, 248, 27, "Паяю и прошиваю ESP32.", white, 400) +
    rect(43, 281, 232, 43, 22, lav) +
    t(64, 310, 21, "В коде с 10 лет", black, 700) +
    star(249, 303, 0.64, black) +
    group(
      789,
      178,
      1,
      `<g fill="${orange}"><circle r="125"/>${moon}</g>` +
        bat(-55, -108, 0.72) +
        bat(68, -103, 0.54) +
        group(0, 14, 1, cat + pumpkin),
    ) +
    group(
      904,
      239,
      0.94,
      '<g transform="rotate(14)"><animateTransform attributeName="transform" type="translate" values="0 0;0 -9;0 0" dur="3.6s" repeatCount="indefinite" additive="sum"/>' +
        ghost +
        "</g>",
    ) +
    [
      [602, 73, 1.3, lav],
      [632, 245, 0.8, white],
      [574, 297, 0.55, orange],
      [949, 58, 0.8, white],
      [934, 300, 1, orange],
      [705, 32, 0.5, white],
      [598, 176, 0.4, orange],
      [876, 316, 0.42, lav],
    ]
      .map((a) => star(...a))
      .join(""),
);
const arrow =
  '<path d="M427 64l24 -24m-22 0h22v22" stroke="currentColor" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const hall =
  path("M0 0H82V74H0Z", "#ffd999") +
  path("M0 0L30 24V52L0 74M82 0L53 24V52L82 74", "#f49e3c") +
  path("M0 74L30 52H53L82 74", "#a44b20") +
  rect(30, 24, 23, 28, 0, "#5e281d") +
  rect(35, 31, 13, 21, 0, black) +
  path("M24 5H58L52 12H30M34 16H48L46 20H36", "white") +
  path("M9 17L21 24V58L9 66M73 17L61 24V58L73 66", "#763b20");
const box =
  path("M0 17L41 0L82 17V61L41 79L0 61", "#b092ee") +
  path("M0 17L41 34L82 17L41 0", "#e5ceff") +
  path("M41 34L82 17V61L41 79", "#8257be") +
  path("M0 31L41 48L82 31V36L41 53L0 36", black) +
  path("M14 32L26 37V55L14 50", white);
for (let i = 0; i < 2; i++) {
  const c = i ? lav : orange;
  save(
    "project-" + (i ? "autosorter" : "backrooms"),
    494,
    276,
    group(34, 28, 0.92, i ? box : hall) +
      star(129, 41, 0.65, c) +
      `<g color="${c}">${arrow}</g>` +
      t(31, 158, 39, i ? "Auto Sorter" : "Backrooms LAN", white, 700) +
      t(
        32,
        199,
        23,
        i ? "Мод для Minecraft. Сортирует" : "Кооп-хоррор в браузере.",
        c,
        400,
      ) +
      t(
        32,
        231,
        23,
        i ? "предметы по сундукам." : "11 уровней и игра по сети.",
        c,
        400,
      ),
    i ? "#241b32" : "#301e16",
  );
}
const tags = [
  "C",
  "C++",
  "Python",
  "Java",
  "JS",
  "Node.js",
  "Three.js",
  "ESP32",
  "Git",
  "Linux",
];
let x = 22;
save(
  "tools",
  1000,
  94,
  tags
    .map((v, i) => {
      const w = [52, 81, 114, 83, 60, 117, 129, 114, 63, 87][i];
      const a =
        rect(
          x,
          20,
          w,
          54,
          i % 3 === 1 ? 16 : 27,
          ["#3d281c", "#332842", "#262326"][i % 3],
        ) +
        t(x + w / 2, 55, 22, v, [orange, lav, white][i % 3]).replace(
          "<text",
          '<text text-anchor="middle"',
        );
      x += w + 6;
      return a;
    })
    .join(""),
);
save(
  "footer",
  1000,
  108,
  group(65, 54, 0.85, ghost) +
    star(119, 37, 0.6, orange) +
    t(171, 65, 30, "Открыт к идеям и совместным проектам!", black, 700) +
    star(903, 54, 1.6, black) +
    star(945, 34, 0.7, black),
  orange,
);
