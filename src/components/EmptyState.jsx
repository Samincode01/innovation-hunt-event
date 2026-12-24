export default function EmptyState({ heading, body }) {
  return (
    <div className="empty">
      <h3>{heading}</h3>
      <div>{body}</div>
    </div>
  );
}
