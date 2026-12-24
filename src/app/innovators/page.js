import { innovatorsPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import InnovatorsDirectory from "@/components/InnovatorsDirectory";

export const metadata = {
  title: `${innovatorsPageData.breadcrumb} | The Innovation Hunt`,
  description: innovatorsPageData.subtitle,
};

export default function InnovatorsPage() {
  return (
    <>
      <PageTitle
        heading={innovatorsPageData.title}
        description={innovatorsPageData.subtitle}
        trail={innovatorsPageData.breadcrumb}
      />
      <Section>
        <InnovatorsDirectory />
      </Section>
    </>
  );
}
