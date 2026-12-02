import { BriefcaseBusiness, Download, GitBranch, Mail } from "lucide-react";
import { site } from "../data/site";

// CONTACT-OSIO: yhteyspainikkeiden osoitteet tulevat src/data/site.ts-tiedostosta.
// Tyhjää arvoa ("") vastaava painike piilotetaan automaattisesti.
// Muuta tämän osion otsikko ja kuvausteksti alempana tässä tiedostossa.
const contacts = [
  { label: "GitHub", value: site.github, icon: GitBranch, external: true },
  { label: "LinkedIn", value: site.linkedin, icon: BriefcaseBusiness, external: true },
  { label: "Email", value: site.email ? `mailto:${site.email}` : "", icon: Mail },
  { label: "Download CV", value: site.cv, icon: Download, download: true },
];

export function Contact() {
  return (
    <section className="contact-section" id="contact"><div className="container contact-inner">
      <p className="eyebrow">08 / Contact</p><h2>Let's build something<br /><span>thoughtful and robust.</span></h2><p>I'm looking for software engineering roles in data, databases, backend and AI-driven software, and I'm also open to C++ and real-time systems work.</p>
      <div className="contact-links">{contacts.filter(({ value }) => value).map(({ label, value, icon: Icon, download, external }) => <a key={label} className="button secondary" href={value} download={download} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}><Icon size={18} aria-hidden="true" />{label}</a>)}</div>
      <p className="contact-note">View my work on GitHub, connect on LinkedIn, email me or download my CV.</p>
    </div></section>
  );
}
