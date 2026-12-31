import { ArrowUpRight } from "lucide-react";
import Showboxd from "../../components/home/Showboxd";
import SiteFrame from "../../components/home/SiteFrame";
import { projectGroups } from "../../content/projects";

export const metadata = {
  title: "Projects | Advaith U",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <SiteFrame current="/projects">
      <h1>projects</h1>
      <Showboxd />
      {projectGroups
        .filter((group) => group.title === "Things I’ve built")
        .map(({ title, projects }) => (
          <section className="section" key={title}>
            <h2>{title}</h2>
            <ul className="project-grid">
              {projects.map(([name, description, href]) => (
                <li key={name} className="project-card">
                  <h3>
                    {href ? (
                      <a href={href} className="ledger-link">
                        {name}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      name
                    )}
                  </h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </SiteFrame>
  );
}
