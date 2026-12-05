import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SiteFrame from "../../../components/home/SiteFrame";

export default function Workspace() {
  const thingsOnDesk = [
    {
      name: 'BenQ GW2790QT 27"',
      link: "https://www.benq.com/en-in/monitor/home/gw2790qt.html",
    },
    {
      name: 'M1 Macbook Pro 13"',
      link: "https://www.apple.com/in/macbook-pro/",
    },
    {
      name: "Logitech K380 Keyboard",
      link: "https://www.amazon.in/gp/product/B0148NPH9I/ref=ppx_yo_dt_b_search_asin_title?ie=UTF8&psc=1",
    },
    {
      name: "Magic Trackpad",
      link: "https://www.apple.com/in/shop/product/MK2D3ZM/A/magic-trackpad-white-multi-touch-surface?fnode=45f1b663db61f572196e7f3037d1b01aaf76526708bff790522bdb0d4df39cb29992d55d04c9cae37c4c5118eb8fced27e34248c05d0e93c716df7c70324bf043f78ea7293e4f91a02b79b4f90ede2c2b9da3a266ff98e2defb699046082152f",
    },
    {
      name: "Airpods Pro 2nd Generation",
      link: "https://www.apple.com/in/airpods-pro/",
    },
    {
      name: "Laptop Stand",
      link: "https://www.amazon.in/gp/product/B09LCY4M26/ref=ppx_yo_dt_b_search_asin_title?ie=UTF8&psc=1",
    },
    {
      name: "Phone Stand",
      link: "https://www.amazon.in/gp/product/B0762JYGDP/ref=ppx_yo_dt_b_search_asin_title?ie=UTF8&psc=1",
    },
    {
      name: "Portronics Lamp",
      link: "https://www.amazon.in/Portronics-Indicator-Acrylonitrile-Butadiene-Polycarbonate/dp/B08NCW539V/ref=sr_1_4?crid=2R0RDONA1WE8C&dib=eyJ2IjoiMSJ9.FTdXUYp9bpRptB2Xj9XJYfVPdIvyMSSIY5ksAlsg7t8I0BR47CrzVisXSojTPDf23etC8HsxlOrf9_URfe3xr04XDjoUQgbj4ZxKy9s5yh-JjTZUNc4sPvBySZxWhbFQcy-gvZUq-8eHjmWTUKPzXK-1TTCOj7JNdwlIZ9SddBpkWJhJ0P4GaPzspdWyBSGBfRRqkWjZvW29erWz-J6J4TxOLCQCYHJy17vgxxuRf-o.sXRSNW28SxUvR7EROVra2kOJtKj4Lquo3C0tIX8i0_E&dib_tag=se&keywords=portronics+lamp&qid=1725348996&sprefix=portronics+lamp,aps,252&sr=8-4",
    },
    {
      name: "Luffy and Shanks Figure",
      link: "https://www.amazon.in/Blue-Aura-Character-Monkey-Collectible/dp/B08T9TNWJM/ref=sr_1_10?crid=DMJD9SF4SCXA&dib=eyJ2IjoiMSJ9.r_-ZJZSrAMnLrIYWtWgpeIvETOEYpvNpvV2T2PaXbRzeFHXmHJT6So3ePu_TKQ0KUz_jg5kVsRSOQGehYvLNmpQw-SQKvn_cA34G88MObveMBB1wLKuOuoJyohrbe6jvCSkWUqH4pvuQjD5SenZ2lE1K98uLuOt7ZKXwYNDQT8qsy2_PBqFKws5jdACqDvzFu3z7awVsmAQYiSY2mGvsPioFs6aZurvKwc5xlzlK3efAADlY8g7ac8hMxN8YWZgA0CRO-DnSKzti1yNZ9eVX1s99zweoZ98jOiSA9Jsi_0w.B7eFy5z3wnvQ1MPpM2CPCvIGha4TdKvhDeBxspk54xA&dib_tag=se&keywords=luffy+and+shanks+action+figure&qid=1725349128&sprefix=luffy+and+sh,aps,295&sr=8-10",
    },
  ];

  const tools = [
    {
      category: "General",
      items: [
        {
          name: "Arc",
          description: (
            <>
              my browser for years. it shuts down on dec 22, so i’m trying{" "}
              <a href="https://searchbrowser.app/">search</a>,{" "}
              <a href="https://zen-browser.app/">zen</a> and{" "}
              <a href="https://ardia.dev/">ardia</a>, but nothing truly
              replaces it. i’ll miss one of the greatest products of the last
              decade.
            </>
          ),
          link: "https://arc.net/",
        },
        {
          name: "Figma",
          description: "for prototypes, slides and all",
          link: "https://figma.com",
        },
        {
          name: "Notion",
          description: "Notetaking",
          link: "https://www.notion.so/",
        },
        {
          name: "Granola",
          description: "for notetaking",
          link: "https://join.granola.ai/t/p66q2y2ydd",
        },
        {
          name: "Raycast",
          description: "simply the best, loved this one",
          link: "https://www.raycast.com/",
        },
        {
          name: "Cal.com",
          description: "for scheduling",
          link: "https://refer.cal.com/iamadvaith",
        },
        {
          name: "Cap",
          description:
            "for async video, in place of loom; helps a ton while working remotely",
          link: "https://go.cap.so/advaith",
        },
        {
          name: "Airtable",
          description: "you know why",
          link: "https://www.airtable.com/",
        },
        {
          name: "Dub.co",
          description: "url shortener of choice, good analytics",
          link: "https://refer.dub.co/advaith-u",
        },
      ],
    },
    {
      category: "Work",
      items: [
        {
          name: "Twenty",
          description: "preferred crm",
          link: "https://twenty.com/",
        },
        {
          name: "Mattermost",
          description: "for work communication",
          link: "https://mattermost.com/",
        },
        {
          name: "Vercel",
          description: "for hosting",
          link: "https://vercel.com/",
        },
        {
          name: "Google Analytics",
          description: "for analytics",
          link: "https://analytics.google.com/",
        },
        {
          name: "Clarity",
          description: "for analytics",
          link: "https://clarity.microsoft.com/",
        },
      ],
    },
    {
      category: "Podcast",
      items: [
        {
          name: "Riverside",
          description: "to record podcast",
          link: "https://riverside.fm/",
        },
        {
          name: "Davinci Resolve",
          description: "to edit my podcast",
          link: "https://www.blackmagicdesign.com/products/davinciresolve",
        },
      ],
    },
    {
      category: "AI Tools",
      items: [
        {
          name: "ChatGPT",
          description: "for general-purpose tasks",
          link: "https://chatgpt.com/",
        },
        {
          name: "Claude",
          description: "for coding",
          link: "https://claude.ai/",
        },
        {
          name: "Grok",
          description:
            "as my personal assistant; of the assistant bots, grok is the one that stood out",
          link: "https://grok.com/",
        },
        {
          name: "Cursor",
          description: "loving it so far, the code generation is pretty good",
          link: "https://www.cursor.com/",
        },
        {
          name: "Voicenotes",
          description: "to record thoughts and much more",
          link: "https://voicenotes.com",
        },
      ],
    },
  ];

  return (
    <SiteFrame current="/workspace">
      <h1>workspace.</h1>
      <p className="lead">
        my desk, and the tools i use to work, record and make things.
      </p>
      <figure className="photo">
        <Image
          src="/images/workspace.jpg"
          alt="Advaith’s desk: a white BenQ monitor with a One Piece wallpaper, a MacBook on a vertical stand, a Logitech keyboard, a Magic Trackpad, a Luffy figure and a desk lamp"
          width={1800}
          height={1350}
          sizes="(max-width: 800px) 100vw, 760px"
        />
      </figure>
      <section className="section">
        <h2>tool stack</h2>
        <div className="ledger">
          {tools.map(({ category, items }) => (
            <div className="ledger-row" key={category}>
              <h3>{category}</h3>
              <ul>
                {items.map(({ name, description, link }) => (
                  <li key={name}>
                    <a href={link} className="ledger-link">
                      {name}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <span>{description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>on the desk</h2>
        <ul className="list desk">
          {thingsOnDesk.map(({ name, link }) => (
            <li key={name}>
              <a href={link}>{name}</a>
            </li>
          ))}
        </ul>
      </section>
    </SiteFrame>
  );
}
