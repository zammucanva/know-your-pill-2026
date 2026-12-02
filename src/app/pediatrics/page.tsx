import type { Metadata } from "next";
import { Baby, ShieldAlert } from "lucide-react";

import { Navbar } from "@/components/kyp/sections/navbar";
import { Footer } from "@/components/kyp/sections/footer";
import { Container } from "@/components/kyp/ui/container";
import { Section } from "@/components/kyp/ui/section";
import { SectionHeader } from "@/components/kyp/ui/section-header";
import { PED_MODULES } from "@/lib/kyp/pediatrics";
import type { ModuleSection } from "@/lib/kyp/pediatrics";

/**
 * /pediatrics: the KYP Pediatrics hub (in development).
 *
 * Shows the curriculum outline only. There is no clinical content on this
 * page or behind it: no doses, reference ranges, schedules or disease
 * records exist yet, and nothing here is medically reviewed. The page says
 * so plainly and must keep saying so until reviewed content ships.
 */

export const metadata: Metadata = {
  title: "KYP Pediatrics (in development)",
  description:
    "KYP Pediatrics is being built: a 24-module paediatric curriculum from growth and neonatology to emergencies. Outline only; no clinical content has been published or medically reviewed yet.",
  openGraph: {
    title: "KYP Pediatrics (in development)",
    description: "The paediatric curriculum outline for Know Your Pill. Content in development, not yet medically reviewed.",
    type: "website",
    siteName: "Know Your Pill",
  },
};

const SECTIONS: { id: ModuleSection; title: string; blurb: string }[] = [
  { id: "foundations", title: "Foundations", blurb: "Introduction, growth and development, nutrition, neonatology, immunisation." },
  { id: "systems", title: "Paediatric systems", blurb: "Organ-system paediatrics, from respiratory and cardiac to ENT." },
  { id: "special", title: "Developmental, behavioural and special paediatrics", blurb: "Behaviour, adolescence, genetics, emergencies, pharmacology and community child health." },
];

export default function PediatricsHubPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="border-b border-border bg-gradient-to-b from-brand/[0.06] to-transparent">
          <Container>
            <div className="py-14 sm:py-20">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3.5 py-1.5 text-xs font-semibold text-brand">
                <Baby className="h-3.5 w-3.5" aria-hidden />
                KYP Pediatrics · In development
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Paediatrics, built carefully.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                A complete paediatric curriculum is being built for KYP: {PED_MODULES.length} modules from growth and
                neonatology to emergencies, with age-aware references and sourced, reviewed content. This page shows
                the plan. The lessons are not published yet.
              </p>
              <div
                role="note"
                className="mt-8 flex max-w-2xl gap-3 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm leading-relaxed text-foreground"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <p>
                  Nothing on this page is medical advice or clinical guidance. No drug doses, reference ranges or
                  vaccination schedules are published, and no paediatric content has been medically reviewed. For a
                  child who is unwell, contact a doctor or your local emergency service.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {SECTIONS.map((s) => (
          <Section key={s.id} spacing="tight">
            <Container>
              <SectionHeader eyebrow="Curriculum outline" title={s.title} description={s.blurb} />
              <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PED_MODULES.filter((m) => m.section === s.id).map((m) => (
                  <li key={m.id} className="rounded-xl border border-border bg-card p-4">
                    <p className="font-mono text-xs text-muted-foreground">Module {String(m.number).padStart(2, "0")}</p>
                    <h2 className="mt-1 text-sm font-semibold text-foreground">{m.title}</h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {m.topics.slice(0, 5).join(", ")}
                      {m.topics.length > 5 ? ", and more" : ""}.
                    </p>
                    <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Planned</p>
                  </li>
                ))}
              </ol>
            </Container>
          </Section>
        ))}

        <Section spacing="tight">
          <Container>
            <SectionHeader
              eyebrow="How it will work"
              title="Reviewed before it is published"
              description="Every dose, reference range, schedule and clinical statement will carry its source and a review record. Neonatal and older-child values will be kept separate. The Indian national schedule and professional-society recommendations will be shown as separate, versioned records."
            />
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
