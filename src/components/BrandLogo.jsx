import Link from "next/link";
import { siteData } from "@/data/siteData";

export default function BrandLogo() {
  return (
    <Link
      className="brand"
      href="/"
      aria-label={siteData.accessibility.homeAriaLabel}
    >
      {siteData.logo ? (
        <span className="logo-frame">
          <img
            className="brand-logo"
            src={siteData.logo}
            alt={siteData.logoAlt}
          />
        </span>
      ) : (
        <>
          <span className="mark">{siteData.brandMark}</span>
          <span>
            {siteData.brandFallbackTop}
            <br />
            <strong>
              {siteData.brandFallbackBottom}
              <span className="red">.</span>
            </strong>
          </span>
        </>
      )}
    </Link>
  );
}
