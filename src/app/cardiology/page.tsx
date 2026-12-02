import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, HeartPulse } from "lucide-react";

import { Navbar } from "@/components/kyp/sections/navbar";
import { Footer } from "@/components/kyp/sections/footer";
import { Container } from "@/components/kyp/ui/container";
import { Section } from "@/components/kyp/ui/section";
import { SectionHeader } from "@/components/kyp/ui/section-header";
import { CARDIO_MODULES, DISEASE_FAMILIES } from "@/lib/kyp/cardiology";
import type { ModuleTier } from "@/lib/kyp/cardiology";

/**
 * /cardiology: KYP Cardiology hub (shell).
 *
 * Structure only: the 24-module curriculum and the disease-family list. No
 * lesson content has been written or reviewed yet, and the page says so.
 */

export const metadata: Metadata = {
  // Outline only; keep out of search results until lessons are reviewed.
  robots: { index: false, follow: true },
  title: "KYP Cardiology: Curriculum (in development)",
  description:
    "The KYP Cardiology curriculum outline: 24 modules from cardiovascular anatomy to special populations. Lessons are in development and not yet medically reviewed.",
  openGraph: {
    title: "KYP Cardiology: Curriculum (in development)",
    description: "A 24-module cardiovascular curriculum outline. Lessons are in development.",
    type: "website",
    siteName: "Know Your Pill",
  },
};

const TIERS: { tier: ModuleTier; title: string; description: string }[] = [
  { tier: "foundation", title: "Foundation sciences", description: "Anatomy, embryology, histology, physiology, biochemistry and pathology of the cardiovascular system." },
  { tier: "clinical", title: "Clinical cardiology", description: "History, examination, ECG and the major cardiovascular disease groups." },
  { tier: "advanced", title: "Advanced and integrated", description: "Emergencies, diagnostics, therapeutics and special populations." },
];

export default function CardiologyHubPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="border-b border-border bg-gradient-to-b from-brand/[0.06] to-transparent">
          <Container>
            <div className="py-14 sm:py-20">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3.5 py-1.5 text-xs font-semibold text-brand">
                <HeartPulse className="h-3.5 w-3.5" aria-hidden />
                KYP Cardiology
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Cardiovascular medicine, from foundations to practice.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                A planned {CARDIO_MODULES.length}-module curriculum covering
                foundation sciences, clinical cardiology and advanced topics.
              </p>

              <p
                role="note"
                className="mt-6 max-w-2xl rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground"
              >
                <strong className="text-foreground">In development.</strong> This page
                shows the curriculum outline only. No cardiology lessons have been
                published, and nothing here has been medically reviewed. It is not a
                source of medical advice.
              </p>

              <div className="mt-8">
                <Link
                  href="/ecg-lab"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/70 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/40"
                >
                  <Activity className="h-4 w-4" aria-hidden /> Try the ECG Lab{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </Container>
        </section>

        {TIERS.map((t) => {
          const modules = CARDIO_MODULES.filter((m) => m.tier === t.tier);
          return (
            <Section key={t.tier} spacing="tight">
              <Container>
                <SectionHeader eyebrow={`${modules.length} modules`} title={t.title} description={t.description} />
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {modules.map((m) => (
                    <li key={m.id}>
                      <Link
                        href={`/cardiology/${m.slug}`}
                        className="block h-full rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand/40"
                      >
                        <p className="text-xs font-semibold text-muted-foreground">
                          Module {String(m.number).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1 text-base font-semibold text-foreground">{m.title}</h3>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {m.submodules.length} planned topics · Not yet published
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Container>
            </Section>
          );
        })}

        <Section spacing="tight">
          <Container>
            <SectionHeader
              eyebrow="Disease registry"
              title={`${DISEASE_FAMILIES.length} disease families`}
              description="The planned groupings for the disease library. Individual disease records have not been written yet."
            />
            <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {DISEASE_FAMILIES.map((f) => (
                <li key={f.id} className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground">
                  {f.name}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
