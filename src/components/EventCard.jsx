import { roundData } from "@/data/roundData";
import { eventCardData } from "@/data/pagesData";
import ActionButton from "./ActionButton";

export default function EventCard() {
  return (
    <div className="event">
      <div
        className="eventimage"
        role="img"
        aria-label={eventCardData.imageAriaLabel}
      >
        <span>{eventCardData.imageCaption}</span>
      </div>
      <div className="eventcopy">
        <div className="eyebrow">{eventCardData.eyebrow}</div>
        <h3>{roundData.name}</h3>
        <p className="event-subtitle">{roundData.label}</p>
        <span className="badge">{roundData.status}</span>
        <div className="facts">
          <div>
            <b>{eventCardData.dateLabel}</b> {roundData.date}
          </div>
          <div>
            <b>{eventCardData.venueLabel}</b> {roundData.venue}
          </div>
          <div>
            <b>{eventCardData.programmeLabel}</b> {roundData.programmeSummary}
          </div>
        </div>
        <div className="actions">
          <ActionButton
            label={eventCardData.viewDetailsLabel}
            href={`/round/${roundData.id}`}
          />
          <ActionButton
            label={eventCardData.registrationInfoLabel}
            href={eventCardData.registrationInfoHref}
            outline
          />
        </div>
      </div>
    </div>
  );
}
