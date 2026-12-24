import Link from "next/link";
import { tracksData } from "@/data/tracksData";

export default function OverviewPricing() {
  return (
    <div className="price-grid">
      {tracksData.map((track) => (
        <Link
          key={track.id}
          className="price-item"
          href={`/track/${track.id}`}
        >
          <div>
            <h3>{track.title}</h3>
            <small>{track.team}</small>
          </div>
          <strong>{track.fee}</strong>
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      ))}
    </div>
  );
}
