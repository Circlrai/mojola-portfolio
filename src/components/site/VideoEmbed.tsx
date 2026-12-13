import { PlayCircle } from "lucide-react";

function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (u.hostname.includes("vimeo.com")) return `https://player.vimeo.com/video/${u.pathname.split("/").pop()}`;
    return null;
  } catch {
    return null;
  }
}

/** Responsive 16:9 video, or a labelled placeholder when no link is available yet. */
export function VideoEmbed({ title, url }: { title: string; url: string | null }) {
  const embed = url ? toEmbedUrl(url) : null;
  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden">
        {embed ? (
          <iframe
            src={embed}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div
            role="img"
            aria-label={`Placeholder: video link for ${title} to be added`}
            className="placeholder-frame absolute inset-0 flex flex-col items-center justify-center gap-3"
          >
            <PlayCircle className="size-10 text-primary" strokeWidth={1} aria-hidden />
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em]">
              Video link to be added
            </span>
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{title}</figcaption>
    </figure>
  );
}
