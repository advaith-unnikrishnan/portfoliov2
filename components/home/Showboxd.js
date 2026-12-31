import Image from "next/image";
import TrackedLink from "./TrackedLink";

const tickets = ["vaazha-2", "with-love", "spider-man"];

export default function Showboxd() {
  return (
    <section className="showboxd" aria-labelledby="showboxd-title">
      <div>
        <h2 id="showboxd-title">showboxd</h2>
        <p>
          every film and show i watch becomes a ticket, with where i saw it and
          a small note on how it felt.
        </p>
        <TrackedLink
          className="button button-quiet"
          href="https://showboxd.advaith.co"
          id="projects_showboxd"
          kind="outbound"
        >
          look at my year at the movies
        </TrackedLink>
      </div>
      <div className="fan" aria-hidden="true">
        {tickets.map((name) => (
          <Image
            key={name}
            src={`/images/showboxd/${name}.webp`}
            alt=""
            width={490}
            height={726}
            sizes="220px"
          />
        ))}
      </div>
    </section>
  );
}
