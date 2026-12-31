# Site content

Edit `content/site.js`. It contains public information only. Never store secrets here.

- `site`: name, production URL, title and description; shared by metadata, sitemap and JSON-LD.
- `profile`: full name, headline, portrait path and alt text, location. Positioning: **on the early-stage investments team at Y0**, working with the partners (not a partner).
- `investing`: organization, website and the official funding application URL.
- `contact.email`: the only public address, `mail@advaith.co`. The Y0 work address is deliberately not on the site.
- `socials`: LinkedIn, X, Instagram, GitHub, Substack. Empty/invalid links are omitted; each shows as an icon in the footer (`components/home/BrandIcon.js`).

The portrait is `portrait-pencil.webp`, the pencil drawing on transparency. Showboxd keeps its own ticket look and appears only on `/projects` (`components/home/Showboxd.js`), which is linked from the end of About.

Home copy lives in `app/page.js`; the shared header, nav (about, journey, workspace) and footer in `components/home/SiteFrame.js`. Journey entries live in `app/components/JourneyTimeline.js`. All styling is one system in `app/globals.css` (tokens at the top, light and dark). The site is lowercase by design (`.frame { text-transform: lowercase }`).

The blog is public at `/blog`. Posts live in `posts/` as markdown; each needs `title`, `date` (YYYY-MM-DD, used for sorting and the blog list) and `excerpt`. Each new post needs its route added to `publicPages` in `content/routing.mjs`, and any images it uses added to `publicAssets`. Adding a new public image requires adding it to `publicAssets`.

## Analytics

`SiteAnalytics.js` loads Google Analytics and Vercel Analytics without a popup. It respects browser Do Not Track. Microsoft Clarity and Speed Insights are not mounted. There is no consent preference control or inferred visitor consent.

Custom event: `contact_click`, with `link_id` and `link_kind` only. Stable IDs: `home_fund_application`, `explore_y0`, `home_feedback_email`, `projects_showboxd`, `footer_email`, `footer_fund_application`, `social_<network>`. Kinds: `email`, `application`, `social`, `outbound`. Do not include emails, founder messages, video links or URL queries in event properties.

One GA4 config initialization sends the initial page view. No additional route page-view watcher. Account-side enhanced measurement and live dashboard ingestion need separate verification. Automatic analytics loading does not itself establish privacy/consent compliance; review requirements before publication.

## Validation

Run `npm run build`, then `npm start -- --port 3100` and `npm run test:homepage`. Tests cover retired-route 307 redirects, RSC requests, essential assets, metadata and absence of retired UI. Review light/dark modes and narrow mobile widths in a browser after visual changes.
