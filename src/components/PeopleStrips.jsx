"use client";

import { useState } from "react";
import {
  advisorsData,
  advisorPlaceholders,
  partnersData,
  peopleStripsData,
} from "@/data/communityData";
import Section from "./Section";
import SectionHead from "./SectionHead";

function MarqueeStrip({ id, items, renderItem, reverse = false, paused }) {
  const copies = Math.max(1, Math.ceil(1500 / (items.length * 258)));
  const repeated = Array.from({ length: copies }, (_, copyIndex) =>
    items.map((item, itemIndex) => ({
      item,
      key: `${copyIndex}-${itemIndex}`,
    }))
  ).flat();

  return (
    <div className={`strip${paused ? " paused" : ""}`} id={id}>
      <div className={`striptrack${reverse ? " reverse" : ""}`}>
        <div className="stripgroup">
          {repeated.map(({ item, key }) => renderItem(item, key))}
        </div>
        <div className="stripgroup" aria-hidden="true">
          {repeated.map(({ item, key }) => renderItem(item, `dup-${key}`))}
        </div>
      </div>
    </div>
  );
}

export default function PeopleStrips() {
  const [advisorsPaused, setAdvisorsPaused] = useState(false);
  const [partnersPaused, setPartnersPaused] = useState(false);

  const advisorItems = advisorsData.length ? advisorsData : advisorPlaceholders;

  return (
    <Section alt compact>
      <SectionHead
        heading={peopleStripsData.advisorsHeading}
        description={
          !advisorsData.length ? peopleStripsData.advisorsEmptyNote : ""
        }
        rightSlot={
          <button
            type="button"
            className="pause"
            onClick={() => setAdvisorsPaused((prev) => !prev)}
          >
            {advisorsPaused
              ? peopleStripsData.resumeLabel
              : peopleStripsData.pauseLabel}
          </button>
        }
      />
      <MarqueeStrip
        id="advisors"
        items={advisorItems}
        reverse
        paused={advisorsPaused}
        renderItem={(advisor, key) => (
          <div className="advisor" key={key}>
            {advisor.photo ? (
              <img src={advisor.photo} alt="" />
            ) : (
              <span className="advisor-placeholder" aria-hidden="true">
                ◎
              </span>
            )}
            <div>
              <strong>{advisor.name}</strong>
              <div className="muted">{advisor.designation}</div>
            </div>
          </div>
        )}
      />

      <SectionHead
        heading={peopleStripsData.partnersHeading}
        style={{ marginTop: "46px" }}
        rightSlot={
          <button
            type="button"
            className="pause"
            onClick={() => setPartnersPaused((prev) => !prev)}
          >
            {partnersPaused
              ? peopleStripsData.resumeLabel
              : peopleStripsData.pauseLabel}
          </button>
        }
      />
      <MarqueeStrip
        id="partners"
        items={partnersData}
        paused={partnersPaused}
        renderItem={(partner, key) => (
          <div className="partner" key={key}>
            {partner.logo ? (
              <img src={partner.logo} alt={partner.name} />
            ) : (
              <strong>{partner.name}</strong>
            )}
            <small>{partner.role}</small>
          </div>
        )}
      />
    </Section>
  );
}
