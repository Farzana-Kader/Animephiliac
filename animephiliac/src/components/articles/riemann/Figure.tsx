import Image from "next/image";

interface FigureProps {
  src: string;
  alt: string;
  caption: string;
  label?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}

/**
 * Article figure for the provided conceptual illustrations. Every image carries
 * an explicit "Conceptual illustration" tag and a caption so artwork is never
 * mistaken for a photograph, historical document or exact plot.
 */
export function Figure({
  src,
  alt,
  caption,
  label = "Conceptual illustration",
  priority = false,
  className = "",
  imageClassName = "",
  sizes = "(min-width: 1024px) 768px, 100vw",
}: FigureProps) {
  return (
    <figure className={`group ${className}`}>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg shadow-slate-950/10 dark:border-slate-700">
        <Image
          src={src}
          alt={alt}
          width={1152}
          height={864}
          priority={priority}
          sizes={sizes}
          className={`h-auto w-full object-cover ${imageClassName}`}
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-slate-950/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
          {label}
        </span>
      </div>
      <figcaption className="mt-3 flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        <span aria-hidden="true" className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-electric-blue" />
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
