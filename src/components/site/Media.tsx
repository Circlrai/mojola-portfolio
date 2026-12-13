import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type MediaProps = {
  src: string | null;
  alt: string;
  /** Label shown on the placeholder until a real image is supplied. */
  label: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

/**
 * Shows the supplied image, or a clearly labelled placeholder frame.
 * Placeholders are used instead of stock imagery so nothing is presented
 * as documenting work it does not show.
 */
export function Media({ src, alt, label, className, imgClassName, priority }: MediaProps) {
  if (src) {
    return (
      <div className={cn("overflow-hidden bg-muted", className)}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn("zoom-media h-full w-full object-cover", imgClassName)}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn("placeholder-frame flex items-end", className)}
    >
      <div className="zoom-media absolute inset-0" aria-hidden />
      <div className="relative flex w-full items-center gap-2 border-t border-foreground/10 bg-background/70 px-4 py-3 backdrop-blur-sm">
        <ImageIcon className="size-3.5 shrink-0 text-primary" aria-hidden />
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em]">
          Placeholder · {label}
        </span>
      </div>
    </div>
  );
}
