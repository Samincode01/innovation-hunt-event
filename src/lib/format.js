import { uiLabels } from "@/data/pagesData";

export function formatMoney(amount) {
  if (amount === null || amount === undefined) {
    return uiLabels.toBeAnnounced;
  }
  return "৳" + Number(amount).toLocaleString("en-BD");
}
