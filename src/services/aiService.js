/**
 * ZakOS AI Service (Client)
 * - Calls the secure Vercel Serverless endpoint (/api/ai) only when explicitly invoked.
 * - Never handles or stores API keys in React or localStorage.
 * - Always provides a clean offline fallback if Gemini is unavailable or rate-limited.
 */

const CLIENT_TIMEOUT_MS = 11000

const OFFLINE_KNOWLEDGE = {
  welcome: [
    { text: '[ZakOS AI - Offline Knowledge Core]', color: 'accent' },
    { text: 'Ask about: skills, projects, covoiturage, knowflow, gearhub, ocp, contact', color: 'muted' },
    { text: 'Example: ai what is Zakaria\'s backend stack?', color: 'info' },
  ],
  skills: [
    { text: '[ZakOS AI - Technical Stack]', color: 'accent' },
    { text: 'Primary Focus : Java, Spring Boot, Spring Security, REST APIs', color: 'success' },
    { text: 'Frontend      : Angular, React, JavaScript, Tailwind CSS', color: 'default' },
    { text: 'Databases     : PostgreSQL, MySQL', color: 'default' },
    { text: 'DevOps/Tools  : Docker, Maven, Git, GitHub, Postman, Swagger', color: 'default' },
  ],
  projects: [
    { text: '[ZakOS AI - Featured Projects]', color: 'accent' },
    { text: '1. Covoiturage : Java, Spring Boot, PostgreSQL, Liquibase, Docker', color: 'success' },
    { text: '2. KnowFlow AI : On-Premise RAG platform (Java/Angular, in design/dev)', color: 'info' },
    { text: '3. GearHub     : E-commerce app built with Laravel, PHP, MySQL, Tailwind', color: 'default' },
  ],
  experience: [
    { text: '[ZakOS AI - Experience & Education]', color: 'accent' },
    { text: '* YouCode (UM6P) : 2nd year student, Java / Angular specialty', color: 'success' },
    { text: '* OCP Safi (2025): Industrial Electronics & IoT internship (PLC & GMAO)', color: 'info' },
  ],
  contact: [
    { text: '[ZakOS AI - Contact]', color: 'accent' },
    { text: 'Email    : Dachiziko@gmail.com', color: 'success' },
    { text: 'Location : Safi, Morocco', color: 'default' },
    { text: 'GitHub   : https://github.com/zakariadachi', color: 'info', link: 'https://github.com/zakariadachi' },
    { text: 'LinkedIn : https://www.linkedin.com/in/zakaria-dachi/', color: 'info', link: 'https://www.linkedin.com/in/zakaria-dachi/' },
  ],
  fallback: [
    { text: '[ZakOS AI - Offline Mode]', color: 'accent' },
    { text: 'Zakaria Dachi is a Full Stack & Java Backend Developer based in Safi, Morocco.', color: 'default' },
    { text: 'Core stack: Java, Spring Boot, Spring Security, Angular, PostgreSQL, Docker.', color: 'info' },
    { text: 'Try asking specifically about "skills", "projects", "experience", or "contact".', color: 'muted' },
  ],
}

export function getOfflineAIResponse(rawInput) {
  const q = rawInput.toLowerCase().trim()
  if (!q || q === 'help') return OFFLINE_KNOWLEDGE.welcome
  if (/skill|stack|java|spring|angular|react|docker|php|laravel|sql/.test(q)) {
    return OFFLINE_KNOWLEDGE.skills
  }
  if (/project|covoiturage|knowflow|gearhub|rag|ecommerce|app/.test(q)) {
    return OFFLINE_KNOWLEDGE.projects
  }
  if (/exp|ocp|iot|plc|youcode|school|study|intern|stage|formation/.test(q)) {
    return OFFLINE_KNOWLEDGE.experience
  }
  if (/contact|email|mail|linkedin|github|hire|location|safi/.test(q)) {
    return OFFLINE_KNOWLEDGE.contact
  }
  return OFFLINE_KNOWLEDGE.fallback
}

export async function queryZakOSAI(prompt) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS)

  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ prompt }),
    })

    clearTimeout(timeoutId)

    const contentType = response.headers.get('content-type') || ''
    const payload = contentType.includes('application/json') ? await response.json() : null

    if (!response.ok) {
      return {
        ok: false,
        reason: payload?.message || `AI endpoint unavailable (HTTP ${response.status}).`,
        lines: getOfflineAIResponse(prompt),
      }
    }

    if (!payload?.answer) {
      return {
        ok: false,
        reason: 'Empty AI response received. Switching to offline core.',
        lines: getOfflineAIResponse(prompt),
      }
    }

    const formatted = payload.answer
      .split('\n')
      .map((line) => line.trimEnd())
      .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
      .map((line) => ({
        text: line,
        color: line.startsWith('*') || line.startsWith('-') ? 'info' : 'default',
      }))

    return {
      ok: true,
      lines: formatted,
    }
  } catch (error) {
    clearTimeout(timeoutId)
    const reason =
      error?.name === 'AbortError'
        ? 'AI request timed out. Falling back to offline knowledge base.'
        : 'Live AI endpoint unreachable (offline or local dev without Vercel functions). Using offline mode.'
    return {
      ok: false,
      reason,
      lines: getOfflineAIResponse(prompt),
    }
  }
}
