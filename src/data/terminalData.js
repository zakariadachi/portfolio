import { PROFILE } from './profile'
import { PROJECTS } from './projects'
import { SKILL_CATEGORIES } from './skills'
import { TIMELINE_ITEMS } from './experience'

export const TERMINAL_COMMANDS_LIST = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
  'resume',
  'neofetch',
  'ls',
  'cd',
  'cat',
  'ai',
  'matrix',
  'crt',
  'sound',
  'clear',
]

export const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'experience', 'contact', 'ai']

export const TERMINAL_BANNER = [
  { text: 'ZakOS Terminal v3.0 — Zakaria Dachi', color: 'accent' },
  { text: 'Full Stack Developer | Java Backend Developer · Safi, Morocco', color: 'muted' },
  { text: "Type 'help' for local commands, or 'ai <question>' for ZakOS AI.", color: 'info' },
]

export const VIRTUAL_FS = {
  children: {
    'about.txt': { type: 'file', key: 'about' },
    'skills.json': { type: 'file', key: 'skills' },
    'experience.txt': { type: 'file', key: 'experience' },
    'contact.txt': { type: 'file', key: 'contact' },
    projects: {
      type: 'dir',
      children: {
        'covoiturage.txt': { type: 'file', key: 'project_covoiturage' },
        'knowflow_ai.txt': { type: 'file', key: 'project_knowflow' },
        'gearhub.txt': { type: 'file', key: 'project_gearhub' },
      },
    },
  },
}

export function getLocalCommandLines(command) {
  switch (command) {
    case 'help':
      return [
        { text: 'Local commands (zero network required):', color: 'accent' },
        { text: '  about       -> Profile, background & focus', color: 'default' },
        { text: '  skills      -> Categorized tech stack (Java/Spring/Angular)', color: 'default' },
        { text: '  projects    -> Covoiturage, KnowFlow AI, GearHub', color: 'default' },
        { text: '  experience  -> YouCode & OCP Safi internship', color: 'default' },
        { text: '  contact     -> Email, GitHub, LinkedIn', color: 'default' },
        { text: '  resume      -> Open CV link', color: 'default' },
        { text: '  ls / cd / cat -> Explore virtual filesystem', color: 'default' },
        { text: '  neofetch    -> System & stack summary', color: 'default' },
        { text: '  matrix / crt / sound -> Visual & audio toggles', color: 'muted' },
        { text: '  ai <query>  -> Ask ZakOS AI (Gemini + offline fallback)', color: 'info' },
        { text: '  clear       -> Clear terminal screen', color: 'muted' },
      ]

    case 'about':
      return [
        { text: `$ whoami -> ${PROFILE.name}`, color: 'accent' },
        { text: `Role      : ${PROFILE.role}`, color: 'default' },
        { text: `Location  : ${PROFILE.location}`, color: 'default' },
        { text: `Education : ${PROFILE.educationBadge}`, color: 'default' },
        { text: '', color: 'default' },
        { text: PROFILE.heroPitch, color: 'muted' },
      ]

    case 'skills':
      return [
        { text: '$ cat skills.json', color: 'accent' },
        ...SKILL_CATEGORIES.map((cat) => ({
          text: `  [${cat.title.toUpperCase()}] ${cat.items.map((i) => i.name).join(' · ')}`,
          color: cat.featured ? 'success' : 'default',
        })),
      ]

    case 'projects':
      return [
        { text: '$ ls -1 ~/projects/', color: 'accent' },
        ...PROJECTS.flatMap((p, idx) => [
          { text: `  ${idx + 1}. ${p.name} [${p.status}]`, color: 'success' },
          { text: `     Stack: ${p.tech.join(', ')}`, color: 'info' },
          { text: `     ${p.description}`, color: 'muted' },
        ]),
      ]

    case 'experience':
      return [
        { text: '$ cat experience.txt', color: 'accent' },
        ...TIMELINE_ITEMS.flatMap((item) => [
          { text: `  • ${item.title} (${item.period})`, color: 'success' },
          { text: `    ${item.organization} — ${item.location}`, color: 'info' },
        ]),
      ]

    case 'contact':
      return [
        { text: '$ cat contact.txt', color: 'accent' },
        { text: `  Email    : ${PROFILE.email}`, color: 'success' },
        { text: `  Location : ${PROFILE.location}`, color: 'default' },
        { text: `  GitHub   : ${PROFILE.github}`, color: 'info', link: PROFILE.github },
        { text: `  LinkedIn : ${PROFILE.linkedin}`, color: 'info', link: PROFILE.linkedin },
      ]

    case 'project_covoiturage':
    case 'project_knowflow':
    case 'project_gearhub': {
      const idMap = {
        project_covoiturage: 'covoiturage',
        project_knowflow: 'knowflow-ai',
        project_gearhub: 'gearhub',
      }
      const proj = PROJECTS.find((p) => p.id === idMap[command])
      if (!proj) return []
      return [
        { text: `=== ${proj.name} (${proj.status}) ===`, color: 'accent' },
        { text: `Stack   : ${proj.tech.join(', ')}`, color: 'info' },
        { text: `Summary : ${proj.description}`, color: 'default' },
        ...proj.features.map((f) => ({ text: `  * ${f}`, color: 'muted' })),
      ]
    }

    default:
      return []
  }
}
