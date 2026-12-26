import React from 'react';
import type {
  HostTier,
  IllustrationId,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';
import { FlyerIllustrationArtwork } from './FlyerIllustrations';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Clean white scalloped frame with crisp black ink',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#64748B]'],
  },
  {
    id: 'cafe-blue-stripe',
    name: 'Cafe Blue Stripe',
    description: 'Signature slate-blue stripes & navy mascot ink',
    isPro: true,
    swatchClasses: ['bg-[#9BB0C6]', 'bg-[#FFFFFF]', 'bg-[#1D5489]'],
  },
  {
    id: 'bistro-terracotta',
    name: 'Bistro Terracotta',
    description: 'Warm clay stripes, cream panel & espresso ink',
    isPro: true,
    swatchClasses: ['bg-[#E5B6A4]', 'bg-[#FFFDF9]', 'bg-[#4A2C22]'],
  },
  {
    id: 'botanical-sage',
    name: 'Botanical Sage',
    description: 'Eucalyptus stripes, crisp white panel & forest ink',
    isPro: true,
    swatchClasses: ['bg-[#B4CBBF]', 'bg-[#FFFFFF]', 'bg-[#23473A]'],
  },
];

interface FlyerThemePalette {
  pageFill: string;
  stripeFill: string | null;
  panelFill: string;
  scallopStroke: string;
  scallopStrokeWidth: number;
  headlineFill: string;
  illustrationInk: string;
  illustrationAccent: string;
  scheduleFill: string;
  noteFill: string;
  dividerStroke: string;
  titleFont: string;
  bodyFont: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    stripeFill: null,
    panelFill: '#FFFFFF',
    scallopStroke: '#111111',
    scallopStrokeWidth: 2.2,
    headlineFill: '#111111',
    illustrationInk: '#111111',
    illustrationAccent: '#F1F5F9',
    scheduleFill: '#222222',
    noteFill: '#555555',
    dividerStroke: '#333333',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'cafe-blue-stripe': {
    pageFill: '#FFFFFF',
    stripeFill: '#9BB0C6',
    panelFill: '#FFFFFF',
    scallopStroke: '#6D839E',
    scallopStrokeWidth: 3.2,
    headlineFill: '#1D5489',
    illustrationInk: '#1D5489',
    illustrationAccent: '#DCE6F0',
    scheduleFill: '#1D5489',
    noteFill: '#516B87',
    dividerStroke: '#6D839E',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'bistro-terracotta': {
    pageFill: '#FFFBF7',
    stripeFill: '#E5B6A4',
    panelFill: '#FFFDF9',
    scallopStroke: '#C86D51',
    scallopStrokeWidth: 3.2,
    headlineFill: '#4A2C22',
    illustrationInk: '#4A2C22',
    illustrationAccent: '#F5DFD5',
    scheduleFill: '#7A3E2D',
    noteFill: '#8C6255',
    dividerStroke: '#C86D51',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'botanical-sage': {
    pageFill: '#FAFBF9',
    stripeFill: '#B4CBBF',
    panelFill: '#FFFFFF',
    scallopStroke: '#6B8E7E',
    scallopStrokeWidth: 3.2,
    headlineFill: '#23473A',
    illustrationInk: '#23473A',
    illustrationAccent: '#DCEAE2',
    scheduleFill: '#2E5849',
    noteFill: '#547366',
    dividerStroke: '#6B8E7E',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
};

function fmt(n: number): string {
  return Number(n.toFixed(2)).toString();
}

/**
 * Converts a clockwise circular arc (startAngle -> endAngle in SVG screen space)
 * into pure cubic Bezier segments (`C ...`) for 100% deterministic rendering in svg2pdf.js.
 */
function appendClockwiseArcBeziers(
  commands: string[],
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): void {
  let end = endAngle;
  while (end <= startAngle) {
    end += Math.PI * 2;
  }
  const totalDelta = end - startAngle;
  const segments = Math.max(1, Math.ceil(totalDelta / (Math.PI / 2)));
  const segDelta = totalDelta / segments;
  const k = (4 / 3) * Math.tan(segDelta / 4);

  for (let i = 0; i < segments; i += 1) {
    const t0 = startAngle + i * segDelta;
    const t1 = t0 + segDelta;
    const cos0 = Math.cos(t0);
    const sin0 = Math.sin(t0);
    const cos1 = Math.cos(t1);
    const sin1 = Math.sin(t1);

    const x0 = cx + r * cos0;
    const y0 = cy + r * sin0;
    const x3 = cx + r * cos1;
    const y3 = cy + r * sin1;

    const cp1x = x0 - k * r * sin0;
    const cp1y = y0 + k * r * cos0;
    const cp2x = x3 + k * r * sin1;
    const cp2y = y3 - k * r * cos1;

    commands.push(
      `C ${fmt(cp1x)} ${fmt(cp1y)} ${fmt(cp2x)} ${fmt(cp2y)} ${fmt(x3)} ${fmt(y3)}`
    );
  }
}

interface ScallopGeometry {
  pathData: string;
  spineLeft: number;
  spineRight: number;
  spineTop: number;
  spineBottom: number;
  spineWidth: number;
  spineHeight: number;
  outerBottom: number;
}

/**
 * Builds a symmetrical continuous scalloped cloud panel with matching corner and edge apexes.
 * All scallops stay strictly inside the 36 pt print-safe margin on both US Letter and A4.
 */
function buildScallopedFrame(
  widthPt: number,
  heightPt: number,
  cols: number,
  rows: number,
  step: number
): ScallopGeometry {
  const bulge = step * 0.44;
  const halfStep = step / 2;

  // Edge scallop circle geometry (chord length = step, outward bulge = bulge)
  const edgeRadius = (halfStep * halfStep + bulge * bulge) / (2 * bulge);
  const edgeCenterOffset = edgeRadius - bulge;
  const edgeHalfAngle = Math.atan2(halfStep, edgeCenterOffset);

  // Corner lobe geometry (passes through adjacent cusps and aligns exact apexes with edge scallops)
  const cornerSum = step + bulge;
  const cornerInset = cornerSum - Math.sqrt(2 * bulge * cornerSum);
  const cornerRadius = cornerInset + bulge;

  const spineWidth = cols * step;
  const spineHeight = rows * step;
  const spineLeft = (widthPt - spineWidth) / 2;
  const spineRight = spineLeft + spineWidth;
  const spineTop = (heightPt - spineHeight) / 2;
  const spineBottom = spineTop + spineHeight;

  const commands: string[] = [];
  // Start at the first cusp along the top edge: (spineLeft + step, spineTop)
  commands.push(`M ${fmt(spineLeft + step)} ${fmt(spineTop)}`);

  // 1. Top edge scallops (cols - 2 interior arches)
  for (let i = 1; i < cols - 1; i += 1) {
    const cx = spineLeft + i * step + halfStep;
    const cy = spineTop + edgeCenterOffset;
    appendClockwiseArcBeziers(
      commands,
      cx,
      cy,
      edgeRadius,
      -Math.PI / 2 - edgeHalfAngle,
      -Math.PI / 2 + edgeHalfAngle
    );
  }

  // 2. Top-right corner lobe
  {
    const cx = spineRight - cornerInset;
    const cy = spineTop + cornerInset;
    const a0 = Math.atan2(-cornerInset, -(step - cornerInset));
    const a1 = Math.atan2(step - cornerInset, cornerInset);
    appendClockwiseArcBeziers(commands, cx, cy, cornerRadius, a0, a1);
  }

  // 3. Right edge scallops (rows - 2 interior arches)
  for (let j = 1; j < rows - 1; j += 1) {
    const cx = spineRight - edgeCenterOffset;
    const cy = spineTop + j * step + halfStep;
    appendClockwiseArcBeziers(
      commands,
      cx,
      cy,
      edgeRadius,
      -edgeHalfAngle,
      edgeHalfAngle
    );
  }

  // 4. Bottom-right corner lobe
  {
    const cx = spineRight - cornerInset;
    const cy = spineBottom - cornerInset;
    const a0 = Math.atan2(-(step - cornerInset), cornerInset);
    const a1 = Math.atan2(cornerInset, -(step - cornerInset));
    appendClockwiseArcBeziers(commands, cx, cy, cornerRadius, a0, a1);
  }

  // 5. Bottom edge scallops (right to left)
  for (let i = cols - 2; i >= 1; i -= 1) {
    const cx = spineLeft + i * step + halfStep;
    const cy = spineBottom - edgeCenterOffset;
    appendClockwiseArcBeziers(
      commands,
      cx,
      cy,
      edgeRadius,
      Math.PI / 2 - edgeHalfAngle,
      Math.PI / 2 + edgeHalfAngle
    );
  }

  // 6. Bottom-left corner lobe
  {
    const cx = spineLeft + cornerInset;
    const cy = spineBottom - cornerInset;
    const a0 = Math.atan2(cornerInset, step - cornerInset);
    const a1 = Math.atan2(-(step - cornerInset), -cornerInset);
    appendClockwiseArcBeziers(commands, cx, cy, cornerRadius, a0, a1);
  }

  // 7. Left edge scallops (bottom to top)
  for (let j = rows - 2; j >= 1; j -= 1) {
    const cx = spineLeft + edgeCenterOffset;
    const cy = spineTop + j * step + halfStep;
    appendClockwiseArcBeziers(
      commands,
      cx,
      cy,
      edgeRadius,
      Math.PI - edgeHalfAngle,
      Math.PI + edgeHalfAngle
    );
  }

  // 8. Top-left corner lobe (closes back to start)
  {
    const cx = spineLeft + cornerInset;
    const cy = spineTop + cornerInset;
    const a0 = Math.atan2(step - cornerInset, -cornerInset);
    const a1 = Math.atan2(-cornerInset, step - cornerInset);
    appendClockwiseArcBeziers(commands, cx, cy, cornerRadius, a0, a1);
  }

  commands.push('Z');

  return {
    pathData: commands.join(' '),
    spineLeft,
    spineRight,
    spineTop,
    spineBottom,
    spineWidth,
    spineHeight,
    outerBottom: spineBottom + bulge,
  };
}

function fitHeadlineFontSize(
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number
): number {
  const len = Math.max(1, text.length);
  // Conservative average bold uppercase Helvetica glyph width + letter-spacing budget
  const estimatedWidthAt1 = len * 0.72 + Math.max(0, len - 1) * 0.04;
  const computed = maxWidth / estimatedWidthAt1;
  return Math.round(Math.max(minSize, Math.min(maxSize, computed)) * 10) / 10;
}

function fitScheduleFontSize(
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number
): number {
  const len = Math.max(1, text.length);
  const estimatedWidthAt1 = len * 0.66 + Math.max(0, len - 1) * 0.08;
  const computed = maxWidth / estimatedWidthAt1;
  return Math.round(Math.max(minSize, Math.min(maxSize, computed)) * 10) / 10;
}

export interface FlyerCanvasProps {
  headlineTop: string;
  headlineBottom: string;
  daysLine: string;
  hoursLine: string;
  footerNote: string;
  illustrationId: IllustrationId;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function FlyerCanvas({
  headlineTop,
  headlineBottom,
  daysLine,
  hoursLine,
  footerNote,
  illustrationId,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt } = paper;
  const centerX = widthPt / 2;

  // Match paper proportions cleanly: 5x7 scallops on US Letter, 5x8 on taller A4
  const cols = 5;
  const rows = paper.id === 'a4' ? 8 : 7;
  const step = paper.id === 'a4' ? 79 : 82;

  const frame = buildScallopedFrame(widthPt, heightPt, cols, rows, step);

  // Symmetric vertical stripe bars for Pro themes (19 colored bars + 20 light gaps)
  const stripeSegments = 39;
  const stripeWidth = widthPt / stripeSegments;
  const stripeIndices = Array.from({ length: 19 }, (_, idx) => idx * 2 + 1);

  const cleanTop = headlineTop.trim();
  const cleanBottom = headlineBottom.trim();
  const cleanDays = daysLine.trim();
  const cleanHours = hoursLine.trim();
  const cleanNote = footerNote.trim();

  // Fallback so clearing both headline fields never leaves an empty void
  const effectiveTop = cleanTop || (!cleanBottom ? 'WE ARE' : '');
  const effectiveBottom = cleanBottom || (!cleanTop ? 'OPEN' : '');
  const hasTwoHeadlineLines = Boolean(effectiveTop && effectiveBottom);
  const hasIllustration = illustrationId !== 'none';
  const hasNote = Boolean(cleanNote);

  const textSafeWidth = frame.spineWidth - 28;
  const baseHeadlineMax = hasIllustration ? 66 : 74;
  const topFontSize = effectiveTop
    ? fitHeadlineFontSize(effectiveTop, textSafeWidth, baseHeadlineMax, 28)
    : baseHeadlineMax;
  const bottomFontSize = effectiveBottom
    ? fitHeadlineFontSize(effectiveBottom, textSafeWidth, baseHeadlineMax + 2, 28)
    : baseHeadlineMax;

  const daysFontSize = cleanDays
    ? fitScheduleFontSize(cleanDays, textSafeWidth, 18.5, 11)
    : 18;
  const hoursFontSize = cleanHours
    ? fitScheduleFontSize(cleanHours, textSafeWidth, 16, 10.5)
    : 16;
  const noteFontSize = cleanNote
    ? fitScheduleFontSize(cleanNote, textSafeWidth, 11.5, 8.5)
    : 11;

  // Balanced vertical rhythm inside the scalloped cloud frame
  const contentTop = frame.spineTop;
  const contentH = frame.spineHeight;

  const headlineLineGap = Math.max(topFontSize, bottomFontSize) * 1.12;
  const headlineBlockCenterY = hasIllustration
    ? contentTop + contentH * 0.215
    : contentTop + contentH * 0.34;

  const topHeadlineY = hasTwoHeadlineLines
    ? headlineBlockCenterY - headlineLineGap * 0.44 + topFontSize * 0.34
    : headlineBlockCenterY + topFontSize * 0.34;
  const bottomHeadlineY = hasTwoHeadlineLines
    ? headlineBlockCenterY + headlineLineGap * 0.56 + bottomFontSize * 0.34
    : headlineBlockCenterY + bottomFontSize * 0.34;

  // Illustration placement (220 x 185 native viewBox)
  const artScale = Math.min((frame.spineWidth * 0.58) / 220, (contentH * 0.31) / 185);
  const artW = 220 * artScale;
  const artH = 185 * artScale;
  const artCenterY = contentTop + contentH * (hasNote ? 0.535 : 0.555);
  const artTx = centerX - artW / 2;
  const artTy = artCenterY - artH / 2;

  // Schedule & optional note placement
  const dividerY = contentTop + contentH * 0.54;
  const daysY = hasIllustration
    ? contentTop + contentH * (hasNote ? 0.785 : 0.815)
    : contentTop + contentH * (hasNote ? 0.655 : 0.675);
  const hoursY = daysY + (cleanDays ? 38 : 0);
  const noteY = (cleanHours ? hoursY : daysY) + 34;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const ariaTitle = [effectiveTop, effectiveBottom].filter(Boolean).join(' ') || 'We Are Open Flyer';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${ariaTitle} printable vector flyer`}
      >
        {/* Flat base sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Vertical candy stripes on Pro themes */}
        {palette.stripeFill ? (
          <g>
            {stripeIndices.map((slotIndex) => (
              <rect
                key={slotIndex}
                x={Number((slotIndex * stripeWidth).toFixed(2))}
                y={0}
                width={Number(stripeWidth.toFixed(2))}
                height={heightPt}
                fill={palette.stripeFill ?? undefined}
              />
            ))}
          </g>
        ) : null}

        {/* Continuous scalloped cloud frame (inset cleanly inside 36pt safe margins) */}
        <path
          d={frame.pathData}
          fill={palette.panelFill}
          stroke={palette.scallopStroke}
          strokeWidth={palette.scallopStrokeWidth}
          strokeLinejoin="round"
        />

        {/* Display Headline */}
        {effectiveTop ? (
          <text
            x={centerX}
            y={Number(topHeadlineY.toFixed(2))}
            fill={palette.headlineFill}
            fontFamily={palette.titleFont}
            fontSize={topFontSize}
            fontWeight={800}
            letterSpacing={2.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {effectiveTop}
          </text>
        ) : null}

        {effectiveBottom ? (
          <text
            x={centerX}
            y={Number(bottomHeadlineY.toFixed(2))}
            fill={palette.headlineFill}
            fontFamily={palette.titleFont}
            fontSize={bottomFontSize}
            fontWeight={800}
            letterSpacing={2.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {effectiveBottom}
          </text>
        ) : null}

        {/* Center Vector Illustration OR Minimal Typographic Ornament */}
        {hasIllustration ? (
          <g
            transform={`translate(${fmt(artTx)} ${fmt(artTy)}) scale(${fmt(artScale)})`}
          >
            <FlyerIllustrationArtwork
              illustrationId={illustrationId}
              inkColor={palette.illustrationInk}
              panelFill={palette.panelFill}
              accentFill={palette.illustrationAccent}
            />
          </g>
        ) : (
          <g>
            <line
              x1={centerX - 64}
              y1={dividerY}
              x2={centerX - 14}
              y2={dividerY}
              stroke={palette.dividerStroke}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
            <polygon
              points={`${fmt(centerX)},${fmt(dividerY - 5)} ${fmt(centerX + 5)},${fmt(dividerY)} ${fmt(centerX)},${fmt(dividerY + 5)} ${fmt(centerX - 5)},${fmt(dividerY)}`}
              fill={palette.headlineFill}
            />
            <line
              x1={centerX + 14}
              y1={dividerY}
              x2={centerX + 64}
              y2={dividerY}
              stroke={palette.dividerStroke}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Open Days */}
        {cleanDays ? (
          <text
            x={centerX}
            y={Number(daysY.toFixed(2))}
            fill={palette.scheduleFill}
            fontFamily={palette.bodyFont}
            fontSize={daysFontSize}
            fontWeight={700}
            letterSpacing={2.1}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {cleanDays}
          </text>
        ) : null}

        {/* Business Hours */}
        {cleanHours ? (
          <text
            x={centerX}
            y={Number(hoursY.toFixed(2))}
            fill={palette.scheduleFill}
            fontFamily={palette.bodyFont}
            fontSize={hoursFontSize}
            fontWeight={600}
            letterSpacing={1.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {cleanHours}
          </text>
        ) : null}

        {/* Optional Tagline / Contact Note */}
        {hasNote ? (
          <text
            x={centerX}
            y={Number(noteY.toFixed(2))}
            fill={palette.noteFill}
            fontFamily={palette.bodyFont}
            fontSize={noteFontSize}
            fontWeight={500}
            letterSpacing={0.6}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {cleanNote}
          </text>
        ) : null}

        {/* Conditional Free-Theme Centered Footer Watermark (Never on Pro Themes) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={Number(Math.min(heightPt - 18, frame.outerBottom + 24).toFixed(2))}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
