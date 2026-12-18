import { ImageSlot } from "@/components/media/ImageSlot";
import type { ImageSlotKey } from "@/config/images";

/**
 * Mockup de smartphone com espaço para print real do aplicativo.
 * Substitua a imagem editando o slot correspondente em src/config/images.ts.
 */
export function PhoneMockup({
  slotKey,
  tone = "dark",
  compact = false,
  priority = false,
  className = "",
}: {
  slotKey: ImageSlotKey;
  tone?: "dark" | "light";
  compact?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[290px] ${className}`}>
      {/* brilho de apoio */}
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 rounded-full bg-lime/10 blur-3xl"
      />

      {/* botões laterais */}
      <span aria-hidden="true" className="absolute -left-[3px] top-[19%] h-8 w-[3px] rounded-l-md bg-[#1a2740]" />
      <span aria-hidden="true" className="absolute -left-[3px] top-[28%] h-12 w-[3px] rounded-l-md bg-[#1a2740]" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[24%] h-14 w-[3px] rounded-r-md bg-[#1a2740]" />

      <div className="relative aspect-[9/19.2] w-full rounded-[2.7rem] border border-white/10 bg-[#040916] p-[0.55rem] shadow-device ring-1 ring-black/70">
        <div className="relative h-full w-full overflow-hidden rounded-[2.15rem] bg-ink-900 ring-1 ring-white/10">
          <ImageSlot
            slotKey={slotKey}
            tone={tone}
            compact={compact}
            priority={priority}
            sizes="(max-width: 768px) 70vw, 300px"
          />
          {/* ilha dinâmica */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2.5 z-10 h-[18px] w-[32%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/5"
          />
          {/* reflexo sutil da tela */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
