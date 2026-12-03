export interface TopTabGeometryParams {
  width: number;
  height: number;
  tabWidth: number;
  tabHeight: number;
  outerRadius?: number;
  tabRadius?: number;
  filletRadius?: number;
  inset?: number;
}

export interface BottomTabGeometryParams {
  width: number;
  height: number;
  tabWidth: number;
  tabHeight: number;
  outerRadius?: number;
  tabRadius?: number;
  filletRadius?: number;
  inset?: number;
}

function fmt(n: number): string {
  return Number(n.toFixed(2)).toString();
}

/**
 * Generates an exact closed SVG path for an architectural top-left folder-tab backplate
 * with true circular convex corners and a smooth concave reverse-fillet arc transition
 * from the protruding tab shoulder into the main deck.
 */
export function buildTopTabPath({
  width,
  height,
  tabWidth,
  tabHeight,
  outerRadius = 28,
  tabRadius = 18,
  filletRadius = 22,
  inset = 0,
}: TopTabGeometryParams): string {
  const w = Math.max(width - inset * 2, 120);
  const h = Math.max(height - inset * 2, 96);
  const ox = inset;
  const oy = inset;

  const th = Math.min(Math.max(tabHeight, 28), h * 0.42);
  const rOut = Math.min(outerRadius, (h - th) * 0.45, w * 0.16);
  const rTab = Math.min(tabRadius, th * 0.48, 22);
  const rFillet = Math.min(filletRadius, th * 0.65, 26);

  // Clamp tabWidth so the reverse fillet + right shoulder always have clean room
  const maxTabW = Math.max(110, w - rOut - rFillet - 24);
  const tw = Math.min(Math.max(tabWidth, rTab * 2 + 44), maxTabW);

  // Key coordinates along the sculpted silhouette
  const x0 = ox;
  const y0 = oy;
  const xRight = ox + w;
  const yBottom = oy + h;
  const yDeck = oy + th;

  // Smooth S-curve transition from tab right top shoulder down into the main deck
  // Tab top ends at (ox + tw - rTab, y0), sweeps convexly into a gentle diagonal/vertical drop,
  // then sweeps concavely with rFillet into (ox + tw + rFillet, yDeck).
  const tabShoulderStartX = ox + tw - rTab;
  const tabShoulderEndX = ox + tw + rFillet;
  const midX = ox + tw + rFillet * 0.15;
  const midY = y0 + th * 0.52;

  return [
    // Start below top-left tab corner
    `M ${fmt(x0)} ${fmt(y0 + rTab)}`,
    // Top-left convex arc of tab
    `A ${fmt(rTab)} ${fmt(rTab)} 0 0 1 ${fmt(x0 + rTab)} ${fmt(y0)}`,
    // Top horizontal edge of tab
    `L ${fmt(tabShoulderStartX)} ${fmt(y0)}`,
    // Sculpted S-curve: convex top-right tab shoulder -> concave reverse-fillet onto main deck
    `C ${fmt(ox + tw + rTab * 0.2)} ${fmt(y0)}, ${fmt(midX - rFillet * 0.35)} ${fmt(y0 + th * 0.22)}, ${fmt(midX)} ${fmt(midY)}`,
    `C ${fmt(midX + rFillet * 0.32)} ${fmt(yDeck - th * 0.16)}, ${fmt(tabShoulderEndX - rFillet * 0.45)} ${fmt(yDeck)}, ${fmt(tabShoulderEndX)} ${fmt(yDeck)}`,
    // Main deck top edge to top-right outer corner
    `L ${fmt(xRight - rOut)} ${fmt(yDeck)}`,
    // Top-right convex corner arc
    `A ${fmt(rOut)} ${fmt(rOut)} 0 0 1 ${fmt(xRight)} ${fmt(yDeck + rOut)}`,
    // Right edge down to bottom-right corner
    `L ${fmt(xRight)} ${fmt(yBottom - rOut)}`,
    // Bottom-right convex corner arc
    `A ${fmt(rOut)} ${fmt(rOut)} 0 0 1 ${fmt(xRight - rOut)} ${fmt(yBottom)}`,
    // Bottom edge to bottom-left corner
    `L ${fmt(x0 + rOut)} ${fmt(yBottom)}`,
    // Bottom-left convex corner arc
    `A ${fmt(rOut)} ${fmt(rOut)} 0 0 1 ${fmt(x0)} ${fmt(yBottom - rOut)}`,
    // Left vertical edge closing back to tab top-left
    'Z',
  ].join(' ');
}

/**
 * Generates a MeltKit-inspired rounded showcase frame with a sculpted bottom-center
 * protruding organic tab joined by symmetric concave reverse-fillet curves.
 */
export function buildBottomCenterTabPath({
  width,
  height,
  tabWidth,
  tabHeight,
  outerRadius = 28,
  tabRadius = 16,
  filletRadius = 22,
  inset = 0,
}: BottomTabGeometryParams): string {
  const w = Math.max(width - inset * 2, 180);
  const h = Math.max(height - inset * 2, 120);
  const ox = inset;
  const oy = inset;

  const th = Math.min(Math.max(tabHeight, 26), h * 0.22);
  const bodyBottom = oy + h - th;
  const rOut = Math.min(outerRadius, (bodyBottom - oy) * 0.35, w * 0.14);
  const rFillet = Math.min(filletRadius, th * 0.72, 24);
  const rTab = Math.min(tabRadius, th * 0.55, 18);

  const maxTabW = Math.max(120, w - (rOut + rFillet) * 2 - 24);
  const tw = Math.min(Math.max(tabWidth, 120), maxTabW);

  const cx = ox + w / 2;
  const x0 = ox;
  const y0 = oy;
  const xRight = ox + w;
  const yTabBottom = oy + h;

  const tabRightOuter = cx + tw / 2 + rFillet;
  const tabRightInner = cx + tw / 2 - rTab * 0.25;
  const tabLeftInner = cx - tw / 2 + rTab * 0.25;
  const tabLeftOuter = cx - tw / 2 - rFillet;

  return [
    // Start at top-left after corner arc
    `M ${fmt(x0 + rOut)} ${fmt(y0)}`,
    // Top edge
    `L ${fmt(xRight - rOut)} ${fmt(y0)}`,
    // Top-right corner
    `A ${fmt(rOut)} ${fmt(rOut)} 0 0 1 ${fmt(xRight)} ${fmt(y0 + rOut)}`,
    // Right edge down to main body bottom-right
    `L ${fmt(xRight)} ${fmt(bodyBottom - rOut)}`,
    // Bottom-right main corner
    `A ${fmt(rOut)} ${fmt(rOut)} 0 0 1 ${fmt(xRight - rOut)} ${fmt(bodyBottom)}`,
    // Bottom edge right segment approaching center tab
    `L ${fmt(tabRightOuter)} ${fmt(bodyBottom)}`,
    // Right concave fillet sweeping smoothly down into bottom-center tab
    `C ${fmt(tabRightOuter - rFillet * 0.52)} ${fmt(bodyBottom)}, ${fmt(cx + tw / 2 + rFillet * 0.16)} ${fmt(bodyBottom + th * 0.25)}, ${fmt(cx + tw / 2)} ${fmt(bodyBottom + th * 0.55)}`,
    `C ${fmt(cx + tw / 2 - rTab * 0.16)} ${fmt(yTabBottom - th * 0.08)}, ${fmt(tabRightInner + rTab * 0.45)} ${fmt(yTabBottom)}, ${fmt(tabRightInner)} ${fmt(yTabBottom)}`,
    // Flat bottom lip of sculpted center tab
    `L ${fmt(tabLeftInner)} ${fmt(yTabBottom)}`,
    // Left convex-to-concave fillet rising smoothly back to main body bottom edge
    `C ${fmt(tabLeftInner - rTab * 0.45)} ${fmt(yTabBottom)}, ${fmt(cx - tw / 2 + rTab * 0.16)} ${fmt(yTabBottom - th * 0.08)}, ${fmt(cx - tw / 2)} ${fmt(bodyBottom + th * 0.55)}`,
    `C ${fmt(cx - tw / 2 - rFillet * 0.16)} ${fmt(bodyBottom + th * 0.25)}, ${fmt(tabLeftOuter + rFillet * 0.52)} ${fmt(bodyBottom)}, ${fmt(tabLeftOuter)} ${fmt(bodyBottom)}`,
    // Bottom edge left segment to bottom-left main corner
    `L ${fmt(x0 + rOut)} ${fmt(bodyBottom)}`,
    // Bottom-left main corner
    `A ${fmt(rOut)} ${fmt(rOut)} 0 0 1 ${fmt(x0)} ${fmt(bodyBottom - rOut)}`,
    // Left edge up to top-left corner
    `L ${fmt(x0)} ${fmt(y0 + rOut)}`,
    // Top-left corner
    `A ${fmt(rOut)} ${fmt(rOut)} 0 0 1 ${fmt(x0 + rOut)} ${fmt(y0)}`,
    'Z',
  ].join(' ');
}
