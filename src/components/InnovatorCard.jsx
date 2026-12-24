import { innovatorsPageData } from "@/data/pagesData";
import ActionButton from "./ActionButton";

export default function InnovatorCard({ innovator }) {
  return (
    <article className="card">
      <div className="body">
        {innovator.photo ? (
          <img
            className="innovator-photo"
            src={innovator.photo}
            alt={innovator.name}
          />
        ) : null}
        <h3>{innovator.name}</h3>
        <p>{innovator.institution}</p>
        <span className="badge">{innovator.category}</span>
        <p>{innovator.project}</p>
        <ActionButton
          label={innovatorsPageData.viewProfileLabel}
          href={`/innovator/${innovator.id}`}
          outline
        />
      </div>
    </article>
  );
}
