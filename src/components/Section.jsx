export default function Section({
  children,
  alt = false,
  compact = false,
}) {
  const classes = ["section", alt ? "alt" : "", compact ? "compact" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      <div className="shell">{children}</div>
    </section>
  );
}
