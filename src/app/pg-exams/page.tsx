import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

import { Navbar } from "@/components/kyp/sections/navbar";
import { Footer } from "@/components/kyp/sections/footer";
import { Container } from "@/components/kyp/ui/container";
import { Section } from "@/components/kyp/ui/section";
import { PG_EXAMS } from "@/lib/kyp/pg-exams";

export const metadata: Metadata = {
  title: "PG exams: NEET PG, INI-CET and USMLE",
  description:
    "Choose your postgraduate exam: NEET PG, INI-CET or USMLE Step 1. Dedicated exam notes are in development; practice questions and the medication library are available now.",
  openGraph: {
    title: "PG exams: NEET PG, INI-CET and USMLE",
    description: "Pick your exam and see what KYP offers for it.",
    type: "website",
    siteName: "Know Your Pill",
  },
};

export default function PgExamsHubPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="border-b border-border bg-gradient-to-b from-brand/[0.06] to-transparent">
          <Container>
            <div className="py-14 sm:py-20">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3.5 py-1.5 text-xs font-semibold text-brand">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                PG exams
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Choose your exam.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Pick the postgraduate exam you are preparing for. More exams can be added later.
              </p>
              <p
                role="note"
                className="mt-6 max-w-2xl rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground"
              >
                <strong className="text-foreground">In development.</strong> Dedicated notes for each exam are
                still being prepared. Practice questions, the medication library and Study Mode are available now.
              </p>
            </div>
          </Container>
        </section>

        <Section spacing="tight">
          <Container>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PG_EXAMS.map((e) => (
                <li key={e.slug}>
                  <Link
                    href={`/pg-exams/${e.slug}`}
                    className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand/40"
                  >
                    <p className="text-xs font-semibold text-muted-foreground">{e.region}</p>
                    <h2 className="mt-1 text-xl font-semibold text-foreground">{e.name}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{e.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Open <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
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
