import { Box, Compass } from 'lucide-react';

interface ModelPreviewSlotProps {
  title: string;
  dimensionsMm?: string;
}

/**
 * Phase-2 architectural boundary for interactive 3D previews.
 * Currently renders a workshop blueprint & inspection notice ("3D previews: later")
 * and can be swapped with <model-viewer> or React Three Fiber without changing callers.
 */
export function ModelPreviewSlot({ title, dimensionsMm }: ModelPreviewSlotProps) {
  return (
    <div className="border border-dashed border-brass-600/60 bg-parchment-200/60 p-4 flex items-start gap-3">
      <div className="w-9 h-9 bg-iron-900 text-brass-300 flex items-center justify-center shrink-0 border border-brass-500/40">
        <Box className="w-4 h-4" />
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold text-iron-900">
            Interactive 3D Turntable — Phase 2
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 bg-brass-500/20 text-rust-700 border border-brass-500/40">
            Coming Later
          </span>
        </div>
        <p className="text-xs text-iron-700 leading-relaxed">
          360° mesh inspection for <span className="font-semibold">{title}</span> is scheduled for our next workshop
          release. Until then, inspect studio bench photos{dimensionsMm ? ` (${dimensionsMm})` : ''} or message us for
          a turn-around video.
        </p>
        <p className="font-mono text-[10px] text-brass-600 flex items-center gap-1 pt-0.5">
          <Compass className="w-3 h-3" /> Architecture ready for .GLB / .STL turntable drop-in
        </p>
      </div>
    </div>
  );
}
