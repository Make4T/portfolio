// OSAAMISEN KATEGORIAT
// Muokkaa taitojen otsikoita ja listoja tästä. Prosenttipalkkeja ei käytetä.
// Lisää vain taitoja, joille löytyy näyttö projekteista, työstä tai opinnoista.
export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  { title: "Languages", skills: ["C++", "C#", "Python", "TypeScript", "SQL", "C (embedded)", "Blueprints"] },
  { title: "Data, Databases & ML", skills: ["PostgreSQL", "SQLite", "Relational modeling", "JSONB", "Entity Framework Core", "pandas", "scikit-learn", "Model evaluation", "Telemetry analytics", "JSON / CSV pipelines"] },
  { title: "Web & Backend", skills: ["ASP.NET Core", "REST APIs", "React", "Vite", "xUnit", "pytest"] },
  { title: "Game Engines", skills: ["Unreal Engine 5", "Gameplay Ability System", "UMG", "Animation Blueprints", "Enhanced Input", "Unity 6"] },
  { title: "Multiplayer", skills: ["Replication", "RPC", "Authority", "Client / Server", "PlayerState", "GameState", "Mirror", "Steam", "EOS"] },
  { title: "Graphics & Embedded", skills: ["OpenGL", "GLM", "GLFW", "Assimp", "Bullet3", "Arduino", "AVR / ATmega328P"] },
  { title: "DevOps & Tools", skills: ["Git", "GitHub Actions", "Docker Compose", "Ruff", "Visual Studio", "VS Code", "CMake", "Trello", "HacknPlan"] },
];
