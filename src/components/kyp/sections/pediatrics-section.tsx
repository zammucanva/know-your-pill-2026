import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/kyp/ui/container";
import { Section } from "@/components/kyp/ui/section";
import { PED_MODULES } from "@/lib/kyp/pediatrics";

/**
 * PediatricsSection: a short homepage pointer to KYP Pediatrics.
 * The specialty is in development: this states the plan only and carries
 * no clinical content.
 */
export function PediatricsSection() {
  return (
    <Section id="pediatrics" className="border-t border-border/30">
      <Container>
        <p className="text-overline text-brand mb-4">KYP Pediatrics · In development</p>
        <h2
          className="font-serif font-semibold tracking-[-0.03em] text-foreground leading-[1.05] max-w-3xl"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
        >
          Paediatrics is coming: {PED_MODULES.length} modules, built and reviewed carefully
        </h2>
        <p className="mt-5 max-w-2xl text-body text-muted-foreground leading-relaxed">
          Growth and development, neonatology, immunisation and every organ system, with sourced and medically
          reviewed lessons. The outline is public now; the lessons are not published yet and nothing here is
          clinical guidance.
        </p>
        <Link
          href="/pediatrics"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
        >
          See the curriculum outline <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Container>
    </Section>
  );
}
