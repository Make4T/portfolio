import { Cpu, Database, Server } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

// ABOUT-OSIO: muuta esittelytekstit ja kolme erikoistumiskorttia tässä tiedostossa.
const specialties = [
  { icon: Database, title: "Data & Databases", text: "Relational data modelling, SQL analytics with PostgreSQL and SQLite, and Python tooling for validation and reporting." },
  { icon: Server, title: "Backend & Web Services", text: "REST APIs with ASP.NET Core and Entity Framework Core, React and TypeScript front ends, automated tests and CI pipelines." },
  { icon: Cpu, title: "Real-Time & Game Systems", text: "C++ and C# in Unreal Engine and Unity: multiplayer replication, gameplay systems, UI and embedded hardware projects." },
];

export function About() {
  return (
    <section className="section container" id="about">
      <SectionHeading eyebrow="01 / About" title="Reliable software, from data to real time." />
      <div className="about-layout">
        <div className="about-copy">
          <p>I'm an ICT Engineer (Kajaani University of Applied Sciences, 2026) and a software developer who builds maintainable, well-tested systems.</p>
          <p>Since 2023 I have worked as a lead programmer and developer in two development companies, where I built multiplayer game systems in C++ and coordinated a development team. Alongside that I build data and backend projects: SQL analytics, Python tooling, REST APIs and dashboards. I'm now looking to apply the same engineering discipline to data, databases and AI-driven software.</p>
          <p>Before moving into IT I worked for about ten years as a practical nurse, which taught me to listen carefully, understand people's real needs and work precisely under responsibility.</p>
        </div>
        <div className="specialty-grid">
          {specialties.map(({ icon: Icon, title, text }) => (
            <article className="small-card" key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}
