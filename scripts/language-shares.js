// Only GitHub language names and rounded shares cross the publication boundary.
export function aggregateLanguages(repositories) {
  const totals = new Map();
  for (const { languages } of repositories) {
    const { totalCount, totalSize, edges } = languages;
    if (edges.length !== totalCount ||
        edges.reduce((sum, edge) => sum + edge.size, 0) !== totalSize) {
      throw new Error("Unvollständige Sprachdaten. Die bisherige Karte bleibt erhalten.");
    }
    for (const { node, size } of edges) {
      if (!Number.isSafeInteger(size) || size < 0 || !node.name) {
        throw new Error("Ungültige Sprachdaten.");
      }
      if (size) totals.set(node.name, (totals.get(node.name) ?? 0) + size);
    }
  }

  const rows = [...totals].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, "en"));
  if (!rows.length) throw new Error("Keine Sprachdaten.");
  if (rows.length > 6) {
    const rest = rows.splice(5);
    rows.push(["Weitere", rest.reduce((sum, [, bytes]) => sum + bytes, 0)]);
  }

  // Largest remainders make the displayed percentages add up to exactly 100.00.
  const total = rows.reduce((sum, [, bytes]) => sum + bytes, 0);
  const parts = rows.map(([name, bytes]) => {
    const exact = bytes * 10000 / total;
    return { name, units: Math.floor(exact), remainder: exact % 1 };
  });
  const missing = 10000 - parts.reduce((sum, part) => sum + part.units, 0);
  const ranked = [...parts].sort((a, b) => b.remainder - a.remainder);
  for (const part of ranked.slice(0, missing)) part.units++;
  return parts.map(({ name, units }) => [name, units / 100]);
}

export function parseShares(input) {
  const rows = JSON.parse(input);
  if (!Array.isArray(rows) || !rows.length || rows.length > 6 ||
      !rows.every(row => Array.isArray(row) && row.length === 2 &&
        typeof row[0] === "string" && row[0].length > 0 && row[0].length <= 64 &&
        Number.isFinite(row[1]) && row[1] >= 0 && row[1] <= 100 &&
        Number(row[1].toFixed(2)) === row[1]) ||
      new Set(rows.map(([name]) => name)).size !== rows.length ||
      rows.reduce((sum, [, n]) => sum + Math.round(n * 100), 0) !== 10000) {
    throw new Error("Ungültige Sprachanteile.");
  }
  return rows;
}
