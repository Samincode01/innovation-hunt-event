import { notFound } from "next/navigation";
import { opportunitiesPageData } from "@/data/opportunitiesData";
import OpportunitiesView from "@/components/OpportunitiesView";

const VALID_MODES = ["workshops", "global"];

export function generateStaticParams() {
  return VALID_MODES.map((mode) => ({ mode }));
}

export async function generateMetadata({ params }) {
  const { mode } = await params;
  if (!VALID_MODES.includes(mode)) return {};
  const label =
    mode === "workshops"
      ? opportunitiesPageData.workshopsHeading
      : opportunitiesPageData.globalHeading;
  return {
    title: `${label} | The Innovation Hunt`,
    description: opportunitiesPageData.subtitle,
  };
}

export default async function OpportunitiesModePage({ params }) {
  const { mode } = await params;
  if (!VALID_MODES.includes(mode)) {
    notFound();
  }
  return <OpportunitiesView mode={mode} />;
}
