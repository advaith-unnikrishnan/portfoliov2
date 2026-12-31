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
    image: `${c.site.url}/portrait-sketch.jpg`,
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
          <h1 id="intro-title" data-enter>
            hey, i’m advaith.
          </h1>
          <p className="say" data-enter>
            [ad-vay-th] <span lang="ml">അദ്വൈത്</span>
          </p>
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
              apply for funding
            </TrackedLink>
            <TrackedLink
              className="button button-quiet"
              href={c.investing.organizationUrl}
              id="explore_y0"
              kind="outbound"
            >
              explore y0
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
        <figure className="portrait">
          <Image
            src={c.profile.portrait}
            alt={c.profile.portraitAlt}
            width={780}
            height={1003}
            sizes="(max-width: 860px) 82vw, 500px"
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
