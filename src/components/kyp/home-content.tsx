import { HomeHero } from "@/components/kyp/sections/home-hero";
import { StatsSection } from "@/components/kyp/sections/stats-section";
import { MedicationLibrarySection } from "@/components/kyp/sections/medication-library-section";
import { SynapseStudioSection } from "@/components/kyp/sections/synapse-studio-section";
import { SubstanceUseSection } from "@/components/kyp/sections/substance-use-section";
import { PediatricsSection } from "@/components/kyp/sections/pediatrics-section";
import { PgExamsSection } from "@/components/kyp/sections/pg-exams-section";
import { FaqSection } from "@/components/kyp/sections/faq-section";
import { EmergencySection } from "@/components/kyp/sections/emergency-section";
import { Footer } from "@/components/kyp/sections/footer";
import { drugs, substancePages } from "@/lib/kyp/data";

/**
 * HomeContent — the homepage body (main + footer), without the Navbar or
 * FloatingSearch. Extracted so that both `/` and `/enter` can render the
 * same homepage content, with `/enter` providing its own scroll-animated
 * header that replaces the normal Navbar during the intro transition.
 *
 * Server Component: it derives the hero's search plumbing (slug lists,
 * popular chips) from the canonical registries HERE, on the server, so
 * the client hero receives lightweight string arrays instead of pulling
 * the 145-monograph data layer into the browser bundle.
 *
 * Kept deliberately short (hero, stats, library, Synapse Studio,
 * substances, FAQ, emergency) so visitors reach the useful parts. The
 * Learn, Psychiatry, timeline, NeuroArcade and roadmap promos were
 * removed from the homepage; their pages stay reachable from the navbar
 * and footer, and the section components are still in sections/.
 */
// Search plumbing — derived from the canonical registries (never a
// second list) and passed to the client hero as plain strings.
const drugSlugs = drugs.map((d) => d.slug);
const substanceSlugs = substancePages.map((s) => s.slug);
const popularSearches = drugs.slice(0, 4).map((d) => d.genericName);

export function HomeContent() {
  return (
    <>
      <main className="flex-1">
        <HomeHero
          drugSlugs={drugSlugs}
          substanceSlugs={substanceSlugs}
          popularSearches={popularSearches}
        />
        <StatsSection />
        <MedicationLibrarySection />
        <SynapseStudioSection />
        <SubstanceUseSection />
        <PediatricsSection />
        <PgExamsSection />
        <FaqSection />
        <EmergencySection />
      </main>
      <Footer />
    </>
  );
}
