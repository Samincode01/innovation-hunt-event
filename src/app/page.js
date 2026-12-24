import { homeData } from "@/data/pagesData";
import { innovatorsData } from "@/data/communityData";
import ActionButton from "@/components/ActionButton";
import Section from "@/components/Section";
import SectionHead from "@/components/SectionHead";
import TrackGrid from "@/components/TrackGrid";
import GeneralPassCard from "@/components/GeneralPassCard";
import InnovatorCard from "@/components/InnovatorCard";
import EmptyState from "@/components/EmptyState";
import OpportunitiesGrid from "@/components/OpportunitiesGrid";
import UpdatesList from "@/components/UpdatesList";
import InvolveCards from "@/components/InvolveCards";
import PeopleStrips from "@/components/PeopleStrips";

export default function HomePage() {
  const {
    hero,
    challengesSection,
    talentSection,
    innovatorsSection,
    opportunitiesSection,
    workshopsSection,
    updatesSection,
    involvedSection,
  } = homeData;

  return (
    <>
      <section className="hero">
        <div className="shell">
          <div className="hero-info">
            {hero.kickers.map((kicker) => (
              <span className="hero-kicker" key={kicker}>
                {kicker}
              </span>
            ))}
          </div>
          <h1>
            {hero.headingPrefix}
            <span>{hero.headingHighlight}</span>
          </h1>
          <p>{hero.description}</p>
          <div className="hero-facts">
            {hero.facts.map((fact) => (
              <div key={fact.label}>
                <small>{fact.label}</small>
                <b>{fact.value}</b>
              </div>
            ))}
          </div>
          <div className="actions">
            <ActionButton
              label={hero.primaryCta.label}
              href={hero.primaryCta.href}
            />
            <ActionButton
              label={hero.secondaryCta.label}
              href={hero.secondaryCta.href}
              outline
            />
          </div>
        </div>
      </section>

      <Section alt>
        <SectionHead
          heading={challengesSection.heading}
          description={challengesSection.description}
        />
        <TrackGrid />
        <GeneralPassCard />
      </Section>

      <Section>
        <div className="split">
          <div>
            <div className="eyebrow">{talentSection.eyebrow}</div>
            <h2>{talentSection.heading}</h2>
            <p>{talentSection.description}</p>
            <ActionButton
              label={talentSection.ctaLabel}
              href={talentSection.ctaHref}
              outline
            />
          </div>
          <div
            className={`visual ${talentSection.visualTile}`}
            role="img"
            aria-label={talentSection.visualAriaLabel}
          />
        </div>
      </Section>

      <Section alt>
        <SectionHead
          heading={innovatorsSection.heading}
          description={innovatorsSection.description}
          link={innovatorsSection.ctaHref}
          linkText={innovatorsSection.ctaLabel}
        />
        {innovatorsData.length ? (
          <div className="grid">
            {innovatorsData.slice(0, 3).map((innovator) => (
              <InnovatorCard key={innovator.id} innovator={innovator} />
            ))}
          </div>
        ) : (
          <EmptyState
            heading={innovatorsSection.emptyTitle}
            body={innovatorsSection.emptyBody}
          />
        )}
      </Section>

      <Section>
        <SectionHead
          heading={opportunitiesSection.heading}
          description={opportunitiesSection.description}
          link={opportunitiesSection.ctaHref}
          linkText={opportunitiesSection.ctaLabel}
        />
        <OpportunitiesGrid />
      </Section>

      <Section alt>
        <div className="split">
          <div
            className={`visual ${workshopsSection.visualTile}`}
            role="img"
            aria-label={workshopsSection.visualAriaLabel}
          />
          <div>
            <div className="eyebrow">{workshopsSection.eyebrow}</div>
            <h2>{workshopsSection.heading}</h2>
            <p>{workshopsSection.description}</p>
            <ActionButton
              label={workshopsSection.ctaLabel}
              href={workshopsSection.ctaHref}
              outline
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead
          heading={updatesSection.heading}
          link={updatesSection.ctaHref}
          linkText={updatesSection.ctaLabel}
        />
        <UpdatesList />
      </Section>

      <Section alt>
        <SectionHead
          heading={involvedSection.heading}
          description={involvedSection.description}
          link={involvedSection.ctaHref}
          linkText={involvedSection.ctaLabel}
        />
        <InvolveCards />
      </Section>

      <PeopleStrips />
    </>
  );
}
