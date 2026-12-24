import {
  opportunitiesData,
  opportunitiesPageData,
} from "@/data/opportunitiesData";
import ActionButton from "./ActionButton";

export function OpportunityPhoto({ opportunity, detail = false }) {
  return (
    <figure className={`opportunity-photo${detail ? " detail-photo" : ""}`}>
      <img
        src={opportunity.image}
        alt={opportunity.imageAlt}
        loading="lazy"
        style={
          opportunity.imagePosition
            ? { objectPosition: opportunity.imagePosition }
            : undefined
        }
      />
      <figcaption>{opportunity.imageCredit}</figcaption>
    </figure>
  );
}

export function OpportunityCard({ opportunity }) {
  return (
    <article className="card opportunity-card">
      <OpportunityPhoto opportunity={opportunity} />
      <div className="body">
        <span className="badge">{opportunity.status}</span>
        <h3>{opportunity.name}</h3>
        <p>{opportunity.full}</p>
        <p>
          <strong>{opportunity.place}</strong>
          <br />
          {opportunity.date}
        </p>
        <div className="actions">
          <ActionButton
            label={opportunitiesPageData.cardCtaLabel}
            href={`/global/${opportunity.id}`}
            outline
          />
        </div>
      </div>
    </article>
  );
}

export default function OpportunitiesGrid({
  opportunities = opportunitiesData,
}) {
  return (
    <div className="grid two">
      {opportunities.map((opportunity) => (
        <OpportunityCard key={opportunity.id} opportunity={opportunity} />
      ))}
    </div>
  );
}
