// TYÖKOKEMUS
// Jokainen lohko muodostaa yhden kohdan Experience-aikajanalle.
// Älä keksi päivämääriä tai saavutuksia: lisää vain varmennettavat tiedot (lähde: CV 2026).
export interface ExperienceItem {
  company: string;
  period: string; // Esim. "May 2023 – 2026".
  location?: string;
  roles: string[];
  responsibilities: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Varattu Valo Games Oy",
    period: "May 2023 – 2026",
    location: "Kajaani, Finland",
    roles: ["Co-Founder", "Software Team Lead", "Lead Programmer"],
    responsibilities: ["Gameplay programming", "Multiplayer architecture", "Unreal Engine development", "Technical design", "Team coordination", "Mentoring programmers and interns", "Gameplay and UI systems"],
  },
  {
    company: "Crimson Eyes Oy",
    period: "Jan 2024 – 2026",
    location: "Lahti, Finland",
    roles: ["Co-Founder", "Programmer"],
    responsibilities: ["Game development", "Prototype development", "Multiplayer and networking solutions", "Client-facing IT work"],
  },
  {
    company: "Kajaani University of Applied Sciences",
    period: "Jun 2022 – Aug 2022",
    location: "Kajaani, Finland",
    roles: ["Game Development Intern"],
    responsibilities: ["Game development", "Practical software development"],
  },
  {
    company: "Healthcare (Mehiläinen, City of Helsinki, City of Lahti)",
    period: "2012 – 2024",
    roles: ["Practical Nurse"],
    responsibilities: ["Reliability under responsibility", "Clear communication", "Safety awareness", "Calm decision-making"],
  },
];
