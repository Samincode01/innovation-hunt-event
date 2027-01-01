import Link from "next/link";
import { uiLabels } from "@/data/pagesData";

export default function ActionButton({
  label,
  href,
  outline = false,
  className = "",
}) {
  const classes = ["btn", outline ? "out" : "", className]
    .filter(Boolean)
    .join(" ");

  if (!href) {
    return (
      <button type="button" className={classes} disabled>
        {label}
      </button>
    );
  }

  const isExternal = /^https?:\/\//i.test(href);
  const isPdf = /\.pdf($|\?)/i.test(href);
  const isSpecial =
    isExternal ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    isPdf;

  if (isSpecial) {
    const downloadName = isPdf
      ? decodeURIComponent(href.split("?")[0].split("/").pop() || "")
      : undefined;

    return (
      <a
        className={classes}
        href={href}
        {...(isPdf ? { download: downloadName || true } : {})}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {label}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {label}
    </Link>
  );
}

export function RegistrationButton({ url, label }) {
  return (
    <ActionButton
      label={
        url
          ? label || uiLabels.registerOnPlatform
          : label || uiLabels.registrationComingSoon
      }
      href={url}
    />
  );
}
