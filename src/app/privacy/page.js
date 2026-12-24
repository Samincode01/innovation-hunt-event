import { siteData } from "@/data/siteData";
import { privacyPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";

export const metadata = {
  title: `${privacyPageData.breadcrumb} | The Innovation Hunt`,
  description: privacyPageData.subtitle,
};

export default function PrivacyPage() {
  return (
    <>
      <PageTitle
        heading={privacyPageData.title}
        description={privacyPageData.subtitle}
        trail={privacyPageData.breadcrumb}
      />
      <Section>
        <p className="muted">
          {privacyPageData.bodyPrefix}
          {siteData.email}
          {privacyPageData.bodySuffix}
        </p>
      </Section>
    </>
  );
}
