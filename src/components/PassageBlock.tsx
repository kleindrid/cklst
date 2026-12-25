import { useEffect, useRef, useState } from 'react';
import type { InkScript, MarginWord, StoryPassage } from '../data/stories';
import { ChatBlock } from './ChatBlock';
import { LetterCard } from './LetterCard';
import type { AtmosphereIntensity } from './WatercolorInkLayer';

interface PassageBlockProps {
  passage: StoryPassage;
  fontSizePx: number;
  intensity: AtmosphereIntensity;
  isFirst?: boolean;
}

const SCRIPT_CLASS: Record<InkScript, string> = {
  'kr-brush': 'font-ink-kr-brush text-4xl xl:text-[2.65rem] tracking-wide',
  'kr-pen': 'font-ink-kr-pen text-3xl xl:text-[2.3rem]',
  sv: 'font-ink-sv text-3xl xl:text-[2.15rem] tracking-normal',
  fr: 'font-ink-fr text-2xl xl:text-[1.8rem] tracking-normal',
};

const TONE_COLOR: Record<MarginWord['tone'], string> = {
  indigo: 'text-[#1d3c6a]',
  sumi: 'text-[#212328]',
  slate: 'text-[#395b82]',
};

const INTENSITY_OPACITY: Record<AtmosphereIntensity, number> = {
  whisper: 0.14,
  calm: 0.22,
  vivid: 0.31,
};

function DrawingBlock({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="my-8 sm:my-10">
      <div className="mx-auto max-w-md rounded-sm bg-[#fbf9f4] border border-[#1d3c6a]/14 p-2.5 sm:p-3 shadow-xs shadow-[#1d3c6a]/5">
        {failed ? (
          <div className="flex aspect-[3/4] w-full items-center justify-center bg-[#f4f1ea] text-xs text-[#65635d]">
            {alt}
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="block w-full h-auto rounded-[2px]"
          />
        )}
        {caption && (
          <figcaption className="mt-3 px-1 text-center font-ink-kr-pen text-xl sm:text-[1.35rem] leading-snug text-[#2b4970]/85">
            {caption}
          </figcaption>
        )}
      </div>
    </figure>
  );
}

export function PassageBlock({
  passage,
  fontSizePx,
  intensity,
  isFirst = false,
}: PassageBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibility, setVisibility] = useState(isFirst ? 0.95 : 0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;

    const computeVisibility = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height * 0.5;
      const focusY = vh * 0.46;
      const maxDist = vh * 0.58;
      const dist = Math.abs(center - focusY);
      const raw = Math.max(0, 1 - dist / maxDist);
      const smooth = raw * raw * (3 - 2 * raw);
      setVisibility(smooth);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeVisibility);
      }
    };

    computeVisibility();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const targetOpacity = INTENSITY_OPACITY[intensity];

  return (
    <section
      ref={containerRef}
      className="relative mb-10 last:mb-0"
      aria-label="Reading passage"
    >
      {/* Desktop & Tablet Outer Margin Handwritten Ink Words */}
      {passage.marginWords.map((mw, idx) => {
        const phaseShift =
          idx === 0 ? visibility : Math.max(0, visibility * 1.08 - 0.08);
        const computedOpacity =
          hoveredId === mw.id
            ? Math.min(0.68, targetOpacity * 2.4)
            : phaseShift * targetOpacity;
        const translateY = (1 - phaseShift) * 14;

        const sideClasses =
          mw.side === 'left'
            ? 'md:-left-32 lg:-left-44 xl:-left-56 md:text-right'
            : 'md:-right-32 lg:-right-44 xl:-right-56 md:text-left';

        return (
          <div
            key={mw.id}
            onMouseEnter={() => setHoveredId(mw.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              top: `${mw.verticalOffset}%`,
              opacity: computedOpacity,
              transform: `translate3d(0, ${translateY}px, 0) rotate(${mw.rotate}deg)`,
            }}
            className={`hidden md:flex flex-col absolute w-40 lg:w-44 select-none transition-opacity duration-500 ease-out cursor-default ${sideClasses}`}
          >
            <span
              className={`leading-none mix-blend-multiply ${SCRIPT_CLASS[mw.script]} ${TONE_COLOR[mw.tone]}`}
            >
              {mw.word}
            </span>
            <span
              className={`mt-1.5 font-reading text-[11px] leading-snug text-[#4a5568] transition-opacity duration-300 ${
                hoveredId === mw.id ? 'opacity-90' : 'opacity-0'
              }`}
            >
              {mw.gloss}
            </span>
          </div>
        );
      })}

      {/* Central Simple Reading Prose + Time Dividers + Chat Bubbles + Drawing + Letter */}
      <div
        className="space-y-6 font-reading font-normal text-[#191a1e] tracking-[-0.004em]"
        style={{
          fontSize: `${fontSizePx}px`,
          lineHeight: 1.72,
        }}
      >
        {passage.blocks.map((block, bIdx) => {
          if (block.type === 'divider') {
            return (
              <div
                key={`${passage.id}-div-${bIdx}`}
                className="py-5 sm:py-6 flex items-center justify-center gap-3 select-none"
                role="separator"
                aria-label={block.label || 'Time passes'}
              >
                <span className="h-px w-10 bg-[#1d3c6a]/15" />
                <span className="text-[11px] tracking-[0.28em] text-[#2d5587]/55">
                  ···
                </span>
                <span className="h-px w-10 bg-[#1d3c6a]/15" />
              </div>
            );
          }

          if (block.type === 'chat') {
            return (
              <ChatBlock
                key={`${passage.id}-chat-${bIdx}`}
                messages={block.messages}
              />
            );
          }

          if (block.type === 'drawing') {
            return (
              <DrawingBlock
                key={`${passage.id}-draw-${bIdx}`}
                src={block.src}
                alt={block.alt}
                caption={block.caption}
              />
            );
          }

          if (block.type === 'letter') {
            return (
              <LetterCard
                key={`${passage.id}-letter-${bIdx}`}
                korean={block.korean}
                english={block.english}
              />
            );
          }

          if (block.variant === 'call-status') {
            return (
              <p
                key={`${passage.id}-p-${bIdx}`}
                className="text-center italic text-[#5e5c57] py-1 text-[0.95em]"
              >
                {block.text}
              </p>
            );
          }

          return (
            <p key={`${passage.id}-p-${bIdx}`} className="text-pretty">
              {block.text}
            </p>
          );
        })}
      </div>

      {/* Mobile Gentle Ink Accent Between Passages */}
      {passage.marginWords[0] && (
        <div
          className={`md:hidden mt-6 mb-2 flex ${
            passage.marginWords[0].side === 'left'
              ? 'justify-start'
              : 'justify-end'
          } select-none pointer-events-none transition-opacity duration-500`}
          style={{
            opacity: visibility * targetOpacity * 0.9,
            transform: `translate3d(0, ${(1 - visibility) * 8}px, 0) rotate(${passage.marginWords[0].rotate}deg)`,
          }}
          aria-hidden="true"
        >
          <span
            className={`leading-none mix-blend-multiply ${
              SCRIPT_CLASS[passage.marginWords[0].script]
            } ${TONE_COLOR[passage.marginWords[0].tone]}`}
          >
            {passage.marginWords[0].word}
          </span>
        </div>
      )}
    </section>
  );
}
