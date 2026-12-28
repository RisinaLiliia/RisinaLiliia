export const palette = [
  "#834c56",
  "#ac8082",
  "#657879",
  "#a29381",
  "#887888",
  "#c7bbb0",
];

export const cardSize = { width: 600, height: 372 };
export const inset = 36;

// GitHub scales the 600-unit viewBox to the image width. Keep titles and
// labels at most 14 CSS pixels in both the one- and two-column layouts.
const style = `
    svg { font: 26px -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif; }
    @media (min-width: 321px) { svg { font-size: 23px; } }
    @media (min-width: 364px) { svg { font-size: 20px; } }
    @media (min-width: 419px) { svg { font-size: 17.5px; } }
    @media (min-width: 479px) { svg { font-size: 15px; } }
    @media (min-width: 559px) { svg { font-size: 13px; } }
    @media (min-width: 645px) { svg { font-size: 12px; } }
    text { fill: #1f2328; }
    .card { fill: #fff; }
    .card, .rule { stroke: #d1d9e0; stroke-width: 1.5; }
    .title { font-weight: 600; }
    .value, .percent { fill: #783f4a; font-variant-numeric: tabular-nums; }
    .value { font-size: 1.65em; font-weight: 600; }
    @media (prefers-color-scheme: dark) {
      text { fill: #f0f6fc; }
      .card { fill: #0d1117; }
      .card, .rule { stroke: #3d444d; }
      .value, .percent { fill: #eac1bf; }
    }`;

export function renderCard(title, content) {
  const { width, height } = cardSize;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}">
  <style>${style}
  </style>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="14" class="card"/>
  <text x="${inset}" y="62" class="title">${title}</text>
  ${content}
</svg>`;
}
