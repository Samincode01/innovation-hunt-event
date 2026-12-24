import {
  opportunitiesPageData,
  programsData,
} from "@/data/opportunitiesData";
import PageTitle from "./PageTitle";
import Section from "./Section";
import SectionHead from "./SectionHead";
import ActionButton from "./ActionButton";
import OpportunitiesGrid from "./OpportunitiesGrid";
import EmptyState from "./EmptyState";

export default function OpportunitiesView({ mode = "all" }) {
  return (
    <>
      <PageTitle
        heading={opportunitiesPageData.title}
        description={opportunitiesPageData.subtitle}
        trail={opportunitiesPageData.breadcrumb}
      />
      <Section>
        <div className="actions" style={{ marginBottom: "25px" }}>
          {opportunitiesPageData.filters.map((filter) => (
            <ActionButton
              key={filter.id}
              label={filter.label}
              href={filter.href}
              outline={mode !== filter.id}
            />
          ))}
        </div>

        {mode !== "workshops" ? (
          <>
            <SectionHead heading={opportunitiesPageData.globalHeading} />
            <OpportunitiesGrid />
          </>
        ) : null}

        {mode !== "global" ? (
          <div style={{ marginTop: "40px" }}>
            <SectionHead heading={opportunitiesPageData.workshopsHeading} />
            {programsData.length ? (
              <div className="grid">
                {programsData.map((program) => (
                  <div className="card" key={program.title}>
                    <div className="body">
                      <h3>{program.title}</h3>
                      <p>{program.description}</p>
                      <ActionButton
                        label={opportunitiesPageData.programCtaLabel}
                        href={program.link}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                heading={opportunitiesPageData.workshopsEmptyTitle}
                body={opportunitiesPageData.workshopsEmptyBody}
              />
            )}
          </div>
        ) : null}
      </Section>
    </>
  );
}
