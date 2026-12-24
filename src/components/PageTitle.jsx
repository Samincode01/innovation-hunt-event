import Link from "next/link";
import { uiLabels } from "@/data/pagesData";

export default function PageTitle({ heading, description = "", trail = "" }) {
  return (
    <section className="title">
      <div className="shell">
        <div className="crumb">
          <Link href="/">{uiLabels.breadcrumbHome}</Link> / {trail || heading}
        </div>
        <h1>{heading}</h1>
        {description ? <p>{description}</p> : null}
      </div>
    </section>
  );
}
