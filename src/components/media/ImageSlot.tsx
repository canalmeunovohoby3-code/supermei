import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { imageSlots, type ImageSlotKey } from "@/config/images";

function CornerTicks({ dark }: { dark: boolean }) {
  const color = dark ? "border-mist/35" : "border-ink/20";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-4">
      <span className={`absolute left-0 top-0 h-3 w-3 border-l border-t ${color}`} />
      <span className={`absolute right-0 top-0 h-3 w-3 border-r border-t ${color}`} />
      <span className={`absolute bottom-0 left-0 h-3 w-3 border-b border-l ${color}`} />
      <span className={`absolute bottom-0 right-0 h-3 w-3 border-b border-r ${color}`} />
    </div>
  );
}

/**
 * Espaço de imagem reutilizável.
 * - Se `slot.src` estiver preenchido em src/config/images.ts, renderiza a imagem real
 *   com object-fit / object-position configuráveis (sem distorção).
 * - Caso contrário, exibe um placeholder visual elegante e identificado.
 * O componente ocupa 100% do contêiner pai (posicionado de forma absoluta),
 * portanto o pai deve ter dimensões/proporção definidas.
 */
export function ImageSlot({
  slotKey,
  tone = "dark",
  compact = false,
  mini = false,
  priority = false,
  sizes = "(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 560px",
}: {
  slotKey: ImageSlotKey;
  tone?: "dark" | "light";
  compact?: boolean;
  /** Versão mínima para espaços muito pequenos (apenas ícone). */
  mini?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const slot = imageSlots[slotKey];
  const dark = tone === "dark";

  if (slot.src) {
    return (
      <Image
        src={slot.src}
        alt={slot.alt}
        fill
        priority={priority}
        sizes={sizes}
        data-image-slot={slotKey}
        className={slot.fit === "contain" ? "object-contain" : "object-cover"}
        style={{ objectPosition: slot.position }}
      />
    );
  }

  if (mini) {
    return (
      <div
        role="img"
        aria-label={`Espaço reservado para imagem real: ${slot.alt}.`}
        data-image-slot={slotKey}
        className={`absolute inset-0 flex items-center justify-center overflow-hidden ${
          dark ? "bg-[#05112B]" : "bg-paper-100"
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${dark ? "bg-grid-dark opacity-70" : "bg-grid-light opacity-80"}`}
        />
        <span
          className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg ${
            dark
              ? "bg-lime/10 text-lime ring-1 ring-lime/25"
              : "bg-white text-ink-600 ring-1 ring-ink/10"
          }`}
        >
          <ImageIcon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Espaço reservado para imagem real: ${slot.alt}. Dimensão sugerida ${slot.suggestedSize}.`}
      data-image-slot={slotKey}
      className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden text-center ${
        dark ? "bg-[#05112B]" : "bg-paper-100"
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${dark ? "bg-grid-dark opacity-70" : "bg-grid-light opacity-80"}`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-2.5 rounded-[1rem] border border-dashed ${
          dark ? "border-mist/20" : "border-ink/10"
        }`}
      />
      <CornerTicks dark={dark} />

      <div className="relative z-10 flex max-w-[90%] flex-col items-center gap-2 px-3">
        <span
          className={`inline-flex h-9 w-9 items-center justify-center rounded-[0.7rem] ${
            dark
              ? "bg-lime/10 text-lime ring-1 ring-lime/25"
              : "bg-white text-ink-600 ring-1 ring-ink/10"
          }`}
        >
          <ImageIcon aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </span>
        <span
          className={`font-display text-[0.82rem] font-semibold leading-snug ${
            dark ? "text-white/90" : "text-ink"
          }`}
        >
          {slot.label}
        </span>
        <span
          className={`font-mono text-[0.58rem] font-medium uppercase tracking-[0.2em] ${
            dark ? "text-mist-500" : "text-mist-600"
          }`}
        >
          {slot.code}
        </span>
        {!compact && (
          <span
            className={`rounded-full px-2.5 py-1 text-[0.6rem] font-medium ${
              dark ? "bg-white/[0.05] text-mist-400" : "bg-white text-mist-600 ring-1 ring-ink/5"
            }`}
          >
            Espaço reservado · {slot.suggestedSize}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Caixa de proporção fixa para imagens independentes (cards, vitrines).
 */
export function SlotBox({
  slotKey,
  tone = "dark",
  compact = false,
  mini = false,
  className = "",
  rounded = "rounded-2xl",
}: {
  slotKey: ImageSlotKey;
  tone?: "dark" | "light";
  compact?: boolean;
  mini?: boolean;
  className?: string;
  rounded?: string;
}) {
  const slot = imageSlots[slotKey];
  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className}`}
      style={{ aspectRatio: slot.ratio }}
    >
      <ImageSlot slotKey={slotKey} tone={tone} compact={compact} mini={mini} />
    </div>
  );
}
