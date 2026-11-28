// Favicon artwork: the PMX monogram (brand/pmx-logo.svg) in white on an
// electric-blue tile. The line is a little heavier than in the logo so it
// holds up at 16px.
//
// The optional green dot matches the "Open to work" badge. /favicon.svg adds it
// while sections.contact.availability is set. The PNG and ICO fallbacks in
// public/ can't follow that setting, so they were rendered from faviconSvg()
// without the dot (and rounded: false for apple-touch-icon.png). Re-render them
// if you change the artwork here.

const BLUE = "#1F51FF";

// The monogram's centre line, copied from brand/pmx-logo.svg: the M and the X
// share two stems, and the P's bowl hangs off the right one. One stroke.
const PMX_PATH = "M49 5H57A17 17 0 0 1 57 39H49V73L27 39L5 73V5L27 39L49 5V39";

// Centre of that line's bounding box, and the scale that makes the glyph about
// 23 units wide (stroke included) on the 32-unit tile
const GLYPH = { cx: 39.5, cy: 39, scale: 0.284, stroke: 12 };

// With the dot, the glyph moves 1 unit up and left to clear the corner
function monogram(shift: number) {
  const x = 16 + shift;
  const y = 16 + shift;
  return (
    `<g transform="translate(${x} ${y}) scale(${GLYPH.scale}) translate(${-GLYPH.cx} ${-GLYPH.cy})">` +
    `<path d="${PMX_PATH}" fill="none" stroke="#fff" stroke-width="${GLYPH.stroke}" ` +
    'stroke-linecap="round" stroke-linejoin="round"/></g>'
  );
}

// Dot in the bottom-right corner, with a transparent ring cut out of the tile
// around it so it reads on light and dark tab bars alike
const DOT = { cx: 27, cy: 27, r: 4.5, gap: 1.5, color: "#10B981" };

export function faviconSvg({
  dot = false,
  rounded = true,
}: { dot?: boolean; rounded?: boolean } = {}) {
  const radius = rounded ? 7 : 0;
  const mask = dot
    ? '<defs><mask id="m"><rect width="32" height="32" fill="#fff"/>' +
      `<circle cx="${DOT.cx}" cy="${DOT.cy}" r="${DOT.r + DOT.gap}" fill="#000"/></mask></defs>`
    : "";

  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
    mask +
    `<rect width="32" height="32" rx="${radius}" fill="${BLUE}"${dot ? ' mask="url(#m)"' : ""}/>` +
    monogram(dot ? -1 : 0) +
    (dot
      ? `<circle cx="${DOT.cx}" cy="${DOT.cy}" r="${DOT.r}" fill="${DOT.color}"/>`
      : "") +
    "</svg>"
  );
}
