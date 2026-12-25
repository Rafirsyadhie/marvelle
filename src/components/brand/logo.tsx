import Image from "next/image";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { WORDMARK_PATH, WORDMARK_WIDTH } from "@/components/brand/wordmark-path";

/** Angles of the nine leaves in the fan, in degrees from vertical. */
const LEAVES = [-76, -57, -38, -19, 0, 19, 38, 57, 76];

/**
 * The emblem: a traveller's palm. Its leaf is the acute accent of the É in the
 * wordmark, repeated in a fan.
 */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 62" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      {LEAVES.map((angle) => (
        <path
          key={angle}
          d="M50 45C46.6 33 47.2 14 50 2c2.8 12 3.4 31 0 43Z"
          transform={`rotate(${angle} 50 56)`}
        />
      ))}
      <path d="M49.2 48h1.6l.7 14h-3Z" />
    </svg>
  );
}

function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`-10 -905 ${WORDMARK_WIDTH + 20} 925`}
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={WORDMARK_PATH} />
      <path d="M3622 -706C3650 -790 3718 -862 3818 -896C3796 -806 3726 -738 3622 -706Z" />
    </svg>
  );
}

/** Brand logo in the current text colour. `tone` only matters for image logos. */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const { logo, name } = site;

  if (logo.kind === "image") {
    return (
      <Image
        src={tone === "light" ? logo.light : logo.dark}
        alt={name}
        width={logo.width}
        height={logo.height}
        className={cn("w-auto", className)}
      />
    );
  }

  if (logo.kind === "text") {
    return (
      <span className={cn("inline-flex items-center font-display text-2xl font-medium tracking-[0.18em]", className)}>
        {name}
      </span>
    );
  }

  return (
    <>
      <Wordmark className={className} />
      <span className="sr-only">{name}</span>
    </>
  );
}
