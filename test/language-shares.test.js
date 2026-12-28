import test from "node:test";
import assert from "node:assert/strict";
import { aggregateLanguages, parseShares } from "../scripts/language-shares.js";
import { renderLanguageCard } from "../src/components/langsSvg.js";

function fixture(sizes) {
  const edges = Object.entries(sizes).map(([name, size]) => ({ node: { name }, size }));
  return {
    id: "internal-id",
    languages: { edges, totalCount: edges.length, totalSize: edges.reduce((n, e) => n + e.size, 0) },
  };
}

test("Only combined percentages leave the collector", () => {
  const shares = aggregateLanguages([
    fixture({ TypeScript: 100 }),
    fixture({ Python: 700, TypeScript: 200 }),
    fixture({}),
  ]);
  assert.deepEqual(shares, [["Python", 70], ["TypeScript", 30]]);
  const svg = renderLanguageCard(parseShares(JSON.stringify(shares)));
  assert.match(svg, /Python<tspan[^>]*>70,00 %/);
  assert.doesNotMatch(svg, /internal-id|totalSize|totalCount/);
});

test("Rounding totals exactly 100 percent and the combined remainder stays last", () => {
  const shares = aggregateLanguages([fixture({A:1,B:1,C:1,D:1,E:1,F:1,G:1})]);
  assert.equal(shares[5][0], "Weitere");
  assert.equal(shares.reduce((n, [, pct]) => n + Math.round(100 * pct), 0), 10000);
  const svg = renderLanguageCard(shares);
  assert.ok(svg.indexOf("Weitere") > svg.indexOf("E<tspan"));
});

test("An incomplete response or invalid summary cannot overwrite the language card", () => {
  const row = fixture({Python: 10});
  row.languages.totalCount++;
  assert.throws(() => aggregateLanguages([row]));
  assert.throws(() => aggregateLanguages([fixture({})]));
  for (const bad of [[], [["Python", 10]], [["Python", 100, "id"]], [["A", 60], ["A", 40]]]) {
    assert.throws(() => parseShares(JSON.stringify(bad)));
  }
});
