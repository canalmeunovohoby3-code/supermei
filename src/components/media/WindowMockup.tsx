import { Lock } from "lucide-react";
import { ImageSlot } from "@/components/media/ImageSlot";
import type { ImageSlotKey } from "@/config/images";

/**
 * Moldura de janela de aplicativo para prints de painéis.
 */
export function WindowMockup({
  slotKey,
  tone = "dark",
  priority = false,
  label = "SuperMei",
  className = "",
  aspectClass = "aspect-[16/10]",
}: {
  slotKey: ImageSlotKey;
  tone?: "dark" | "light";
  priority?: boolean;
  label?: string;
  className?: string;
  aspectClass?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#040916] shadow-device ring-1 ring-black/40 ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-ink-900 px-4 py-3">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </span>
        <span className="mx-auto inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-3 py-1 text-[0.65rem] font-medium text-mist-400 ring-1 ring-white/[0.06]">
          <Lock aria-hidden="true" className="size-2.5 text-lime" />
          {label}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className={`relative w-full bg-ink-900 ${aspectClass}`}>
        <ImageSlot
          slotKey={slotKey}
          tone={tone}
          priority={priority}
          sizes="(max-width: 768px) 92vw, 640px"
        />
      </div>
    </div>
  );
}
