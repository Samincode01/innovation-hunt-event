import Link from "next/link";
import { tracksData } from "@/data/tracksData";
import { trackPageData } from "@/data/pagesData";

export function TrackCard({ track }) {
  const href = `/track/${track.id}`;

  return (
    <article className={`segment-card ${track.id}`}>
      <Link
        className={`segment-media tile${track.image}`}
        href={href}
        aria-label={`Explore ${track.title}`}
      >
        <span className="segment-type">{track.team}</span>
        {track.pool ? (
          <span className="pool-tag">
            {track.pool} {trackPageData.prizePoolTagSuffix}
          </span>
        ) : null}
      </Link>
      <div className="segment-body">
        <h3>
          <Link href={href}>{track.title}</Link>
        </h3>
        <p>{track.summary}</p>
        <div className="segment-meta">
          <span>{track.eligibility}</span>
        </div>
        <div className="segment-bottom">
          <div>
            <small>{trackPageData.cardFeeLabel}</small>
            <strong>{track.fee}</strong>
          </div>
          <Link
            className="segment-action"
            href={href}
            aria-label={`Explore ${track.title}`}
          >
            {trackPageData.cardActionLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function TrackGrid({ tracks = tracksData }) {
  return (
    <div className="segment-grid">
      {tracks.map((track) => (
        <TrackCard key={track.id} track={track} />
      ))}
    </div>
  );
}
