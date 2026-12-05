"use client";

import { useState } from "react";
import {
  Briefcase,
  ChevronDown,
  Code2,
  GraduationCap,
  Handshake,
  LogOut,
  Mail,
  Mic,
  Newspaper,
  Pizza,
  Rocket,
  Sprout,
  Trophy,
  Users,
  Wifi,
} from "lucide-react";

// Adapted from 21st.dev's "Timeline" (Codehagen): a dated rail with icon dots
// and a show-more toggle, rebuilt in plain CSS and grouped by year.
const L = ({ href, children }) => <a href={href}>{children}</a>;

const years = [
  {
    year: "now",
    events: [
      {
        icon: Sprout,
        now: true,
        text: (
          <>
            on the early-stage investments team at{" "}
            <L href="https://y0.co">y0</L>, meeting pre-seed founders and
            working with the partners on which companies we back.
          </>
        ),
      },
    ],
  },
  {
    year: "2024",
    events: [
      {
        month: "October",
        icon: Newspaper,
        text: (
          <>
            launched a newsletter,{" "}
            <L href="https://kuriousjobs.substack.com">
              ‘kurious opportunities’
            </L>
            , to share curated opportunities every wednesday.
          </>
        ),
      },
      {
        month: "May",
        icon: Mic,
        text: (
          <>
            launched a podcast,{" "}
            <L href="https://kuriouskathakal.com">‘kurious kathakal’</L>, to
            share stories of amazing people in tech from kerala.
          </>
        ),
      },
      {
        month: "January",
        icon: GraduationCap,
        text: (
          <>
            joined <L href="https://www.stoaschool.com/">stoa’s alt mba</L> to
            learn business fundamentals.
          </>
        ),
      },
    ],
  },
  {
    year: "2023",
    events: [
      {
        month: "December",
        icon: LogOut,
        text: "left figma after a fulfilling run, through the adobe acquisition saga, to explore what’s next.",
      },
      {
        month: "November",
        icon: Handshake,
        text: (
          <>
            consulted for friends at{" "}
            <L href="https://hoppscotch.com/">hoppscotch</L> on community
            building, marketing and devrel.
          </>
        ),
      },
      {
        month: "June",
        icon: Users,
        text: "wrapped up a long run at tinkerhub; i still volunteer with the community.",
      },
    ],
  },
  {
    year: "2021",
    events: [
      {
        month: "September",
        icon: Briefcase,
        text: "after a conversation with nadia, she hired me as regional lead to build and scale friends of figma in india.",
      },
      {
        month: "August",
        icon: Users,
        text: (
          <>
            joined <L href="https://tinkerhub.org/">tinkerhub</L> to lead
            learning initiatives, taking what i did at gdsc to all of kerala.
          </>
        ),
      },
      {
        month: "August",
        icon: Mail,
        text: (
          <>
            sent a cold email to{" "}
            <L href="https://www.linkedin.com/in/nadiahussain/">nadia</L> with
            ideas to grow the{" "}
            <L href="https://friends.figma.com/">friends of figma</L> program in
            india.
          </>
        ),
      },
      {
        month: "May",
        icon: Rocket,
        text: (
          <>
            launched a mentorship platform,{" "}
            <L href="https://www.producthunt.com/products/mendor-space">
              mendor.space
            </L>
            . it found a few users but didn’t scale.
          </>
        ),
      },
      {
        month: "February",
        icon: Trophy,
        text: (
          <>
            raised over $150k in sponsorships by cold email for{" "}
            <L href="https://ingress-hack.devfolio.co/">ingresshack</L>, the
            first hackathon in kerala backed by figma, o’reilly media and
            digitalocean.
          </>
        ),
      },
    ],
  },
  {
    year: "2020",
    events: [
      {
        month: "September",
        icon: Users,
        text: "became gdsc lead; building a community and leading a team fully online changed me.",
      },
    ],
  },
  {
    year: "2019",
    events: [
      {
        month: "June",
        icon: Handshake,
        text: (
          <>
            met <L href="https://www.linkedin.com/in/aravind1444/">aravind</L>
            , a mentor who became like a brother, and joined gdsc as a
            community organiser.
          </>
        ),
      },
      {
        month: "April",
        icon: Trophy,
        text: (
          <>
            entered my first hackathon, escaped tutorial hell, won it and
            started <L href="https://wiki.advaith.co/journey/hack.io">hack.io</L>
            .
          </>
        ),
      },
      {
        month: "January",
        icon: Code2,
        text: "published a google action, ‘mischief managed’, and fell in love with building things.",
      },
    ],
  },
  {
    year: "2018",
    events: [
      {
        month: "October",
        icon: Pizza,
        text: "went to my first tech event, ml by google. didn’t learn much, enjoyed the pizza.",
      },
      {
        month: "June",
        icon: Wifi,
        text: "got proper internet access.",
      },
    ],
  },
];

const shownYears = 3;
const monthNumber = (month) =>
  String(new Date(`${month} 1, 2000`).getMonth() + 1).padStart(2, "0");

function Year({ year, events }) {
  return (
    <section className="year" aria-label={year}>
      <h2 className="year-label">{year}</h2>
      <ol className="events">
        {events.map(({ month, icon: Icon, text, now }, i) => (
          <li className={now ? "event event-now" : "event"} key={i}>
            <span className="event-dot" aria-hidden="true">
              <Icon size={14} strokeWidth={1.75} />
            </span>
            <p className="event-date">
              {month ? (
                <time dateTime={`${year}-${monthNumber(month)}`}>{month}</time>
              ) : (
                "today"
              )}
            </p>
            <p className="event-text">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function JourneyTimeline() {
  const [showAll, setShowAll] = useState(false);
  const recent = years.slice(0, shownYears);
  const earlier = years.slice(shownYears);
  const range = `${earlier[earlier.length - 1].year}–${earlier[0].year}`;
  return (
    <div className="timeline">
      {recent.map((y) => (
        <Year key={y.year} {...y} />
      ))}
      <div id="early-years" hidden={!showAll}>
        {earlier.map((y) => (
          <Year key={y.year} {...y} />
        ))}
      </div>
      <p className="timeline-more">
        <button
          type="button"
          className="button button-quiet"
          aria-expanded={showAll}
          aria-controls="early-years"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "show less" : `the early years, ${range}`}
          <ChevronDown size={17} aria-hidden="true" />
        </button>
      </p>
    </div>
  );
}
