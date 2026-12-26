import React from 'react';
import type { IllustrationId, IllustrationOption } from '../types/print';

export const ILLUSTRATION_OPTIONS: IllustrationOption[] = [
  { id: 'coffee-cup', name: 'Coffee Cup', category: 'Cafe' },
  { id: 'croissant', name: 'Croissant', category: 'Bakery' },
  { id: 'bouquet', name: 'Bouquet', category: 'Florist' },
  { id: 'shop-awning', name: 'Shop Awning', category: 'Storefront' },
  { id: 'shopping-tote', name: 'Tote Bag', category: 'Retail' },
  { id: 'none', name: 'Text Only', category: 'Minimal' },
];

export interface FlyerIllustrationProps {
  illustrationId: IllustrationId;
  inkColor: string;
  panelFill: string;
  accentFill: string;
  strokeWidth?: number;
}

/**
 * Pure vector storefront illustrations authored in a normalized 220 x 185 coordinate space.
 * Uses only flat fills and explicit SVG stroke attributes for 100% svg2pdf.js fidelity.
 */
export function FlyerIllustrationArtwork({
  illustrationId,
  inkColor,
  panelFill,
  accentFill,
  strokeWidth = 5.5,
}: FlyerIllustrationProps) {
  const sw = strokeWidth;
  const thinSw = Number((strokeWidth * 0.72).toFixed(2));

  switch (illustrationId) {
    case 'coffee-cup':
      return (
        <g>
          {/* Right mug handle */}
          <path
            d="M 150 74 C 188 64, 198 112, 155 122"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 154 88 C 171 84, 175 104, 155 108"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left walking foot */}
          <path
            d="M 96 146 L 96 156 C 82 155, 67 158, 68 166 C 69 174, 98 176, 112 170 C 116 168, 115 155, 111 148 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right stepping foot */}
          <path
            d="M 134 142 L 143 153 C 155 144, 171 137, 176 144 C 181 151, 161 166, 145 167 C 138 167, 131 157, 126 146 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Back rim of the cup */}
          <path
            d="M 56 72 C 66 50, 148 48, 158 70"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Rounded mug bowl */}
          <path
            d="M 56 72 C 45 118, 72 155, 114 153 C 155 151, 169 112, 158 70 C 145 89, 71 90, 56 72 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Splashing coffee wave bursting up and left */}
          <path
            d="M 62 72 C 64 59, 75 53, 83 50 C 66 50, 52 57, 46 53 C 43 50, 54 41, 77 36 C 61 34, 51 30, 52 25 C 54 18, 88 21, 110 40 C 123 51, 139 54, 150 66 C 135 81, 82 82, 62 72 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Floating splash droplet */}
          <circle
            cx={34}
            cy={37}
            r={6.5}
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
          />

          {/* Coffee swirl lines inside the splash */}
          <path
            d="M 96 51 C 105 53, 112 57, 116 62"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />
          <path
            d="M 90 60 C 97 61, 103 64, 107 67"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />

          {/* Cheerful retro cartoon eyes */}
          <path
            d="M 108 94 C 109 107, 117 108, 118 94"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />
          <path
            d="M 124 92 C 125 105, 133 106, 134 91"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />

          {/* Wide happy smile with cheek dimples */}
          <path
            d="M 91 106 C 102 136, 141 134, 148 99"
            fill="none"
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <path
            d="M 85 110 C 88 103, 94 100, 99 102"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />
          <path
            d="M 142 97 C 147 96, 152 98, 154 103"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />

          {/* Cup gloss highlight */}
          <path
            d="M 67 90 C 65 101, 67 110, 71 116"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />
          <circle cx={76} cy={125} r={3.2} fill={inkColor} />
        </g>
      );

    case 'croissant':
      return (
        <g>
          {/* Warm rising bakery steam wisps */}
          <path
            d="M 82 50 C 76 38, 88 30, 82 18"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />
          <path
            d="M 110 44 C 104 31, 116 23, 110 11"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />
          <path
            d="M 138 50 C 132 38, 144 30, 138 18"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />

          {/* Left tip */}
          <path
            d="M 48 134 C 31 124, 32 104, 48 94 C 54 108, 56 122, 48 134 Z"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right tip */}
          <path
            d="M 172 134 C 189 124, 188 104, 172 94 C 166 108, 164 122, 172 134 Z"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left middle pastry fold */}
          <path
            d="M 46 95 C 54 74, 72 64, 86 64 C 82 88, 78 118, 72 140 C 56 142, 46 135, 44 124 C 42 112, 44 102, 46 95 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right middle pastry fold */}
          <path
            d="M 174 95 C 166 74, 148 64, 134 64 C 138 88, 142 118, 148 140 C 164 142, 174 135, 176 124 C 178 112, 176 102, 174 95 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Plump center pastry crown */}
          <path
            d="M 80 68 C 94 56, 126 56, 140 68 C 148 94, 146 126, 136 142 C 122 148, 98 148, 84 142 C 74 126, 72 94, 80 68 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cheerful smile on croissant */}
          <circle cx={98} cy={100} r={3.5} fill={inkColor} />
          <circle cx={122} cy={100} r={3.5} fill={inkColor} />
          <path
            d="M 99 114 C 105 123, 115 123, 121 114"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />

          {/* Flaky pastry shine & crumb dots */}
          <path
            d="M 96 76 C 104 72, 116 72, 124 76"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />
          <circle cx={56} cy={156} r={3} fill={inkColor} />
          <circle cx={164} cy={154} r={3.5} fill={inkColor} />
          <circle cx={150} cy={163} r={2.4} fill={inkColor} />
        </g>
      );

    case 'bouquet':
      return (
        <g>
          {/* Leaves behind blooms */}
          <path
            d="M 86 92 C 58 84, 46 66, 54 52 C 70 54, 84 68, 92 88 Z"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 134 92 C 162 84, 174 66, 166 52 C 150 54, 136 68, 128 88 Z"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Stems */}
          <line
            x1={110}
            y1={56}
            x2={110}
            y2={106}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <line
            x1={80}
            y1={76}
            x2={98}
            y2={108}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <line
            x1={140}
            y1={76}
            x2={122}
            y2={108}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
          />

          {/* Left blossom */}
          <g>
            <circle cx={68} cy={62} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={85} cy={58} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={68} cy={80} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={86} cy={78} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={77} cy={70} r={9} fill={accentFill} stroke={inkColor} strokeWidth={thinSw} />
          </g>

          {/* Right blossom */}
          <g>
            <circle cx={135} cy={58} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={152} cy={62} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={134} cy={78} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={152} cy={80} r={11} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={143} cy={70} r={9} fill={accentFill} stroke={inkColor} strokeWidth={thinSw} />
          </g>

          {/* Top center daisy blossom */}
          <g>
            <circle cx={110} cy={26} r={12} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={126} cy={38} r={12} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={120} cy={56} r={12} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={100} cy={56} r={12} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={94} cy={38} r={12} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
            <circle cx={110} cy={43} r={10.5} fill={accentFill} stroke={inkColor} strokeWidth={thinSw} />
          </g>

          {/* Paper bouquet cone wrap */}
          <path
            d="M 68 98 L 152 98 L 116 172 C 113 177, 107 177, 104 172 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Inner paper fold line */}
          <path
            d="M 88 98 L 110 140 L 132 98"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Ribbon bow around cone */}
          <path
            d="M 104 136 C 84 128, 80 148, 102 144"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 116 136 C 136 128, 140 148, 118 144"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={110} cy={140} r={5.5} fill={panelFill} stroke={inkColor} strokeWidth={thinSw} />
        </g>
      );

    case 'shop-awning':
      return (
        <g>
          {/* Main storefront facade */}
          <rect
            x={54}
            y={76}
            width={112}
            height={86}
            rx={6}
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
          />

          {/* Arched entrance door (left) */}
          <path
            d="M 70 162 L 70 112 C 70 98, 98 98, 98 112 L 98 162 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          {/* Door handle */}
          <circle cx={90} cy={136} r={2.8} fill={inkColor} />
          {/* Tiny hanging door window */}
          <rect
            x={76}
            y={112}
            width={16}
            height={14}
            rx={2}
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={thinSw * 0.8}
          />

          {/* Display window (right) */}
          <rect
            x={110}
            y={102}
            width={42}
            height={38}
            rx={5}
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={thinSw}
          />
          {/* Window reflection lines */}
          <line
            x1={119}
            y1={128}
            x2={132}
            y2={112}
            stroke={inkColor}
            strokeWidth={thinSw * 0.85}
            strokeLinecap="round"
          />
          <line
            x1={131}
            y1={130}
            x2={141}
            y2={118}
            stroke={inkColor}
            strokeWidth={thinSw * 0.85}
            strokeLinecap="round"
          />

          {/* Awning roof trapezoid */}
          <path
            d="M 56 36 L 164 36 L 178 72 L 42 72 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinejoin="round"
          />

          {/* Alternating striped awning panels */}
          <path
            d="M 83 36 L 110 36 L 110 72 L 76 72 Z"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <path
            d="M 137 36 L 164 36 L 178 72 L 144 72 Z"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <line
            x1={110}
            y1={36}
            x2={110}
            y2={72}
            stroke={inkColor}
            strokeWidth={thinSw}
          />

          {/* Scalloped awning valance */}
          <path
            d="M 42 72 C 42 88, 76 88, 76 72 C 76 88, 110 88, 110 72 C 110 88, 144 88, 144 72 C 144 88, 178 88, 178 72"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Ground baseline */}
          <line
            x1={38}
            y1={162}
            x2={182}
            y2={162}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </g>
      );

    case 'shopping-tote':
      return (
        <g>
          {/* Back handle */}
          <path
            d="M 92 64 C 92 26, 134 26, 134 64"
            fill="none"
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />

          {/* Main tote bag body */}
          <path
            d="M 62 60 L 158 60 L 166 158 C 166 164, 161 168, 155 168 L 65 168 C 59 168, 54 164, 54 158 Z"
            fill={panelFill}
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Top cuffed band */}
          <line
            x1={60}
            y1={78}
            x2={160}
            y2={78}
            stroke={inkColor}
            strokeWidth={thinSw}
          />

          {/* Front handle */}
          <path
            d="M 86 68 C 86 24, 128 24, 128 68"
            fill="none"
            stroke={inkColor}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          {/* Handle rivet dots */}
          <circle cx={86} cy={70} r={3.5} fill={inkColor} />
          <circle cx={128} cy={70} r={3.5} fill={inkColor} />

          {/* Friendly boutique heart emblem */}
          <path
            d="M 110 144 C 110 144, 83 127, 83 110 C 83 99, 93 93, 102 99 C 106 102, 109 105, 110 108 C 111 105, 114 102, 118 99 C 127 93, 137 99, 137 110 C 137 127, 110 144, 110 144 Z"
            fill={accentFill}
            stroke={inkColor}
            strokeWidth={thinSw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Crisp vector sparkles flanking the tote */}
          <path
            d="M 38 78 L 41 86 L 49 89 L 41 92 L 38 100 L 35 92 L 27 89 L 35 86 Z"
            fill={inkColor}
          />
          <path
            d="M 182 54 L 184 60 L 190 62 L 184 64 L 182 70 L 180 64 L 174 62 L 180 60 Z"
            fill={inkColor}
          />
        </g>
      );

    case 'none':
    default:
      return null;
  }
}

/**
 * Compact preview icon for the left sidebar illustration selector grid.
 */
export function IllustrationMiniPreview({
  illustrationId,
  active,
}: {
  illustrationId: IllustrationId;
  active: boolean;
}) {
  const ink = active ? '#0F172A' : '#475569';
  const accent = active ? '#CBD5E1' : '#E2E8F0';

  if (illustrationId === 'none') {
    return (
      <svg
        width={38}
        height={32}
        viewBox="0 0 220 185"
        aria-hidden="true"
        className="w-9 h-8 block"
      >
        <line
          x1={42}
          y1={64}
          x2={178}
          y2={64}
          stroke={ink}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <line
          x1={66}
          y1={96}
          x2={154}
          y2={96}
          stroke={ink}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <line
          x1={84}
          y1={126}
          x2={136}
          y2={126}
          stroke={ink}
          strokeWidth={7}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={38}
      height={32}
      viewBox="0 0 220 185"
      aria-hidden="true"
      className="w-9 h-8 block"
    >
      <FlyerIllustrationArtwork
        illustrationId={illustrationId}
        inkColor={ink}
        panelFill="#FFFFFF"
        accentFill={accent}
        strokeWidth={8}
      />
    </svg>
  );
}
