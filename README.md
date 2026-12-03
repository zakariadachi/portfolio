# Zakaria Dachi — Developer Portfolio

Portfolio personnel de **Zakaria Dachi** (*Full Stack Developer | Java Backend Developer*).

## Architecture

- `src/data/` : Données centralisées (`profile.js`, `skills.js`, `projects.js`, `experience.js`, `terminalData.js`)
- `src/components/` : Composants réutilisables (`Navbar`, `TerminalWidget`, `ProjectCard`, `MatrixRain`, `Icons`, `SectionHeader`)
- `src/sections/` : Sections de la page (`HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `ExperienceSection`, `ContactSection`, `Footer`)
- `src/hooks/` : Hooks React (`useTheme`, `useReducedMotion`, `useTerminalSounds`)
- `src/services/` : Client ZakOS AI (`aiService.js`) avec fallback hors ligne
- `api/ai.js` : Fonction Serverless Vercel sécurisée pour Gemini (`GEMINI_API_KEY`)

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Variables d'environnement (Vercel)

- `GEMINI_API_KEY` : Clé API Google Gemini utilisée uniquement côté serveur dans `api/ai.js` lorsque la commande `ai <question>` est invoquée dans le terminal. Si cette variable n'est pas configurée, le terminal continue de fonctionner normalement avec la base de connaissances hors ligne.
