import { competitionsData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import SectionHead from "@/components/SectionHead";
import EventCard from "@/components/EventCard";
import EmptyState from "@/components/EmptyState";
import TrackGrid from "@/components/TrackGrid";
import GeneralPassCard from "@/components/GeneralPassCard";
import ActionButton from "@/components/ActionButton";

export const metadata = {
  title: `${competitionsData.breadcrumb} | The Innovation Hunt`,
  description: competitionsData.subtitle,
};

export default function CompetitionsPage() {
  return (
    <>
      <PageTitle
        heading={competitionsData.title}
        description={competitionsData.subtitle}
        trail={competitionsData.breadcrumb}
      />
      <Section>
        <div className="pillrow">
          <span className="pill">{competitionsData.seasonPill}</span>
        </div>
        <div style={{ margin: "24px 0" }}>
          <EventCard />
        </div>
        <div className="grid two">
          {competitionsData.upcomingRounds.map((item) => (
            <EmptyState key={item.title} heading={item.title} body={item.body} />
          ))}
        </div>
      </Section>
      <Section alt>
        <SectionHead heading={competitionsData.segmentsHeading} />
        <TrackGrid />
        <GeneralPassCard />
      </Section>
      <Section>
        <SectionHead heading={competitionsData.resultsHeading} />
        <ActionButton
          label={competitionsData.resultsCtaLabel}
          href={competitionsData.resultsCtaHref}
          outline
        />
      </Section>
    </>
  );
}
