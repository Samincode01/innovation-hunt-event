import { siteData } from "@/data/siteData";
import { contactPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import SocialLinks from "@/components/SocialLinks";
import ActionButton from "@/components/ActionButton";

export const metadata = {
  title: `${contactPageData.breadcrumb} | The Innovation Hunt`,
  description: contactPageData.subtitle,
};

export default function ContactPage() {
  return (
    <>
      <PageTitle
        heading={contactPageData.title}
        description={contactPageData.subtitle}
        trail={contactPageData.breadcrumb}
      />
      <Section>
        <div className="contactgrid">
          <div className="card">
            <h3>{contactPageData.officialHeading}</h3>
            <p className="muted">{siteData.brand}</p>
            <a className="link" href={siteData.phoneHref}>
              {siteData.phone}
            </a>
            <a className="link" href={siteData.emailHref}>
              {siteData.email}
            </a>
            <SocialLinks />
          </div>
          <div className="card">
            <h3>{contactPageData.inquiryHeading}</h3>
            <p className="muted">{contactPageData.inquiryBody}</p>
            <ActionButton
              label={contactPageData.inquiryCtaLabel}
              href={siteData.emailHref}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
