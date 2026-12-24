import { notFoundData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import ActionButton from "@/components/ActionButton";

export default function NotFound() {
  return (
    <>
      <PageTitle
        heading={notFoundData.title}
        description={notFoundData.subtitle}
        trail={notFoundData.breadcrumb}
      />
      <Section>
        <ActionButton label={notFoundData.ctaLabel} href={notFoundData.ctaHref} />
      </Section>
    </>
  );
}
