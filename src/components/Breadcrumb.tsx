import { useCopy } from "@/lib/copy";
import { ChevronRight, Home } from "lucide-react";
import { Link } from "./AppLink";

export function PageHero({
  title,
  subtitle,
  breadcrumb,
  image,
}: {
  title: string;
  subtitle?: string;
  breadcrumb: string;
  image?: string;
}) {
  const { copy } = useCopy();
  return (
    <section className="relative overflow-hidden gradient-hero pt-12 pb-14 text-white md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
      {image && (
        <img
          src={image}
          alt=""
          loading="eager"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/15" />
      <div className="container-x mx-auto max-w-7xl relative">
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/70 md:text-sm">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-white">
            <Home className="h-3.5 w-3.5" /> {copy("Home")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white">{breadcrumb}</span>
        </nav>
        <h1 className="max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-sm text-white/80 sm:text-base md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
