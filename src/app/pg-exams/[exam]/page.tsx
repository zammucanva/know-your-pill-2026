import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";

import { Navbar } from "@/components/kyp/sections/navbar";
import { Footer } from "@/components/kyp/sections/footer";
import { Container } from "@/components/kyp/ui/container";
import { Section } from "@/components/kyp/ui/section";
import { PG_EXAMS, getPgExam } from "@/lib/kyp/pg-exams";

export const dynamicParams = false;

export function generateStaticParams() {
  return PG_EXAMS.map((e) => ({ exam: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ exam: string }>;
}): Promise<Metadata> {
  const { exam } = await params;
  const e = getPgExam(exam);
  if (!e) return {};
  return {
    title: `${e.name} preparation on KYP`,
    description: `What KYP offers for ${e.name} today, and what is coming next.`,
  };
}

export default async function PgExamPage({ params }: { params: Promise<{ exam: string }> }) {
  const { exam } = await params;
  const e = getPgExam(exam);
  if (!e) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="border-b border-border bg-gradient-to-b from-brand/[0.06] to-transparent">
          <Container>
            <div className="py-12 sm:py-16">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
                <Link href="/pg-exams" className="hover:text-foreground">
                  PG exams
                </Link>
                <ChevronRight className="h-3 w-3" aria-hidden />
                <span className="text-foreground">{e.name}</span>
              </nav>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{e.name}</h1>
              <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{e.summary}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                {e.region} · Conducted by {e.conductedBy}
              </p>
              <p
                role="note"
                className="mt-6 max-w-2xl rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground"
              >
                <strong className="text-foreground">In development.</strong> KYP has no dedicated {e.shortName}{" "}
                notes yet. For exam format, syllabus and dates, use the conducting body&apos;s official notices.
              </p>
            </div>
          </Container>
        </section>

        <Section spacing="tight">
          <Container>
            <h2 className="text-xl font-semibold text-foreground">Available now</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {e.availableNow.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand/40"
                  >
                    <h3 className="text-base font-semibold text-foreground">{l.label}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{l.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Open <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-xl font-semibold text-foreground">Coming next</h2>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {e.comingNext.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
