import test from "node:test";
import assert from "node:assert/strict";
import { versionCard } from "../scripts/card-version.js";

test("Desktop und Mobilgerät laden dieselbe Version, nur neue SVGs ändern die URL", () => {
  const md = '<source srcset="assets/profile/stats.svg"><img src="assets/profile/stats.svg"><img src="assets/profile/top-langs.svg">';
  const first = versionCard(md, "stats", "<svg>1</svg>");
  const urls = [...first.matchAll(/stats\.svg\?v=([a-f0-9]{12})/g)];
  assert.equal(urls.length, 2);
  assert.equal(urls[0][1], urls[1][1]);
  assert.ok(first.endsWith('<img src="assets/profile/top-langs.svg">'));
  assert.equal(versionCard(first, "stats", "<svg>1</svg>"), first);
  assert.notEqual(versionCard(first, "stats", "<svg>2</svg>"), first);
});
