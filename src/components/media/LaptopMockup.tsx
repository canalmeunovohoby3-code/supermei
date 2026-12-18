import { ImageSlot } from "@/components/media/ImageSlot";
import type { ImageSlotKey } from "@/config/images";

/**
 * Mockup de notebook com espaço para print real do painel.
 */
export function LaptopMockup({
  slotKey,
  tone = "dark",
  priority = false,
  className = "",
}: {
  slotKey: ImageSlotKey;
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-lime/[0.07] blur-3xl"
      />
      <div className="relative rounded-[1.2rem] border border-white/10 bg-[#040916] p-2 shadow-device ring-1 ring-black/60 sm:p-2.5">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.65rem] bg-ink-900 ring-1 ring-white/10">
          <ImageSlot
            slotKey={slotKey}
            tone={tone}
            priority={priority}
            sizes="(max-width: 768px) 92vw, 720px"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent"
          />
        </div>
      </div>
      {/* base */}
      <div
        aria-hidden="true"
        className="relative left-1/2 h-3.5 w-[108%] -translate-x-1/2 rounded-b-[1rem] border-x border-b border-white/10 bg-gradient-to-b from-[#1b2740] via-[#101b31] to-[#070e1d] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]"
      >
        <span className="absolute left-1/2 top-0 h-1 w-[16%] -translate-x-1/2 rounded-b-md bg-black/50" />
      </div>
    </div>
  );
}
