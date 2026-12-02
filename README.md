# Markus Turunen — Software Engineer Portfolio

**Live site:** https://make4t.github.io/portfolio/

![Portfolio preview](public/images/social-card.png)

Personal portfolio of Markus Turunen, ICT Engineer (B.Eng., Kajaani University of Applied Sciences).
It collects my work across data tooling, databases, full stack services, multiplayer systems,
game development and embedded hardware, with links to the source code of each project.

## Highlighted projects

| Project | Stack | Repository |
| --- | --- | --- |
| SQL Game Telemetry Lab | PostgreSQL, SQL, JSONB, Docker Compose, GitHub Actions | [sql-game-telemetry-lab](https://github.com/Make4T/sql-game-telemetry-lab) |
| Python Telemetry Analyzer | Python, pytest, Ruff, GitHub Actions | [python-telemetry-analyzer](https://github.com/Make4T/python-telemetry-analyzer) |
| Game Session Hub | React, TypeScript, ASP.NET Core, EF Core, SQLite, Docker | [game-session-hub](https://github.com/Make4T/game-session-hub) |
| Thalassophobia | Unreal Engine 5, C++, multiplayer replication | [Steam](https://store.steampowered.com/app/2507690/Thalassophobia/) |

More projects (Unreal Engine, Unity, .NET, TypeScript, Python, embedded C and OpenGL) are listed on the
[live site](https://make4t.github.io/portfolio/#projects) and on my [GitHub profile](https://github.com/Make4T).

## About this site

- React 19 + TypeScript, built with Vite
- Content is kept in typed data files (`src/data/`), separate from the UI components
- Responsive layout, keyboard navigation and reduced-motion support
- Deployed to GitHub Pages by a GitHub Actions workflow on every push to `main`

```bash
npm install
npm run dev     # local development server
npm run build   # type-check and production build
```

## Contact

- LinkedIn: https://www.linkedin.com/in/markus-turunen-83b8b3260/
- CV: [Markus_Turunen_Resume_2026.pdf](public/documents/Markus_Turunen_Resume_2026.pdf)
