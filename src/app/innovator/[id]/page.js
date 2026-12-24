import { notFound } from "next/navigation";
import { innovatorsData } from "@/data/communityData";
import { siteData } from "@/data/siteData";
import { innovatorsPageData } from "@/data/pagesData";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import ActionButton from "@/components/ActionButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const innovator = innovatorsData.find((item) => item.id === id);
  if (!innovator) return {};
  return {
    title: `${innovator.name} | The Innovation Hunt`,
    description: innovator.project,
  };
}

export default async function InnovatorProfilePage({ params }) {
  const { id } = await params;
  const innovator = innovatorsData.find((item) => item.id === id);

  if (!innovator) {
    notFound();
  }

  const contactHref =
    innovator.contact ||
    `mailto:${siteData.email}?subject=${encodeURIComponent(
      `${innovatorsPageData.collaborationSubjectPrefix}${innovator.name}`
    )}`;

  return (
    <>
      <PageTitle
        heading={innovator.name}
        description={innovator.project}
        trail={innovatorsPageData.profileBreadcrumb}
      />
      <Section>
        <div className="detail">
          <div>
            <article>
              <h2>{innovatorsPageData.aboutHeading}</h2>
              <p>{innovator.bio || ""}</p>
            </article>
            <article>
              <h2>{innovatorsPageData.projectHeading}</h2>
              <p>{innovator.description || ""}</p>
            </article>
            <article>
              <h2>{innovatorsPageData.awardsHeading}</h2>
              <p>{innovator.achievements || ""}</p>
            </article>
          </div>
          <aside className="side">
            {innovator.photo ? (
              <img
                className="innovator-photo"
                src={innovator.photo}
                alt={innovator.name}
              />
            ) : null}
            <h3>{innovator.name}</h3>
            <p>
              {innovator.institution}
              <br />
              {innovator.level}
            </p>
            <ActionButton
              label={innovatorsPageData.collaborationLabel}
              href={contactHref}
            />
          </aside>
        </div>
      </Section>
    </>
  );
}
