import { aboutPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import SectionHead from "@/components/SectionHead";
import ActionButton from "@/components/ActionButton";

export const metadata = {
  title: `${aboutPageData.breadcrumb} | The Innovation Hunt`,
  description: aboutPageData.subtitle,
};

export default function AboutPage() {
  return (
    <>
      <PageTitle
        heading={aboutPageData.title}
        description={aboutPageData.subtitle}
        trail={aboutPageData.breadcrumb}
      />
      <Section>
        <div className="split">
          <div>
            <h2>{aboutPageData.splitHeading}</h2>
            <p>{aboutPageData.splitBody}</p>
            <ActionButton
              label={aboutPageData.splitCtaLabel}
              href={aboutPageData.splitCtaHref}
            />
          </div>
          <div
            className={`visual ${aboutPageData.splitVisualTile}`}
            role="img"
            aria-label={aboutPageData.splitVisualAriaLabel}
          />
        </div>
      </Section>
      <Section alt>
        <SectionHead heading={aboutPageData.objectivesHeading} />
        <div className="grid two">
          {aboutPageData.objectives.map((objective) => (
            <div className="card" key={objective.title}>
              <div className="body">
                <h3>{objective.title}</h3>
                <p>{objective.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
