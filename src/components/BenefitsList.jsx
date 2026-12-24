export default function BenefitsList({ items }) {
  return (
    <div className="benefits">
      {items.map((item) => (
        <div key={item}>
          <span className="benefit-tick" aria-hidden="true">
            ✓
          </span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
