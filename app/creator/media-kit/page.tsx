import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import CaseStudySection from "@/components/projects/CaseStudySection";
import BulletList from "@/components/projects/BulletList";
import CreatorPageHeader from "@/components/creator/CreatorPageHeader";
import RateRows from "@/components/creator/RateRows";
import StatGrid from "@/components/creator/StatGrid";
import ArrowLink from "@/components/ui/ArrowLink";
import Button from "@/components/ui/Button";
import {
  audienceFacts,
  creatorStats,
  creatorVisibility,
  platforms,
  serviceAddOns,
  services,
  servicesIncluded,
  servicesNotes,
  turnaroundExtras,
  turnaroundNote,
} from "@/lib/creator";

export const metadata: Metadata = {
  title: "Media Kit — Creator — Mayra Gomez",
  description: "Audience, platforms, services and starting rates.",
};

export default function MediaKitPage() {
  return (
    <>
      <CreatorPageHeader
        title="Media Kit"
        subtitle="Everything a brand needs to decide: platforms, services, rates and turnaround."
      />

      <Container>
        {creatorVisibility.mediaKitNumbers && (
          <CaseStudySection title="Numbers">
            <StatGrid stats={creatorStats} size="md" />
          </CaseStudySection>
        )}

        <CaseStudySection title="Platforms">
          <ul>
            {platforms.map((platform) => (
              <li
                key={platform.name}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-foreground/10 py-4 first:border-t-0 first:pt-0"
              >
                <span className="text-foreground">{platform.name}</span>
                <span className="text-sm text-muted">{platform.handle}</span>
                {platform.followers && (
                  <span className="font-headline text-xl text-foreground">
                    {platform.followers}
                  </span>
                )}
                <ArrowLink href={platform.href} external>
                  Visit
                </ArrowLink>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {creatorVisibility.mediaKitAudience && (
          <CaseStudySection title="Audience">
            <StatGrid stats={audienceFacts} size="md" />
          </CaseStudySection>
        )}

        <CaseStudySection title="Services & rates">
          <p className="text-xs uppercase tracking-[0.15em]">
            Rates starting at · USD
          </p>

          <ul className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4">
            {services.map((service) => (
              <li
                key={service.title}
                className="border border-foreground/10 p-6"
              >
                <h3 className="text-lg font-medium text-foreground">
                  {service.title}
                </h3>
                <p className="font-headline mt-2 text-3xl text-lavender-600">
                  {service.startingAt}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted">
                  {service.turnaround}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-8 font-medium text-foreground">
            Every package includes
          </p>
          <div className="mt-2">
            <BulletList items={servicesIncluded} />
          </div>
        </CaseStudySection>

        <CaseStudySection title="Additional services">
          <RateRows rows={serviceAddOns} />
          <div className="mt-6 space-y-2 text-sm">
            {servicesNotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection title="Turnaround">
          <RateRows rows={turnaroundExtras} />
          <p className="mt-6 text-sm">{turnaroundNote}</p>
        </CaseStudySection>

        <section className="border-t border-foreground/10 py-12 pb-24 md:py-16 md:pb-32">
          <p className="font-headline text-2xl text-foreground md:text-3xl">
            Ready to start?
          </p>
          <div className="mt-6">
            <Button href="/creator/contact">Work with me</Button>
          </div>
        </section>
      </Container>
    </>
  );
}
