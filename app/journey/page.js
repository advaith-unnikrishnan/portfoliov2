import SiteFrame from "../../components/home/SiteFrame";
import JourneyTimeline from "../components/JourneyTimeline";

export const metadata = {
  title: "Journey | Advaith U",
  alternates: { canonical: "/journey" },
};

export default function Journey() {
  return (
    <SiteFrame current="/journey">
      <h1>journey.</h1>
      <p className="lead">
        how a kid who got proper internet in 2018 ended up meeting founders for
        a living: hackathons, communities, figma, and now the early-stage
        investments team at y0.
      </p>
      <JourneyTimeline />
    </SiteFrame>
  );
}
