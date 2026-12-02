import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Container } from "@/components/kyp/ui/container";
import { Section } from "@/components/kyp/ui/section";
import { PG_EXAMS } from "@/lib/kyp/pg-exams";

/**
 * PgExamsSection: homepage entry to /pg-exams. Server Component; it reads
 * the small exam registry only. Labelled "in development" because the
 * dedicated exam notes are still being built.
 */
export function PgExamsSection() {
  return (
    <Section spacing="tight">
      <Container>
        <div className="rounded-lg border border-border/60 bg-muted/20 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <p className="text-overline text-brand mb-2 inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                PG exams · in development
              </p>
              <h2
                className="font-serif font-semibold tracking-tight text-foreground"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
              >
                Preparing for a PG exam?
              </h2>
              <p className="mt-2 max-w-lg text-body-sm text-muted-foreground">
                Choose NEET PG, INI-CET or USMLE Step 1. Dedicated notes are still being built; practice questions
                and the medication library are available now.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              {PG_EXAMS.map((e) => (
                <Link
                  key={e.slug}
                  href={`/pg-exams/${e.slug}`}
                  className="group inline-flex items-center gap-2 rounded-lg border border-border bg-card/70 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {e.shortName}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
