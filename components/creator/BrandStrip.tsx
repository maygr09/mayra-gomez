import Image from "next/image";
import Container from "@/components/layout/Container";
import type { Brand } from "@/lib/creator";

type BrandStripProps = {
  brands: Brand[];
};

function BrandLogo({ brand }: { brand: Brand }) {
  const content = (
    <div className="flex flex-col items-center text-center">
      <div className="relative h-28 w-28 md:h-32 md:w-32">
        <Image
          src={brand.logo}
          alt=""
          fill
          sizes="8rem"
          className="object-contain"
        />
      </div>

      <p className="mt-2 text-lg font-medium text-foreground">{brand.name}</p>
      {brand.descriptor && (
        <p className="text-sm text-muted">{brand.descriptor}</p>
      )}
    </div>
  );

  return brand.href ? (
    <a
      href={brand.href}
      target="_blank"
      rel="noopener noreferrer"
      className="transition-opacity duration-200 hover:opacity-80"
    >
      {content}
    </a>
  ) : (
    content
  );
}

export default function BrandStrip({ brands }: BrandStripProps) {
  return (
    <section
      aria-labelledby="creator-brands-heading"
      className="border-t border-foreground/10 py-16 md:py-24"
    >
      <Container>
        <h2
          id="creator-brands-heading"
          className="text-sm font-medium uppercase tracking-[0.2em] text-lavender-600"
        >
          Brands I&apos;ve worked with
        </h2>

        <ul className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-6">
          {brands.map((brand) => (
            <li key={brand.name}>
              <BrandLogo brand={brand} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
