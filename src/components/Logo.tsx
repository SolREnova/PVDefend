import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type Variant = "header" | "footer" | "cta" | "mark";

const sizes: Record<Variant, { width: number; height: number; src: string }> = {
  header: { width: 46, height: 46, src: "/brand/shield.webp" },
  footer: { width: 220, height: 330, src: "/brand/logo-full.webp" },
  cta: { width: 160, height: 240, src: "/brand/logo-full.webp" },
  mark: { width: 72, height: 72, src: "/brand/shield.webp" },
};

export function Logo({ variant = "header" }: { variant?: Variant }) {
  const asset = sizes[variant];

  if (variant === "header") {
    return (
      <Link href="/" className="brand" aria-label={`${site.name} home`}>
        <Image
          src={asset.src}
          alt=""
          width={asset.width}
          height={asset.height}
          priority
        />
        <span className="brand-text">
          <span className="brand-name">
            PV<span>DEFEND</span>
          </span>
          <span className="brand-desc">{site.descriptor}</span>
        </span>
      </Link>
    );
  }

  if (variant === "mark") {
    return (
      <Image
        src={asset.src}
        alt={`${site.name} shield logo`}
        width={asset.width}
        height={asset.height}
      />
    );
  }

  return (
    <Link href="/" aria-label={`${site.name} home`}>
      <Image
        src={asset.src}
        alt={`${site.name} — ${site.descriptor}`}
        width={asset.width}
        height={asset.height}
        style={{ width: variant === "footer" ? 180 : 140, height: "auto" }}
      />
    </Link>
  );
}
