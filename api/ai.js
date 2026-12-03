/**
 * Vercel Serverless Function: /api/ai
 * Secure proxy for ZakOS AI using server-side GEMINI_API_KEY.
 * Includes basic per-IP sliding-window rate limiting and graceful error handling.
 */

const RATE_LIMIT_WINDOW_MS = 60 * 1000
const RATE_LIMIT_MAX_PER_WINDOW = 8
const MAX_PROMPT_LENGTH = 500
const GEMINI_TIMEOUT_MS = 10000

// In-memory store per warm serverless instance to mitigate burst abuse
const rateLimitBuckets = new Map()

const ZAKARIA_CONTEXT = `
You are "ZakOS AI", the compact terminal assistant on Zakaria Dachi's developer portfolio.
Answer concisely in plain terminal-friendly text (keep lines short, under 72 chars, no markdown ** or # headers).

Verified profile facts (never invent unverified details, companies, metrics, or senior titles):
- Name: Zakaria Dachi
- Location: Safi, Morocco
- Positioning: Full Stack Developer | Java Backend Developer
- Education: 2nd year at YouCode (UM6P), specializing in Java / Angular; background in Industrial Electronics & Automation.
- Experience: Internship at OCP Safi (2025) — industrial electronic maintenance, vibration/temperature IoT sensors integrated with PLCs and GMAO workflows.
- Core Skills:
  * Backend (Primary Focus): Java, Spring Boot, Spring Security, REST APIs, PHP, Laravel
  * Frontend: Angular, React, JavaScript, HTML, CSS, Tailwind CSS
  * Databases: PostgreSQL, MySQL
  * Tools & DevOps: Git, GitHub, Docker, Maven, Postman, Swagger
- Highlighted Projects:
  1. Covoiturage — Carpooling backend application built with Java, Spring Boot, PostgreSQL, Liquibase, and Docker.
  2. KnowFlow AI — Enterprise internal knowledge management & search platform (in design/development), envisaged On-Premise architecture with RAG approach using Java / Angular and AI integration.
  3. GearHub — E-commerce web application built with Laravel, PHP, MySQL, and Tailwind CSS.
- Contact: Email Dachiziko@gmail.com | GitHub https://github.com/zakariadachi | LinkedIn https://www.linkedin.com/in/zakaria-dachi/

Tone: Helpful, concise, honest, developer-friendly. Limit replies to 3-6 short lines.
`.trim()

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  return req.headers['x-real-ip'] || 'unknown'
}

function checkRateLimit(ip) {
  const now = Date.now()

  // Periodically prune expired entries to avoid unbounded memory growth
  if (rateLimitBuckets.size > 500) {
    for (const [key, timestamps] of rateLimitBuckets.entries()) {
      const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
      if (recent.length === 0) rateLimitBuckets.delete(key)
      else rateLimitBuckets.set(key, recent)
    }
  }

  const timestamps = (rateLimitBuckets.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  )

  if (timestamps.length >= RATE_LIMIT_MAX_PER_WINDOW) {
    return false
  }

  timestamps.push(now)
  rateLimitBuckets.set(ip, timestamps)
  return true
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({
      error: 'METHOD_NOT_ALLOWED',
      message: 'Only POST requests are supported.',
    })
  }

  const clientIp = getClientIp(req)
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Too many requests. Please wait a minute before asking ZakOS AI again.',
    })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({
        error: 'INVALID_JSON',
        message: 'Invalid JSON request body.',
      })
    }
  }

  const rawPrompt = typeof body?.prompt === 'string' ? body.prompt.trim() : ''
  if (!rawPrompt || rawPrompt.length < 2) {
    return res.status(400).json({
      error: 'INVALID_PROMPT',
      message: 'Please provide a question (at least 2 characters).',
    })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(503).json({
      error: 'AI_UNAVAILABLE',
      message: 'Live Gemini AI is not configured on this deployment. Using offline mode.',
    })
  }

  const prompt = rawPrompt.slice(0, MAX_PROMPT_LENGTH)
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS)

  try {
    const geminiResponse = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        systemInstruction: { parts: [{ text: ZAKARIA_CONTEXT }] },
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 350,
        },
      }),
    })

    clearTimeout(timeoutId)

    if (geminiResponse.status === 429) {
      return res.status(429).json({
        error: 'QUOTA_EXCEEDED',
        message: 'Gemini API quota temporarily exceeded. Falling back to offline mode.',
      })
    }

    if (!geminiResponse.ok) {
      return res.status(502).json({
        error: 'UPSTREAM_ERROR',
        message: 'Gemini service is temporarily unavailable. Falling back to offline mode.',
      })
    }

    const data = await geminiResponse.json()
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()

    if (!answer) {
      return res.status(502).json({
        error: 'EMPTY_RESPONSE',
        message: 'Received an empty response from Gemini. Falling back to offline mode.',
      })
    }

    return res.status(200).json({ answer, source: 'gemini' })
  } catch (error) {
    clearTimeout(timeoutId)
    const isTimeout = error?.name === 'AbortError'
    return res.status(504).json({
      error: isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR',
      message: isTimeout
        ? 'AI request timed out. Falling back to offline mode.'
        : 'Unable to reach AI service. Falling back to offline mode.',
    })
  }
}
