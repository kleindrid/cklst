import { RotateCw } from 'lucide-react';
import { useState } from 'react';

export interface LetterSide {
  languageLabel?: string;
  flipButtonLabel: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

interface LetterCardProps {
  korean: LetterSide;
  english: LetterSide;
}

const LETTER_TEMPLATE_IMAGE = `${import.meta.env.BASE_URL}assets/aistudio/image_89cf3148.png`;

function LetterPaperFace({
  side,
  onFlip,
  hidden,
  isBack = false,
  signatureClass,
}: {
  side: LetterSide;
  onFlip: () => void;
  hidden: boolean;
  isBack?: boolean;
  signatureClass: string;
}) {
  return (
    <div
      className={`letter-face ${
        isBack ? 'letter-face-back' : ''
      } relative col-start-1 row-start-1 overflow-hidden rounded-sm bg-[#f9f6ef] border border-[#8e8677]/28 shadow-md shadow-[#1d3c6a]/8 ${
        hidden ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-hidden={hidden}
    >
      {/* Vintage Stationery Template Layer at soft, low opacity */}
      <img
        src={LETTER_TEMPLATE_IMAGE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-35 select-none"
      />

      {/* Letter Content positioned cleanly beneath the vintage crest */}
      <div className="relative z-10 px-7 pt-24 pb-9 sm:px-11 sm:pt-28 sm:pb-12">
        <div className="flex items-center justify-end pb-4 mb-6 border-b border-[#6e6659]/16">
          <button
            type="button"
            onClick={onFlip}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#1d3c6a] bg-[#f7f4ec]/90 hover:bg-[#eef3f8] border border-[#1d3c6a]/18 rounded transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d5587]/40"
          >
            <RotateCw className="w-3 h-3" />
            <span>{side.flipButtonLabel}</span>
          </button>
        </div>

        <div className="space-y-5 font-reading text-[15px] sm:text-[15.5px] leading-[1.82] text-[#1a1917]">
          {side.paragraphs.map((p, idx) => (
            <p key={`${isBack ? 'en' : 'kr'}-p-${idx}`} className="text-pretty">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-9 pt-5 border-t border-[#6e6659]/16 text-right font-reading text-[15px] leading-relaxed text-[#1a1917]">
          <p className="text-[#4f4a41]">{side.closing}</p>
          <p className={`mt-1 text-2xl text-[#1d3c6a] ${signatureClass}`}>
            {side.signature}
          </p>
        </div>
      </div>
    </div>
  );
}

export function LetterCard({ korean, english }: LetterCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="my-10 sm:my-12">
      <div className="letter-perspective">
        <div
          className={`letter-inner relative grid w-full ${
            isFlipped ? 'is-flipped' : ''
          }`}
        >
          <LetterPaperFace
            side={korean}
            onFlip={() => setIsFlipped(true)}
            hidden={isFlipped}
            signatureClass="font-ink-kr-pen"
          />

          <LetterPaperFace
            side={english}
            onFlip={() => setIsFlipped(false)}
            hidden={!isFlipped}
            isBack
            signatureClass="font-ink-sv"
          />
        </div>
      </div>
    </div>
  );
}
