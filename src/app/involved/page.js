import { involvedPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import SectionHead from "@/components/SectionHead";
import InvolveCards from "@/components/InvolveCards";
import EmptyState from "@/components/EmptyState";

export const metadata = {
  title: `${involvedPageData.breadcrumb} | The Innovation Hunt`,
  description: involvedPageData.subtitle,
};

export default function InvolvedPage() {
  return (
    <>
      <PageTitle
        heading={involvedPageData.title}
        description={involvedPageData.subtitle}
        trail={involvedPageData.breadcrumb}
      />
      <Section>
        <InvolveCards />
      </Section>
      <Section alt>
        <SectionHead
          heading={involvedPageData.directoryHeading}
          description={involvedPageData.directoryDescription}
        />
        <EmptyState
          heading={involvedPageData.emptyTitle}
          body={involvedPageData.emptyBody}
        />
      </Section>
    </>
  );
}
