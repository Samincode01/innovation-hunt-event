import { opportunitiesPageData } from "@/data/opportunitiesData";
import OpportunitiesView from "@/components/OpportunitiesView";

export const metadata = {
  title: `${opportunitiesPageData.breadcrumb} | The Innovation Hunt`,
  description: opportunitiesPageData.subtitle,
};

export default function OpportunitiesPage() {
  return <OpportunitiesView mode="all" />;
}
