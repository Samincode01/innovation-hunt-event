import Link from "next/link";
import { siteData } from "@/data/siteData";
import BrandLogo from "./BrandLogo";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer id="footer">
      <div className="footer">
        <div className="shell">
          <div className="footgrid">
            <div>
              <BrandLogo />
              <p className="muted">
                {siteData.footer.tagline}
                <br />
                {siteData.footer.initiative}
              </p>
            </div>
            <div>
              <h3>{siteData.footer.exploreHeading}</h3>
              {siteData.footer.exploreLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div>
              <h3>{siteData.footer.contactHeading}</h3>
              <a href={siteData.phoneHref}>{siteData.phone}</a>
              <a href={siteData.emailHref}>{siteData.email}</a>
              <SocialLinks />
              <p className="muted">{siteData.footer.registrationNote}</p>
            </div>
          </div>
          <div className="fine">
            <span>{siteData.footer.copyright}</span>
            <Link href={siteData.footer.privacyLink.href}>
              {siteData.footer.privacyLink.label}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
