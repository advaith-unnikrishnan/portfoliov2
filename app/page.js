import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import SiteFrame from "../components/home/SiteFrame";
import TrackedLink from "../components/home/TrackedLink";
import { emailLink, siteConfig as c, socialLinks } from "../content/site";
export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.profile.name,
    url: c.site.url,
    image: `${c.site.url}${c.profile.portrait}`,
    jobTitle: "Early-stage investments",
    worksFor: {
      "@type": "Organization",
      name: c.investing.organization,
      url: c.investing.organizationUrl,
    },
    sameAs: socialLinks.map((s) => s.href),
  };
  return (
    <>
      <SiteFrame current="/" home>
        <section className="intro" aria-labelledby="intro-title">
          <p className="eyebrow" data-enter>
            early-stage investments
            <span aria-hidden="true"> · </span>
            <span translate="no">y0</span>
          </p>
          <h1 id="intro-title" data-enter>
            hey, i’m advaith.
          </h1>
          <p className="lead" data-enter>
            i’m on the early-stage investments team at{" "}
            <span translate="no">y0</span>. i meet founders at the pre-seed
            stage and work with our partners on which companies we back.
          </p>
          <div className="actions" data-enter>
            <TrackedLink
              className="button button-primary"
              href={c.investing.applicationUrl}
              id="home_fund_application"
              kind="application"
            >
              apply for funding <ArrowUpRight size={17} aria-hidden="true" />
            </TrackedLink>
            <TrackedLink
              className="button button-quiet"
              href={c.investing.organizationUrl}
              id="explore_y0"
              kind="outbound"
            >
              explore y0 <ArrowUpRight size={17} aria-hidden="true" />
            </TrackedLink>
          </div>
          <p className="aside" data-enter>
            not a fit for y0 yet? i’m still happy to give feedback on your
            product, idea or pitch deck. write to{" "}
            <TrackedLink
              className="text-link"
              href={emailLink(c.contact.email)}
              id="home_feedback_email"
              kind="email"
            >
              {c.contact.email}
            </TrackedLink>
            .
          </p>
        </section>
        <figure className="portrait" data-enter>
          <Image
            src={c.profile.portrait}
            alt={c.profile.portraitAlt}
            width={1005}
            height={1100}
            sizes="(max-width: 720px) 78vw, 420px"
            priority
          />
        </figure>
      </SiteFrame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
