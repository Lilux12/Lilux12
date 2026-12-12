// Original project badges. These are separate from GitHub's account achievements.
const sparkle = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path class="spark" d="M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10" fill="#fff2cf"/></g>`;
const badges = [
  [
    "Архитектор",
    "11 уровней Backrooms",
    "#ffae54",
    "#48250e",
    '<path fill="#442116" d="M-23 -20H23V20H-23Z"/><path fill="#ffb452" d="M-18 -16L-8 -7V8L-18 16M18 -16L8 -7V8L18 16"/><path fill="#ffdf91" d="M-18 -17H18L7 -7H-7M-18 17H18L7 9H-7"/><path d="M-9 -14H9M-4 -10H4" stroke="white" stroke-width="2"/><path fill="#fa7537" d="M-3 8V-2H3V8"/>',
  ],
  [
    "Лунный релиз",
    "LunarMod v0.9.3",
    "#c8a9ff",
    "#392556",
    '<path fill="#33204c" d="M4 -24A24 24 0 1 0 24 7A20 20 0 0 1 4 -24"/><path fill="#6543a4" d="M-20 1Q-6 28 20 12Q8 30 -10 19Z"/>' +
      sparkle(12, -10, 1.15) +
      sparkle(-3, 0, 0.5),
  ],
  [
    "Командная игра",
    "До 8 игроков по LAN",
    "#ff9c8b",
    "#522636",
    '<path d="M-14 14L0 -12L14 14Z" stroke="#542036" stroke-width="5" fill="none"/>' +
      [
        [0, -13],
        [-15, 13],
        [15, 13],
      ]
        .map(
          ([x, y]) =>
            `<g transform="translate(${x} ${y})"><circle r="11" fill="#472034"/><circle r="5" fill="#ffe1c1"/></g>`,
        )
        .join(""),
  ],
  [
    "Моддер",
    "Мод для Minecraft на Java",
    "#b9da91",
    "#243723",
    '<path d="M0 -24L23 -12V13L0 25L-23 13V-12Z" fill="#35251d"/><path d="M-19 -9L-2 0V20L-19 11Z" fill="#b77042"/><path d="M19 -9L2 0V20L19 11Z" fill="#805035"/><path d="M0 -20L19 -11L0 -2L-19 -11Z" fill="#96d653"/><path d="M-19 -9L-2 0V7L-8 4V8L-14 5V0L-19 -3Z" fill="#67ac3b"/><path fill="#437e36" d="M2 0L19 -9V-2L14 1V5L8 8V5L2 8Z"/>',
  ],
  [
    "На связи",
    "Синхронизация по Bluetooth",
    "#9acbff",
    "#202f51",
    '<rect x="-11" y="-28" width="22" height="56" rx="6" fill="#4163a7"/><rect x="-18" y="-20" width="36" height="40" rx="12" fill="#152342"/><path d="M-8 -7L7 6L0 12V-12L7 -6L-8 7" fill="none" stroke="#94e9ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
  ],
  [
    "Полиглот",
    "Java, Kotlin и JavaScript",
    "#ffc568",
    "#482a14",
    '<path d="M-10 -11L-22 0L-10 11M10 -11L22 0L10 11M4 -17L-4 17" stroke="#481f15" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none"/>',
  ],
];
export function showcase(base, mobile = false) {
  const width = mobile ? 560 : 840,
    height = mobile ? 621 : 444,
    cols = mobile ? 2 : 3;
  const head = base
    .slice(0, base.indexOf("</style>") + 8)
    .replace(
      /width="840" height="\d+" viewBox="0 0 840 \d+"/,
      `width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"`,
    );
  const text = (x, y, s, c, v) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" style="font-size:${s}px;font-weight:${s > 16 ? 670 : 450}">${v}</text>`;
  const medals = badges
    .map(([title, detail, c, bg, icon], i) => {
      const petals = Array.from(
        { length: 12 },
        (_, n) => `<circle transform="rotate(${n * 30})" cy="-32" r="13"/>`,
      ).join("");
      return `<g transform="translate(${(mobile ? 146 : 153) + 267 * (i % cols)} ${129 + 177 * Math.floor(i / cols)})">
 <rect x="-129" y="-58" width="258" height="168" rx="26" fill="${bg}" fill-opacity=".49"/>
 <g class="pop" style="animation-delay:${i * 0.13}s">
 <path fill="${c}" opacity=".68" d="M-25 16L-38 49L-21 43L-12 53L0 23L12 53L21 43L38 49L25 16Z"/>
 <g fill="${c}" class="spin" style="animation-duration:${36 + i * 4}s">${petals}</g>
 <circle r="36" fill="${bg}"/><circle r="33" fill="${c}"/><circle r="30" fill="none" stroke="#fff" stroke-opacity=".4"/>
 ${icon}
 <g transform="translate(52 -25)">${sparkle(0, 0)}</g><g transform="translate(-56 14) scale(.6)">${sparkle(0, 0)}</g>
 </g>${text(0, 76, 19, c, title)}${text(0, 97, 15, "#ece2ed", detail)}</g>`;
    })
    .join("");
  return (
    head +
    `<rect width="${width}" height="${height}" rx="32" fill="#0e0d11"/>
 <g transform="translate(46 38)"><circle r="20" fill="#683616"/><path fill="#ffca79" d="M-10 -10H10V-8H15Q15 4 7 4L2 8V11H8V14H-8V11H-2V8L-7 4Q-15 4 -15 -8H-10ZM-10 -5H-12Q-12 0 -9 1ZM10 -5H12Q12 0 9 1Z" fill-rule="evenodd"/></g>
 ${text(158, 46, 24, "#fff1e5", "Достижения")}
 <rect x="${width - 190}" y="21" width="165" height="34" rx="17" fill="#35283f"/>${text(width - 108, 43, 15, "#e1caff", "6 значков проектов")}
 ${medals}</svg>`
  );
}

export function projectArt(name) {
  if (name === "project-lunarmod")
    return `<g transform="translate(222 45)">
 <circle cx="23" cy="-4" r="27" fill="#bc95f4"/><circle cx="33" cy="-12" r="24" fill="#251b34"/>
 <path fill="#604494" d="M-115 31L-68 1L-43 17L-13 -6L39 26L66 8L107 31Z"/>
 <path fill="#8867c4" d="M-117 31L-62 17L-36 24L-16 13L12 23L47 4L106 31Z"/>
 <path fill="#382554" d="M-123 32L-72 26L-38 30L15 21L42 25L81 18L117 32Z"/>
 </g>${sparkle(155, 30, 0.8)}${sparkle(300, 42, 0.6)}`;
  return `<g transform="translate(218 46)"><path fill="#733615" d="M-114 -25H114L47 -8V16L114 31H-114L-47 16V-8Z"/>
 <path fill="#e58433" d="M-114 -25L-47 -8V16L-114 31M114 -25L47 -8V16L114 31"/>
 <path fill="#421f14" d="M-97 -14L-76 -10V22L-97 27M97 -14L76 -10V22L97 27"/>
 <path fill="#27120f" d="M-47 -8H47V16H-47Z"/><path fill="#ac5423" d="M-20 -5H20V16H-20Z"/><path fill="#27120f" d="M-9 0H9V16H-9Z"/>
 <path fill="#ffeca6" d="M-38 -22H38L27 -17H-27ZM-22 -14H22L15 -11H-15Z"><animate attributeName="opacity" values="1;1;.3;1;.5;1;1" keyTimes="0;.7;.72;.75;.77;.8;1" dur="5s" repeatCount="indefinite"/></path></g>`;
}
