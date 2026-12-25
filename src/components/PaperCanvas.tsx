export function PaperCanvas() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Warm-cool archival off-white cotton paper base */}
      <div className="absolute inset-0 bg-[#f5f2eb]" />

      {/* Coarse cold-press watercolor tooth */}
      <div className="paper-grain-coarse absolute inset-0 opacity-85 mix-blend-multiply" />

      {/* Fine hanji / cotton mulberry fibers */}
      <div className="paper-fibers absolute inset-0 opacity-75 mix-blend-multiply" />

      {/* Subtle mineral specks embedded in handmade paper */}
      <div className="paper-specks absolute inset-0 opacity-80" />

      {/* Soft edge paper tone falloff */}
      <div className="paper-vignette absolute inset-0" />
    </div>
  );
}
