import { generalPassData } from "@/data/roundData";
import { formatMoney } from "@/lib/format";
import BenefitsList from "./BenefitsList";
import ActionButton from "./ActionButton";

export default function GeneralPassCard() {
  return (
    <div className="general-card">
      <div>
        <span className="eyebrow">{generalPassData.eyebrow}</span>
        <h3>{generalPassData.title}</h3>
        <p className="muted">{generalPassData.summary}</p>
        <BenefitsList items={generalPassData.benefits} />
      </div>
      <div className="general-price">
        <span className="status">{generalPassData.priceLabel}</span>
        <strong
          className={
            generalPassData.fee === null ? "price-pending" : undefined
          }
        >
          {formatMoney(generalPassData.fee)}
        </strong>
        <p className="muted">{generalPassData.feeSubtext}</p>
        <ActionButton
          label={generalPassData.ctaLabel}
          href={generalPassData.ctaHref}
          outline
        />
      </div>
    </div>
  );
}
