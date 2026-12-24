import ActionButton from "./ActionButton";

export default function SectionHead({
  heading,
  description = "",
  link = "",
  linkText = "View all",
  style,
  rightSlot = null,
}) {
  return (
    <div className="sectionhead" style={style}>
      <div>
        <h2>{heading}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {rightSlot || (link ? <ActionButton label={linkText} href={link} outline /> : null)}
    </div>
  );
}
