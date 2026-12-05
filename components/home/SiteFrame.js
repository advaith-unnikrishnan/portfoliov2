import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, socialLinks, emailLink } from "../../content/site";
import BrandIcon from "./BrandIcon";
import ThemeToggle from "./ThemeToggle";
import TrackedLink from "./TrackedLink";

const pages = [
  { href: "/about", name: "about" },
  { href: "/journey", name: "journey" },
  { href: "/workspace", name: "workspace" },
  { href: "/blog", name: "blog" },
];

export default function SiteFrame({ current, children, home = false }) {
  return (
    <div className="frame">
      <a className="skip-link" href="#main">
        skip to content
      </a>
      <header className="site-header">
        <Link
          href="/"
          className="wordmark"
          aria-current={current === "/" ? "page" : undefined}
          translate="no"
        >
          advaith u<span aria-hidden="true">.</span>
        </Link>
        <nav aria-label="Main" className="site-nav">
          {pages.map(({ href, name }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === current ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </header>
      <main id="main" className={home ? "page page-home" : "page"}>
        {children}
      </main>
      <footer className="site-footer">
        <ul className="social-links" aria-label="Elsewhere">
          {socialLinks.map(({ id, href, label }) => (
            <li key={id}>
              <TrackedLink
                id={`social_${id}`}
                kind="social"
                href={href}
                className="social-link"
                data-brand={id}
                aria-label={label}
                title={label}
              >
                <BrandIcon name={id} />
              </TrackedLink>
            </li>
          ))}
        </ul>
        <div className="footer-meta">
          <TrackedLink
            id="footer_email"
            kind="email"
            href={emailLink(siteConfig.contact.email)}
            className="text-link"
          >
            {siteConfig.contact.email}
          </TrackedLink>
          {!home && (
            <TrackedLink
              id="footer_fund_application"
              kind="application"
              href={siteConfig.investing.applicationUrl}
              className="text-link"
            >
              apply to y0
              <ArrowUpRight size={13} aria-hidden="true" />
            </TrackedLink>
          )}
          <span className="footer-place">{siteConfig.profile.location}</span>
        </div>
      </footer>
    </div>
  );
}
