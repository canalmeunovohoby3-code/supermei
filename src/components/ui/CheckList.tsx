import { Check } from "lucide-react";

export function CheckList({
  items,
  tone = "dark",
  columns = 1,
  className = "",
}: {
  items: string[];
  tone?: "dark" | "light";
  columns?: 1 | 2;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ul
      className={`grid gap-x-8 gap-y-3.5 ${
        columns === 2 ? "sm:grid-cols-2" : "grid-cols-1"
      } ${className}`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-flex h-[1.15rem] w-[1.15rem] shrink-0 items-center justify-center rounded-full ${
              dark ? "bg-lime/15 text-lime" : "bg-lime text-ink"
            }`}
          >
            <Check aria-hidden="true" className="size-3" strokeWidth={2.6} />
          </span>
          <span
            className={`text-[0.9rem] leading-relaxed ${
              dark ? "text-mist-200" : "text-ink/80"
            }`}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
