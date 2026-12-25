import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { useState } from 'react';
import { PaperCanvas } from './components/PaperCanvas';
import { PassageBlock } from './components/PassageBlock';
import { WatercolorInkLayer } from './components/WatercolorInkLayer';
import { STORY } from './data/stories';

export default function App() {
  const [pageIndex, setPageIndex] = useState(0);
  const totalPages = STORY.pages.length;
  const currentPassages = STORY.pages[pageIndex] ?? STORY.pages[0];

  const goToPage = (nextIndex: number) => {
    setPageIndex(nextIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-[#191a1e]">
      {/* Fixed Off-White Extreme Paper Texture Background */}
      <PaperCanvas />

      {/* Scroll-Reactive Low-Opacity Blue Watercolor Ink Drops in Corners */}
      <WatercolorInkLayer intensity="calm" />

      {/* Gentle Edge Focus Veil */}
      <div
        className="reading-edge-top pointer-events-none fixed top-0 inset-x-0 h-14 z-20"
        aria-hidden="true"
      />
      <div
        className="reading-edge-bottom pointer-events-none fixed bottom-0 inset-x-0 h-20 z-20"
        aria-hidden="true"
      />

      {/* Main Contemplative Reading Column */}
      <main className="relative z-10 mx-auto max-w-[60ch] sm:max-w-[62ch] px-6 sm:px-8 pt-20 sm:pt-28 pb-28 sm:pb-36">
        <article key={pageIndex}>
          {/* Quiet Editorial Title & Description */}
          <header className="mb-12 sm:mb-14 pb-8 border-b border-[#1d3c6a]/12">
            <h1 className="font-reading text-2xl sm:text-[1.95rem] font-medium tracking-tight text-[#191a1e] leading-snug text-balance">
              {STORY.title}
            </h1>
            <div className="mt-2 flex items-center justify-between gap-4 font-reading text-sm sm:text-[15px] text-[#5e5c57] leading-relaxed">
              <p>{STORY.subtitle}</p>
              {pageIndex > 0 && (
                <span className="text-xs text-[#78746b] tabular-nums">
                  Page {pageIndex + 1} of {totalPages}
                </span>
              )}
            </div>
          </header>

          {/* Story Passages with Inline Message Bubbles & Margin Calligraphy */}
          <div className="relative">
            {currentPassages.map((passage, index) => (
              <PassageBlock
                key={passage.id}
                passage={passage}
                fontSizePx={17}
                intensity="calm"
                isFirst={index === 0}
              />
            ))}
          </div>

          {/* Quiet Colophon & Page Turn Controls */}
          <footer className="mt-20 pt-8 border-t border-[#1d3c6a]/12 flex flex-wrap items-center justify-between gap-4 text-xs font-reading text-[#65635d]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 hover:text-[#191a1e] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Return to top</span>
              </button>

              {pageIndex > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => goToPage(pageIndex - 1)}
                    className="inline-flex items-center gap-1.5 hover:text-[#1d3c6a] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous page</span>
                  </button>
                </>
              )}
            </div>

            {pageIndex < totalPages - 1 && (
              <button
                type="button"
                onClick={() => goToPage(pageIndex + 1)}
                className="inline-flex items-center gap-1.5 font-medium text-[#1d3c6a] hover:text-[#162f54] transition-colors cursor-pointer"
              >
                <span>Next page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </footer>
        </article>
      </main>
    </div>
  );
}
