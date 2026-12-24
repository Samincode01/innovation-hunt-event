import { resultsPageData } from "@/data/pagesData";
import { tracksData } from "@/data/tracksData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import SectionHead from "@/components/SectionHead";
import UpdatesList from "@/components/UpdatesList";
import ActionButton from "@/components/ActionButton";

export const metadata = {
  title: `${resultsPageData.breadcrumb} | The Innovation Hunt`,
  description: resultsPageData.subtitle,
};

export default function ResultsPage() {
  return (
    <>
      <PageTitle
        heading={resultsPageData.title}
        description={resultsPageData.subtitle}
        trail={resultsPageData.breadcrumb}
      />
      <Section>
        <SectionHead heading={resultsPageData.updatesHeading} />
        <UpdatesList />
      </Section>
      <Section alt>
        <SectionHead
          heading={resultsPageData.resultsHeading}
          description={resultsPageData.resultsSubtitle}
        />
        {tracksData.map((track) => (
          <div className="rowline" key={track.id}>
            <div>
              <strong>{track.title}</strong>
              <p>
                {track.result
                  ? resultsPageData.publishedLabel
                  : resultsPageData.unpublishedLabel}
              </p>
            </div>
            <ActionButton
              label={resultsPageData.viewResultsLabel}
              href={track.result}
              outline
            />
          </div>
        ))}
      </Section>
    </>
  );
}
