import { useEffect, useState } from 'react';

export type AtmosphereIntensity = 'whisper' | 'calm' | 'vivid';

interface WatercolorInkLayerProps {
  intensity: AtmosphereIntensity;
}

const INTENSITY_MULTIPLIER: Record<AtmosphereIntensity, number> = {
  whisper: 0.55,
  calm: 1,
  vivid: 1.45,
};

/**
 * Computes smooth bell-curve visibility [0..1] around a target scroll progress center.
 */
function scrollBand(progress: number, center: number, spread: number): number {
  const dist = Math.abs(progress - center);
  if (dist >= spread) return 0;
  const t = 1 - dist / spread;
  // Smooth cubic ease
  return t * t * (3 - 2 * t);
}

export function WatercolorInkLayer({ intensity }: WatercolorInkLayerProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const mult = INTENSITY_MULTIPLIER[intensity];

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Different blue watercolor ink washes & droplets bloom and fade as the reader scrolls
  const topLeftOp = Math.min(0.24, (0.04 + scrollBand(scrollProgress, 0.08, 0.42) * 0.12) * mult);
  const topRightMistOp = Math.min(0.22, (0.03 + scrollBand(scrollProgress, 0.25, 0.48) * 0.11) * mult);
  const bottomRightDropOp = Math.min(0.24, (0.03 + scrollBand(scrollProgress, 0.42, 0.5) * 0.12) * mult);
  const bottomLeftWashOp = Math.min(0.24, (0.03 + scrollBand(scrollProgress, 0.65, 0.48) * 0.12) * mult);
  const lowerRightBloomOp = Math.min(0.24, (0.03 + scrollBand(scrollProgress, 0.88, 0.44) * 0.13) * mult);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Shared SVG organic watercolor edge distortion filters */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="wc-bleed-soft" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.025"
              numOctaves="4"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="2.5" />
          </filter>

          <filter id="wc-bleed-crisp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="5"
              seed="19"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="0.9" />
          </filter>
        </defs>
      </svg>

      {/* 1. Top-Left Corner: Layered Cobalt & Indigo Ink Splash + Stray Droplets */}
      <div
        className="absolute -top-12 -left-12 h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] mix-blend-multiply transition-opacity duration-500 will-change-transform"
        style={{
          opacity: topLeftOp,
          transform: `translate3d(0, ${-scrollProgress * 28}px, 0)`,
        }}
      >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <g filter="url(#wc-bleed-soft)">
            <path
              d="M35,55 C95,20 185,48 212,102 C238,154 195,222 142,235 C82,250 18,205 14,142 C10,92 15,68 35,55 Z"
              fill="#7ca4ce"
              opacity="0.55"
            />
            <path
              d="M52,65 C104,45 162,72 178,122 C192,166 150,206 108,198 C65,190 36,142 42,96 Z"
              fill="#3d6a9c"
              opacity="0.48"
            />
            <path
              d="M72,88 C104,76 135,96 138,126 C142,155 112,175 88,166 C62,156 52,108 72,88 Z"
              fill="#1d3c6a"
              opacity="0.38"
            />
          </g>
          {/* Delicate stray ink droplets */}
          <g filter="url(#wc-bleed-crisp)" fill="#2d5587">
            <circle cx="242" cy="126" r="6.5" opacity="0.55" />
            <circle cx="268" cy="108" r="3.2" opacity="0.6" />
            <circle cx="222" cy="198" r="4.8" opacity="0.45" />
            <circle cx="176" cy="252" r="3.6" opacity="0.5" />
            <circle cx="288" cy="144" r="2.2" opacity="0.45" />
          </g>
        </svg>
      </div>

      {/* 2. Top-Right Corner: Misty Cerulean Cloud Wash + Tiny Ink Dots */}
      <div
        className="absolute -top-6 -right-14 h-[320px] w-[360px] sm:h-[390px] sm:w-[440px] mix-blend-multiply transition-opacity duration-500 will-change-transform"
        style={{
          opacity: topRightMistOp,
          transform: `translate3d(0, ${scrollProgress * 22}px, 0)`,
        }}
      >
        <svg viewBox="0 0 420 360" className="h-full w-full">
          <g filter="url(#wc-bleed-soft)">
            <path
              d="M170,40 C240,12 345,25 385,92 C412,138 392,218 335,235 C270,255 190,210 165,152 C142,100 140,56 170,40 Z"
              fill="#9bc0e2"
              opacity="0.52"
            />
            <path
              d="M225,75 C278,56 342,78 358,128 C372,170 330,206 285,198 C242,190 202,134 225,75 Z"
              fill="#4e7ca9"
              opacity="0.42"
            />
          </g>
          <g filter="url(#wc-bleed-crisp)" fill="#1f4475">
            <circle cx="142" cy="118" r="4.5" opacity="0.5" />
            <circle cx="158" cy="166" r="2.8" opacity="0.55" />
            <circle cx="118" cy="144" r="2.1" opacity="0.45" />
            <circle cx="212" cy="238" r="5.2" opacity="0.4" />
          </g>
        </svg>
      </div>

      {/* 3. Bottom-Right Corner: Mid-Scroll Prussian & Sky Blue Ink Drop Cluster */}
      <div
        className="absolute -right-12 -bottom-10 h-[350px] w-[350px] sm:h-[440px] sm:w-[440px] mix-blend-multiply transition-opacity duration-500 will-change-transform"
        style={{
          opacity: bottomRightDropOp,
          transform: `translate3d(0, ${(0.5 - scrollProgress) * 32}px, 0)`,
        }}
      >
        <svg viewBox="0 0 420 420" className="h-full w-full">
          <g filter="url(#wc-bleed-soft)">
            <path
              d="M168,175 C235,130 330,145 368,215 C404,282 378,365 305,382 C230,400 155,342 145,270 C138,220 144,192 168,175 Z"
              fill="#6f9ac8"
              opacity="0.5"
            />
            <path
              d="M208,212 C265,186 322,208 338,262 C352,312 315,350 264,342 C215,335 182,275 208,212 Z"
              fill="#315d8e"
              opacity="0.46"
            />
            {/* Organic capillary bloom halo */}
            <circle
              cx="268"
              cy="275"
              r="78"
              fill="none"
              stroke="#1d3c6a"
              strokeWidth="4"
              opacity="0.22"
            />
          </g>
          <g filter="url(#wc-bleed-crisp)" fill="#1d3c6a">
            <circle cx="132" cy="212" r="5.5" opacity="0.52" />
            <circle cx="110" cy="242" r="2.8" opacity="0.48" />
            <circle cx="148" cy="162" r="3.4" opacity="0.45" />
            <circle cx="176" cy="128" r="2.2" opacity="0.4" />
            <circle cx="144" cy="316" r="4.2" opacity="0.45" />
          </g>
        </svg>
      </div>

      {/* 4. Bottom-Left Corner: Deep Slate-Blue Wash & Petal-Like Bleed */}
      <div
        className="absolute -bottom-14 -left-14 h-[340px] w-[380px] sm:h-[430px] sm:w-[460px] mix-blend-multiply transition-opacity duration-500 will-change-transform"
        style={{
          opacity: bottomLeftWashOp,
          transform: `translate3d(0, ${(0.7 - scrollProgress) * 30}px, 0)`,
        }}
      >
        <svg viewBox="0 0 440 400" className="h-full w-full">
          <g filter="url(#wc-bleed-soft)">
            <path
              d="M32,140 C98,108 196,132 235,198 C270,256 238,342 162,366 C88,388 18,332 14,258 C10,200 12,158 32,140 Z"
              fill="#84aed6"
              opacity="0.54"
            />
            <path
              d="M62,188 C118,162 184,188 198,244 C212,298 164,335 112,326 C66,318 35,254 62,188 Z"
              fill="#2e5888"
              opacity="0.44"
            />
            <path
              d="M198,236 C236,216 286,232 294,270 C302,305 268,332 232,324 C198,316 176,264 198,236 Z"
              fill="#5a88b8"
              opacity="0.4"
            />
          </g>
          <g filter="url(#wc-bleed-crisp)" fill="#1d3c6a">
            <circle cx="272" cy="186" r="5" opacity="0.5" />
            <circle cx="298" cy="214" r="3" opacity="0.48" />
            <circle cx="242" cy="148" r="3.4" opacity="0.42" />
            <circle cx="322" cy="264" r="2.5" opacity="0.42" />
          </g>
        </svg>
      </div>

      {/* 5. Closing Corner Accent (Bottom-Right Upper Mist for End of Story) */}
      <div
        className="absolute right-4 bottom-24 h-[220px] w-[260px] mix-blend-multiply transition-opacity duration-500 will-change-transform"
        style={{
          opacity: lowerRightBloomOp,
          transform: `translate3d(0, ${(1 - scrollProgress) * 24}px, 0)`,
        }}
      >
        <svg viewBox="0 0 260 220" className="h-full w-full">
          <g filter="url(#wc-bleed-soft)">
            <path
              d="M95,55 C145,25 210,48 225,96 C238,142 195,188 142,178 C95,170 68,112 95,55 Z"
              fill="#5c8ab9"
              opacity="0.42"
            />
            <path
              d="M128,82 C164,68 198,86 202,118 C205,146 172,164 142,155 C115,146 108,104 128,82 Z"
              fill="#1d3c6a"
              opacity="0.35"
            />
          </g>
          <g filter="url(#wc-bleed-crisp)" fill="#295282">
            <circle cx="72" cy="94" r="4.2" opacity="0.52" />
            <circle cx="54" cy="118" r="2.4" opacity="0.48" />
            <circle cx="84" cy="52" r="2.6" opacity="0.44" />
          </g>
        </svg>
      </div>
    </div>
  );
}
