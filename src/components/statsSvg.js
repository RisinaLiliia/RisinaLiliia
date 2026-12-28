import { cardSize, inset, renderCard } from "../shared/svgTheme.js";

const safeNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.floor(number) : 0;
};

export const generateStatsSVG = (username, stats) => {
  const rows = [
    [["Repos", stats.repoCount], ["Stars", stats.stars], ["Forks", stats.forks]],
    [["Commits", stats.commits], ["Pull Requests", stats.pullRequests]],
  ];

  const width = cardSize.width - 2 * inset;
  const blocks = rows.map((row, i) => {
    const cell = width / row.length;
    return row.map(([label, count], j) => {
      const x = inset + cell * (j + 0.5);
      const y = 155 + i * 142;
      const number = String(safeNumber(count));
      const fit = number.length > 5 ? ` textLength="${cell - 20}" lengthAdjust="spacingAndGlyphs"` : "";
      return `<g text-anchor="middle">
    <text x="${x}" y="${y}" class="value"${fit}>${number}</text>
    <text x="${x}" y="${y + 36}">${label}</text>
  </g>`;
    }).join("\n  ");
  });

  return renderCard("GitHub-Statistiken", `<path class="rule" d="M${inset} 94h${width} M${inset} 228H198 M402 228H564"/>
  ${blocks[0]}
  <text x="300" y="235" text-anchor="middle">Letzte 365 Tage</text>
  ${blocks[1]}`);
};
