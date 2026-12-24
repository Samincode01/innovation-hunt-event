import { notFound } from "next/navigation";
import { roundData } from "@/data/roundData";
import { roundPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import SectionHead from "@/components/SectionHead";
import EventCard from "@/components/EventCard";
import TrackGrid from "@/components/TrackGrid";
import OverviewPricing from "@/components/OverviewPricing";
import GeneralPassCard from "@/components/GeneralPassCard";
import DataTable from "@/components/DataTable";
import ActionButton from "@/components/ActionButton";

export function generateStaticParams() {
  return [{ id: roundData.id }];
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (id !== roundData.id) return {};
  return {
    title: `${roundData.label} | ${roundData.name}`,
    description: `${roundData.label} · ${roundData.date}`,
  };
}

export default async function RoundPage({ params }) {
  const { id } = await params;
  if (id !== roundData.id) {
    notFound();
  }

  return (
    <>
      <PageTitle
        heading={roundData.name}
        description={`${roundData.label} · ${roundData.date}`}
        trail={roundPageData.breadcrumb}
      />
      <Section>
        <EventCard />
        <SectionHead
          heading={roundPageData.segmentsHeading}
          description={roundPageData.segmentsDescription}
        />
        <TrackGrid />
      </Section>
      <Section alt>
        <SectionHead heading={roundPageData.pricingHeading} />
        <OverviewPricing />
        <GeneralPassCard />
      </Section>
      <Section alt>
        <SectionHead
          heading={roundPageData.scheduleHeading}
          description={roundPageData.scheduleDescription}
        />
        <DataTable rows={roundData.schedule} />
      </Section>
      <Section>
        <SectionHead heading={roundPageData.awardsHeading} />
        <p className="muted">{roundPageData.awardsDescription}</p>
        <div className="actions">
          <ActionButton
            label={roundPageData.internationalCtaLabel}
            href={roundPageData.internationalCtaHref}
            outline
          />
          <ActionButton
            label={roundPageData.resultsCtaLabel}
            href={roundPageData.resultsCtaHref}
            outline
          />
        </div>
      </Section>
    </>
  );
}
