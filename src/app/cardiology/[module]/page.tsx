import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { Navbar } from "@/components/kyp/sections/navbar";
import { Footer } from "@/components/kyp/sections/footer";
import { Container } from "@/components/kyp/ui/container";
import { CARDIO_MODULES, DISEASE_FAMILIES, getCardioModule } from "@/lib/kyp/cardiology";
import { ModuleMedicines } from "@/components/kyp/cardiology/module-medicines";

export const dynamicParams = false;

export function generateStaticParams() {
  return CARDIO_MODULES.map((m) => ({ module: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string }>;
}): Promise<Metadata> {
  const { module: slug } = await params;
  const m = getCardioModule(slug);
  if (!m) return {};
  return {
    robots: { index: false, follow: true },
    title: `${m.title} · KYP Cardiology (in development)`,
    description: `Planned topics for ${m.title}. Lessons are in development and not yet medically reviewed.`,
  };
}

export default async function CardiologyModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: slug } = await params;
  const m = getCardioModule(slug);
  if (!m) notFound();

  const families = DISEASE_FAMILIES.filter((f) => m.diseaseFamilyIds.includes(f.id));
  const prev = CARDIO_MODULES.find((x) => x.number === m.number - 1);
  const next = CARDIO_MODULES.find((x) => x.number === m.number + 1);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 pt-16">
        <Container>
          <div className="py-10">
            <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Link href="/" className="transition-colors hover:text-brand">Home</Link>
              <ChevronRight className="h-3 w-3" aria-hidden />
              <Link href="/cardiology" className="transition-colors hover:text-brand">Cardiology</Link>
              <ChevronRight className="h-3 w-3" aria-hidden />
              <span aria-current="page" className="text-foreground">{m.title}</span>
            </nav>

            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Module {String(m.number).padStart(2, "0")} · {m.tier}
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{m.title}</h1>

            <p
              role="note"
              className="mt-5 max-w-2xl rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground"
            >
              <strong className="text-foreground">In development.</strong> These are
              planned topics only. No lesson has been written or medically reviewed.
            </p>

            <h2 className="mt-10 text-lg font-semibold text-foreground">Planned topics</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {m.submodules.map((s) => (
                <li key={s} className="rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-foreground">
                  {s}
                </li>
              ))}
            </ul>

            {families.length > 0 && (
              <>
                <h2 className="mt-10 text-lg font-semibold text-foreground">Disease families</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {families.map((f) => (
                    <li key={f.id} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                      {f.name}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <ModuleMedicines moduleId={m.id} />

            <div className="mt-12 flex justify-between gap-4 text-sm">
              {prev ? (
                <Link href={`/cardiology/${prev.slug}`} className="text-brand hover:underline">
                  ← {prev.title}
                </Link>
              ) : <span />}
              {next ? (
                <Link href={`/cardiology/${next.slug}`} className="text-brand hover:underline">
                  {next.title} →
                </Link>
              ) : <span />}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
