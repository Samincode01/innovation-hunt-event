import Link from "next/link";
import { notFound } from "next/navigation";
import { tracksData, trackAliases, getTrackById } from "@/data/tracksData";
import { themesData, projectLevelsData } from "@/data/roundData";
import { trackPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import PrizeBlock from "@/components/PrizeBlock";
import DataTable from "@/components/DataTable";
import BenefitsList from "@/components/BenefitsList";
import ActionButton, { RegistrationButton } from "@/components/ActionButton";

export function generateStaticParams() {
  return [
    ...tracksData.map((track) => ({ id: track.id })),
    ...Object.keys(trackAliases).map((alias) => ({ id: alias })),
  ];
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const track = getTrackById(id);
  if (!track) return {};
  return {
    title: `${track.title} | The Innovation Hunt`,
    description: track.summary,
  };
}

export default async function TrackDetailPage({ params }) {
  const { id } = await params;
  const track = getTrackById(id);

  if (!track) {
    notFound();
  }

  return (
    <>
      <PageTitle
        heading={track.title}
        description={track.summary}
        trail={`Competitions / ${track.title}`}
      />
      <Section>
        <div className="detail">
          <div>
            <Link className="back" href={trackPageData.backHref}>
              {trackPageData.backLabel}
            </Link>
            <div
              className={`visual tile${track.image}`}
              role="img"
              aria-label={trackPageData.visualAriaLabel}
            />
            <div className="segment-facts">
              <div>
                <small>{trackPageData.eligibilityLabel}</small>
                <b>{track.eligibility}</b>
              </div>
              <div>
                <small>{trackPageData.teamSizeLabel}</small>
                <b>{track.team}</b>
              </div>
            </div>

            <article>
              <h2>{trackPageData.overviewHeading}</h2>
              <p className="muted">{track.description}</p>
            </article>

            <PrizeBlock pool={track.pool} prizes={track.prizes} />

            {track.id === "showcase" ? (
              <>
                <article>
                  <h2>{trackPageData.themesHeading}</h2>
                  <div className="themegrid">
                    {themesData.map(([name, desc]) => (
                      <div className="theme" key={name}>
                        <strong>{name}</strong>
                        <p>{desc}</p>
                      </div>
                    ))}
                  </div>
                </article>
                <article>
                  <h2>{trackPageData.projectTypesHeading}</h2>
                  <ul className="list">
                    {track.types.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </>
            ) : null}

            {track.id === "pitch" ? (
              <article>
                <h2>{trackPageData.ideaTypesHeading}</h2>
                <ul className="list">
                  {track.types.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ) : null}

            {track.id === "pitch" || track.id === "showcase" ? (
              <article>
                <h2>{trackPageData.educationCategoriesHeading}</h2>
                <DataTable rows={projectLevelsData} />
                <p className="muted">{trackPageData.educationCategoriesNote}</p>
              </article>
            ) : null}

            {track.indicativeThemes ? (
              <article>
                <h2>{trackPageData.indicativeThemesHeading}</h2>
                <div className="pillrow">
                  {track.indicativeThemes.map((theme) => (
                    <span className="pill" key={theme}>
                      {theme}
                    </span>
                  ))}
                </div>
                <p className="muted" style={{ marginTop: "12px" }}>
                  {track.indicativeThemesNote ||
                    trackPageData.indicativeThemesNote}
                </p>
              </article>
            ) : null}

            {track.olympiadCategories ? (
              <article>
                <h2>{trackPageData.olympiadCategoriesHeading}</h2>
                <DataTable rows={track.olympiadCategories} />
                {track.olympiadCategoriesNote ? (
                  <p className="muted">{track.olympiadCategoriesNote}</p>
                ) : null}
              </article>
            ) : null}

            {track.assessmentDetails ? (
              <article>
                <h2>{trackPageData.assessmentDetailsHeading}</h2>
                <DataTable rows={track.assessmentDetails} />
              </article>
            ) : null}

            {track.robotSpecs ? (
              <article>
                <h2>{trackPageData.robotSpecsHeading}</h2>
                <DataTable rows={track.robotSpecs} />
              </article>
            ) : null}

            {track.competitionFormat ? (
              <article>
                <h2>{trackPageData.competitionFormatHeading}</h2>
                <DataTable rows={track.competitionFormat} />
                {track.competitionFormatNote ? (
                  <p className="muted">{track.competitionFormatNote}</p>
                ) : null}
              </article>
            ) : null}

            <article>
              <h2>{trackPageData.rulesHeading}</h2>
              <ul className="list">
                {track.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </article>

            {track.scoring ? (
              <article>
                <h2>{trackPageData.scoringHeading}</h2>
                <DataTable rows={track.scoring} />
                {track.scoringNote ? (
                  <p className="muted">{track.scoringNote}</p>
                ) : null}
              </article>
            ) : null}

            {track.rankingCriteria ? (
              <article>
                <h2>{trackPageData.rankingCriteriaHeading}</h2>
                <ol className="list">
                  {track.rankingCriteria.map((criterion) => (
                    <li key={criterion}>{criterion}</li>
                  ))}
                </ol>
              </article>
            ) : null}

            {track.timeline ? (
              <article>
                <h2>{trackPageData.timelineHeading}</h2>
                <DataTable rows={track.timeline} />
                {track.timelineNote ? (
                  <p className="muted">{track.timelineNote}</p>
                ) : null}
              </article>
            ) : null}

            {track.preliminaryRubric ? (
              <article>
                <h2>{trackPageData.preliminaryRubricHeading}</h2>
                <DataTable rows={track.preliminaryRubric} />
              </article>
            ) : null}

            {track.rubric ? (
              <article>
                <h2>{trackPageData.rubricHeading}</h2>
                <DataTable rows={track.rubric} />
              </article>
            ) : null}

            <article>
              <h2>{trackPageData.feesHeading}</h2>
              <DataTable rows={track.pricing} />
              {track.pricingNote ? (
                <p className="muted">{track.pricingNote}</p>
              ) : null}
            </article>

            {track.benefits?.length ? (
              <article>
                <h2>{trackPageData.benefitsHeading}</h2>
                <BenefitsList items={track.benefits} />
              </article>
            ) : null}

            {track.eventDetails ? (
              <article>
                <h2>{trackPageData.eventDetailsHeading}</h2>
                <DataTable rows={track.eventDetails} />
              </article>
            ) : null}

            <article>
              <h2>{trackPageData.awardsHeading}</h2>
              <p>{track.awards}</p>
              {track.international ? (
                <div className="callout">
                  {track.international}
                  <div className="actions" style={{ marginTop: "12px" }}>
                    <ActionButton
                      label={trackPageData.internationalCtaLabel}
                      href={trackPageData.internationalCtaHref}
                      outline
                    />
                  </div>
                </div>
              ) : null}
            </article>
          </div>

          <aside className="side">
            <div className="status">{trackPageData.sideStatusLabel}</div>
            <h3>{track.fee}</h3>
            <p>
              {track.date || trackPageData.sideDateLine}
              <br />
              {track.venue || trackPageData.sideVenueLine}
            </p>
            <RegistrationButton
              url={track.registration}
              label={track.registrationLabel}
            />
            <ActionButton
              label={trackPageData.sideRulebookLabel}
              href={track.rulebook}
              outline
            />
            <p>{trackPageData.sideDisclaimer}</p>
          </aside>
        </div>
      </Section>
    </>
  );
}
