"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLang } from "./LanguageContext";
import ThemeToggle from "./ThemeToggle";
import { localizedPath } from "../lib/site";

const CITY = "San Francisco";
const TIME_ZONE = "America/Los_Angeles";

const SOCIAL_LINKS = [
  { label: "IN", name: "LinkedIn", href: "https://www.linkedin.com/in/farukaltinok" },
  { label: "IG", name: "Instagram", href: "https://www.instagram.com/farukaltiinok/" },
];

function formatTime(d: Date, city: string, lang: string) {
  if (lang === "de") {
    const parts = new Intl.DateTimeFormat("de-DE", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).formatToParts(d);

    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
    return `${city}, ${get("hour")}:${get("minute")}:${get("second")} Uhr`;
  }

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).formatToParts(d);

  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${city}, ${get("hour")}:${get("minute")}:${get("second")} ${get("dayPeriod")}`;
}

export default function Footer() {
  const [now, setNow] = useState<Date>(() => new Date());
  const { lang, t } = useLang();

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const stamp = useMemo(() => formatTime(now, CITY, lang), [now, lang]);

  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="site-footerInner">
        <Link href={localizedPath("/impressum", lang)} className="site-footerLeftLink">
          {t("footer.impressum")}
        </Link>

        <div className="site-footerRight">
          <div className="site-footerLinks">
            {SOCIAL_LINKS.map(({ label, name, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="me noopener"
                aria-label={name}
                className="site-footerLink"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="site-footerMeta">{stamp}</div>

          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}