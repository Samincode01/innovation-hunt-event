import { siteData } from "@/data/siteData";
import { uiLabels } from "@/data/pagesData";

export default function SocialLinks() {
  return (
    <div className="socials">
      {siteData.socials.facebook ? (
        <a
          className="social-link"
          href={siteData.socials.facebook}
          target="_blank"
          rel="noopener noreferrer"
        >
          {uiLabels.facebookLabel}
        </a>
      ) : (
        <span className="social-pending">{uiLabels.facebookPending}</span>
      )}
      {siteData.socials.instagram ? (
        <a
          className="social-link"
          href={siteData.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          {uiLabels.instagramLabel}
        </a>
      ) : (
        <span className="social-pending">{uiLabels.instagramPending}</span>
      )}
    </div>
  );
}
