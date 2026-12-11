import Image from "next/image";

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  preload?: boolean;
  className?: string;
}

export function Logo({
  size = 40,
  showWordmark = true,
  preload = false,
  className = "",
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image
        src="/logos/animephiliac-logo.png"
        alt=""
        width={size}
        height={size}
        preload={preload}
        className="rounded-lg object-cover ring-1 ring-white/20"
      />
      {showWordmark && (
        <span className="hidden text-xl font-bold tracking-tight sm:inline">
          Animephiliac
        </span>
      )}
      <span className="sr-only">Animephiliac</span>
    </span>
  );
}
