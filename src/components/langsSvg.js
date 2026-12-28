import { cardSize, inset, palette, renderCard } from "../shared/svgTheme.js";

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const safeNumber = (value) => {
  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    return 0;
  }

  return number;
};

export const generateLangsSVG = (langs) => {
  const all = (Array.isArray(langs) ? langs : [])
    .map(([name, bytes]) => [name, safeNumber(bytes)])
    .filter(([, bytes]) => bytes > 0)
    .sort((a, b) => b[1] - a[1]);
  const sum = entries => entries.reduce((n, [, bytes]) => n + bytes, 0);
  const shown = all.length > 6
    ? [...all.slice(0, 5), ["Weitere", sum(all.slice(5))]]
    : all;

  return renderLanguageCard(shown);
};

// Pre-aggregated percentages retain their supplied order, with "Weitere" last.
export function renderLanguageCard(rowsToShow) {
  const { width, height } = cardSize;
  const barWidth = width - 2 * inset;
  const shown = rowsToShow.map(([name, value]) => [escapeXml(name), value]);
  const total = shown.reduce((sum, [, value]) => sum + value, 0);
  let offset = inset;
  const barSegments = shown.map(([, bytes], i) => {
    const size = barWidth * bytes / total;
    const x = offset;
    offset += size;
    return `<rect x="${x.toFixed(4)}" y="89" width="${size.toFixed(4)}" height="10" fill="${palette[i]}"/>`;
  }).join("\n  ");

  if (!shown.length) {
    return renderCard("Meistverwendete Sprachen",
      `<text x="${width / 2}" y="${height / 2 + 24}" text-anchor="middle">Keine Sprachdaten verfügbar</text>`);
  }

  const rows = shown.map(([lang, bytes], i) => {
    const y = 144 + i * 39;
    const percent = (100 * bytes / total).toFixed(2).replace(".", ",");
    return `<circle cx="${inset + 7}" cy="${y - 7}" r="6.5" fill="${palette[i]}"/>
  <text x="${inset + 28}" y="${y}">${lang}<tspan x="${width - inset}" text-anchor="end" class="percent">${percent} %</tspan></text>`;
  }).join("\n  ");

  return renderCard("Meistverwendete Sprachen", `${barSegments}\n  ${rows}`);
}
