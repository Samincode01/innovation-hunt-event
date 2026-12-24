import { notFound } from "next/navigation";
import {
  opportunitiesData,
  opportunitiesPageData,
  getOpportunityById,
} from "@/data/opportunitiesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import { OpportunityPhoto } from "@/components/OpportunitiesGrid";
import DataTable from "@/components/DataTable";
import ActionButton from "@/components/ActionButton";

export function generateStaticParams() {
  return opportunitiesData.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const opportunity = getOpportunityById(id);
  if (!opportunity) return {};
  return {
    title: `${opportunity.name} | The Innovation Hunt`,
    description: opportunity.full,
  };
}

export default async function GlobalOpportunityDetailPage({ params }) {
  const { id } = await params;
  const opportunity = getOpportunityById(id);

  if (!opportunity) {
    notFound();
  }

  const { detail } = opportunitiesPageData;

  return (
    <>
      <PageTitle
        heading={opportunity.name}
        description={opportunity.full}
        trail={`Opportunities / ${opportunity.name}`}
      />
      <Section>
        <div className="detail">
          <div>
            <OpportunityPhoto opportunity={opportunity} detail />
            {opportunity.destinationImage ? (
              <figure className="destination-photo">
                <img
                  src={opportunity.destinationImage}
                  alt={opportunity.destinationAlt}
                  style={
                    opportunity.destinationPosition
                      ? { objectPosition: opportunity.destinationPosition }
                      : undefined
                  }
                />
                <figcaption>{opportunity.destinationCaption}</figcaption>
              </figure>
            ) : null}

            <article>
              <h2>{detail.overviewHeading}</h2>
              <p className="muted">{opportunity.description}</p>
            </article>

            <article>
              <h2>{detail.detailsHeading}</h2>
              <DataTable
                rows={[
                  [detail.locationLabel, opportunity.place],
                  [detail.dateLabel, opportunity.date],
                  [detail.statusLabel, opportunity.status],
                ]}
              />
            </article>

            <article>
              <h2>{detail.preparationHeading}</h2>
              <ul className="list">
                {opportunity.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article>
              <h2>{detail.pathwayHeading}</h2>
              <p className="muted">{detail.pathwayBody}</p>
            </article>
          </div>

          <aside className="side">
            <span className="badge">{opportunity.status}</span>
            <h3>{detail.resourcesHeading}</h3>
            <ActionButton
              label={detail.rulebookLabel}
              href={opportunity.rulebook}
              outline
            />
            <ActionButton
              label={detail.websiteLabel}
              href={opportunity.website}
              outline
            />
            <ActionButton
              label={
                opportunity.interest
                  ? detail.interestActiveLabel
                  : detail.interestPendingLabel
              }
              href={opportunity.interest}
            />
          </aside>
        </div>
      </Section>
    </>
  );
}
