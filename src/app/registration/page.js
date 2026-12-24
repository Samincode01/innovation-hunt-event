import { registrationData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import SectionHead from "@/components/SectionHead";
import OverviewPricing from "@/components/OverviewPricing";
import GeneralPassCard from "@/components/GeneralPassCard";

export const metadata = {
  title: `${registrationData.title} | The Innovation Hunt`,
  description: registrationData.subtitle,
};

export default function RegistrationPage() {
  return (
    <>
      <PageTitle
        heading={registrationData.title}
        description={registrationData.subtitle}
        trail={registrationData.breadcrumb}
      />
      <Section>
        <SectionHead
          heading={registrationData.feesHeading}
          description={registrationData.feesDescription}
        />
        <OverviewPricing />
        <GeneralPassCard />
      </Section>
    </>
  );
}
