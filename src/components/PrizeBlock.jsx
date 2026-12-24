import { trackPageData } from "@/data/pagesData";

export default function PrizeBlock({ pool, prizes }) {
  if (!pool) return null;

  return (
    <div className="prize-block">
      <div className="prize-total">
        <span>{trackPageData.prizePoolLabel}</span>
        <strong>{pool}</strong>
      </div>
      <div className="prize-grid">
        {prizes.map(([place, amount]) => (
          <div key={place}>
            <small>{place}</small>
            <b>{amount}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
