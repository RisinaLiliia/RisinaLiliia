import { createHash } from "node:crypto";

// Keep desktop and mobile URLs in sync when GitHub caches an older image.
export function versionCard(profile, route, svg) {
  const path = `assets/profile/${route}.svg`;
  const version = createHash("sha256").update(svg).digest("hex").slice(0, 12);
  return profile.replace(/(src|srcset)="([^"?]+)(?:\?v=[a-f0-9]+)?"/g,
    (original, attribute, file) =>
      file === path ? `${attribute}="${file}?v=${version}"` : original
  );
}
