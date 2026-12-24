import { generalPassData, roundData } from "@/data/roundData";
import { formatMoney } from "@/lib/format";
import PageTitle from "@/components/PageTitle";
import Section from "@/components/Section";
import BenefitsList from "@/components/BenefitsList";
import DataTable from "@/components/DataTable";
import { RegistrationButton } from "@/components/ActionButton";

export const metadata = {
  title: `${generalPassData.title} | The Innovation Hunt`,
  description: generalPassData.page.subtitle,
};

export default function GeneralPassPage() {
  const { page } = generalPassData;

  return (
    <>
      <PageTitle
        heading={generalPassData.title}
        description={page.subtitle}
        trail={page.breadcrumb}
      />
      <Section>
        <div className="detail">
          <div>
            <article>
              <h2>{page.overviewHeading}</h2>
              <p className="muted">{page.overviewBody}</p>
            </article>
            <article>
              <h2>{page.benefitsHeading}</h2>
              <BenefitsList items={generalPassData.benefits} />
            </article>
            <article>
              <h2>{page.infoHeading}</h2>
              <DataTable
                rows={[
                  ["Round", roundData.label],
                  ["Date", roundData.date],
                  ["Venue", roundData.venue],
                ]}
              />
            </article>
          </div>
          <aside className="side">
            <h3>{page.sideHeading}</h3>
            <p>
              <strong>{formatMoney(generalPassData.fee)}</strong>
            </p>
            <RegistrationButton url={generalPassData.registration} />
            <p>{page.sideNote}</p>
          </aside>
        </div>
      </Section>
    </>
  );
}
