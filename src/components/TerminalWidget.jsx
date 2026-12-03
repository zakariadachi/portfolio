import { useState, useRef, useEffect, useCallback } from 'react'
import {
  TERMINAL_BANNER,
  TERMINAL_COMMANDS_LIST,
  QUICK_COMMANDS,
  VIRTUAL_FS,
  getLocalCommandLines,
} from '../data/terminalData'
import { PROFILE } from '../data/profile'
import { queryZakOSAI } from '../services/aiService'
import { useTerminalSounds } from '../hooks/useTerminalSounds'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { MatrixRain } from './MatrixRain'
import {
  VolumeOnIcon,
  VolumeOffIcon,
  ExpandIcon,
  CloseIcon,
} from './Icons'

const LINE_COLORS = {
  accent: 'text-sky-400 font-medium',
  success: 'text-emerald-400',
  info: 'text-cyan-300',
  warn: 'text-amber-400',
  error: 'text-rose-400',
  muted: 'text-slate-400',
  default: 'text-slate-200',
}

function TerminalLine({ line }) {
  const colorClass = LINE_COLORS[line.color] || LINE_COLORS.default

  if (line.link) {
    const prefix = line.text.split('https://')[0]
    return (
      <p className={`text-xs leading-relaxed break-words ${colorClass}`}>
        <span>{prefix}</span>
        <a
          href={line.link}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-sky-400/50 hover:text-white transition-colors"
        >
          {line.link}
        </a>
      </p>
    )
  }

  return (
    <p className={`text-xs leading-relaxed whitespace-pre-wrap break-words ${colorClass}`}>
      {line.text || '\u00A0'}
    </p>
  )
}

export function TerminalWidget() {
  const [history, setHistory] = useState([
    { type: 'output', lines: TERMINAL_BANNER },
  ])
  const [input, setInput] = useState('')
  const [currentPath, setCurrentPath] = useState([])
  const [cmdHistory, setCmdHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('term-cmd-history-v2')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [isAiLoading, setIsAiLoading] = useState(false)
  const [matrixActive, setMatrixActive] = useState(false)
  const [crtEnabled, setCrtEnabled] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const outputScrollRef = useRef(null)
  const inputRef = useRef(null)
  const mountTime = useRef(0)

  const { soundEnabled, toggleSound, playSound } = useTerminalSounds()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    mountTime.current = Date.now()
  }, [])

  useEffect(() => {
    const container = outputScrollRef.current
    if (container) {
      container.scrollTop = container.scrollHeight
    }
  }, [history, isAiLoading])

  useEffect(() => {
    if (!expanded) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expanded])

  const getCurrentDir = useCallback(
    (pathArr = currentPath) => {
      let node = VIRTUAL_FS
      for (const seg of pathArr) {
        if (node.children?.[seg]?.type === 'dir') {
          node = node.children[seg]
        }
      }
      return node
    },
    [currentPath]
  )

  const runCommand = useCallback(
    async (rawInput) => {
      const trimmed = rawInput.trim()
      if (!trimmed || isAiLoading) return

      const lower = trimmed.toLowerCase()
      const parts = trimmed.split(/\s+/)
      const cmd = parts[0].toLowerCase()
      const args = parts.slice(1)

      setCmdHistory((prev) => {
        const next = [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 30)
        try {
          localStorage.setItem('term-cmd-history-v2', JSON.stringify(next))
        } catch {
          // Ignore storage errors
        }
        return next
      })
      setHistoryIdx(-1)

      const pathStr = currentPath.length > 0 ? `~/${currentPath.join('/')}` : '~'
      const promptEntry = { type: 'prompt', text: trimmed, path: pathStr }

      if (cmd === 'clear') {
        setHistory([])
        return
      }

      if (cmd === 'matrix') {
        if (reducedMotion) {
          setHistory((prev) => [
            ...prev,
            promptEntry,
            {
              type: 'output',
              lines: [
                { text: 'Matrix rain skipped (prefers-reduced-motion is enabled).', color: 'muted' },
              ],
            },
          ])
          return
        }
        setMatrixActive(true)
        setHistory((prev) => [...prev, promptEntry])
        return
      }

      if (cmd === 'crt') {
        const nextState = !crtEnabled
        setCrtEnabled(nextState)
        setHistory((prev) => [
          ...prev,
          promptEntry,
          {
            type: 'output',
            lines: [
              { text: `CRT scanlines ${nextState ? 'enabled' : 'disabled'}.`, color: 'success' },
            ],
          },
        ])
        return
      }

      if (cmd === 'sound') {
        const nextSound = !soundEnabled
        toggleSound()
        setHistory((prev) => [
          ...prev,
          promptEntry,
          {
            type: 'output',
            lines: [
              { text: `Terminal audio ${nextSound ? 'enabled' : 'muted'}.`, color: 'success' },
            ],
          },
        ])
        return
      }

      if (cmd === 'resume') {
        window.open(PROFILE.cvUrl, '_blank', 'noopener,noreferrer')
        setHistory((prev) => [
          ...prev,
          promptEntry,
          {
            type: 'output',
            lines: [
              { text: 'Opening CV in a new tab...', color: 'success' },
              { text: `Direct link: ${PROFILE.cvUrl}`, color: 'info', link: PROFILE.cvUrl },
            ],
          },
        ])
        return
      }

      if (cmd === 'neofetch') {
        const secs = Math.floor((Date.now() - mountTime.current) / 1000)
        setHistory((prev) => [
          ...prev,
          promptEntry,
          {
            type: 'output',
            lines: [
              { text: 'zakaria@dev', color: 'accent' },
              { text: '-----------', color: 'muted' },
              { text: `Role     : ${PROFILE.role}`, color: 'default' },
              { text: 'Core     : Java · Spring Boot · Spring Security · Angular', color: 'success' },
              { text: 'Data/Ops : PostgreSQL · MySQL · Liquibase · Docker · Maven', color: 'info' },
              { text: `Location : ${PROFILE.location}`, color: 'default' },
              { text: `Session  : ${secs}s uptime`, color: 'muted' },
            ],
          },
        ])
        return
      }

      if (cmd === 'ls') {
        const dir = getCurrentDir()
        const entries = Object.entries(dir.children || {}).map(([name, node]) => ({
          text: node.type === 'dir' ? `  [dir]  ${name}/` : `  [file] ${name}`,
          color: node.type === 'dir' ? 'accent' : 'default',
        }))
        setHistory((prev) => [...prev, promptEntry, { type: 'output', lines: entries }])
        return
      }

      if (cmd === 'cd') {
        const dest = args[0]
        if (!dest || dest === '~' || dest === '/') {
          setCurrentPath([])
          setHistory((prev) => [...prev, promptEntry])
          return
        }
        if (dest === '..') {
          setCurrentPath((prev) => prev.slice(0, -1))
          setHistory((prev) => [...prev, promptEntry])
          return
        }
        const dir = getCurrentDir()
        if (dir.children?.[dest]?.type === 'dir') {
          setCurrentPath((prev) => [...prev, dest])
          setHistory((prev) => [...prev, promptEntry])
        } else {
          playSound('error')
          setHistory((prev) => [
            ...prev,
            promptEntry,
            {
              type: 'output',
              lines: [{ text: `cd: directory not found: ${dest}`, color: 'error' }],
            },
          ])
        }
        return
      }

      if (cmd === 'cat') {
        const filename = args[0]
        if (!filename) {
          setHistory((prev) => [
            ...prev,
            promptEntry,
            { type: 'output', lines: [{ text: 'Usage: cat <filename>', color: 'warn' }] },
          ])
          return
        }
        const dir = getCurrentDir()
        const target = dir.children?.[filename]
        if (target?.type === 'file') {
          setHistory((prev) => [
            ...prev,
            promptEntry,
            { type: 'output', lines: getLocalCommandLines(target.key) },
          ])
        } else {
          playSound('error')
          setHistory((prev) => [
            ...prev,
            promptEntry,
            {
              type: 'output',
              lines: [{ text: `cat: file not found: ${filename}`, color: 'error' }],
            },
          ])
        }
        return
      }

      // Explicit ZakOS AI invocation ONLY
      if (cmd === 'ai') {
        const question = args.join(' ').trim()
        if (!question) {
          setHistory((prev) => [
            ...prev,
            promptEntry,
            {
              type: 'output',
              lines: [
                { text: 'Usage: ai <your question>', color: 'warn' },
                { text: 'Example: ai what technologies does Zakaria use?', color: 'muted' },
              ],
            },
          ])
          return
        }

        setHistory((prev) => [
          ...prev,
          promptEntry,
          {
            type: 'output',
            lines: [{ text: '[ZakOS AI] Querying assistant...', color: 'muted' }],
          },
        ])
        setIsAiLoading(true)

        const result = await queryZakOSAI(question)
        setIsAiLoading(false)

        setHistory((prev) => {
          const withoutLoading = prev.slice(0, -1)
          const outputLines = result.ok
            ? [{ text: '[ZakOS AI · Gemini]', color: 'accent' }, ...result.lines]
            : [
                { text: `[Notice] ${result.reason}`, color: 'warn' },
                ...result.lines,
              ]
          return [...withoutLoading, { type: 'output', lines: outputLines }]
        })
        return
      }

      // Local commands
      if (['help', 'about', 'skills', 'projects', 'experience', 'contact'].includes(lower)) {
        setHistory((prev) => [
          ...prev,
          promptEntry,
          { type: 'output', lines: getLocalCommandLines(lower) },
        ])
        return
      }

      // Unknown command: never send arbitrary typos to Gemini
      playSound('error')
      setHistory((prev) => [
        ...prev,
        promptEntry,
        {
          type: 'output',
          lines: [
            {
              text: `command not found: ${cmd}. Type 'help' or 'ai ${trimmed}'.`,
              color: 'error',
            },
          ],
        },
      ])
    },
    [
      isAiLoading,
      currentPath,
      reducedMotion,
      crtEnabled,
      soundEnabled,
      toggleSound,
      getCurrentDir,
      playSound,
    ]
  )

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        runCommand(input)
        setInput('')
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        if (cmdHistory.length === 0) return
        const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1)
        setHistoryIdx(nextIdx)
        setInput(cmdHistory[nextIdx] || '')
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        const nextIdx = Math.max(historyIdx - 1, -1)
        setHistoryIdx(nextIdx)
        setInput(nextIdx === -1 ? '' : cmdHistory[nextIdx] || '')
      } else if (e.key === 'Tab') {
        e.preventDefault()
        const term = input.trim().toLowerCase()
        if (!term) return
        const matches = TERMINAL_COMMANDS_LIST.filter((c) => c.startsWith(term))
        if (matches.length === 1) {
          setInput(matches[0])
        } else if (matches.length > 1) {
          setHistory((prev) => [
            ...prev,
            {
              type: 'output',
              lines: [{ text: `Suggestions: ${matches.join('  ')}`, color: 'muted' }],
            },
          ])
        }
      }
    },
    [input, runCommand, cmdHistory, historyIdx]
  )

  const shellContent = (
    <div
      className={`relative flex flex-col rounded-2xl border border-slate-700/80 bg-[#0b1120] text-slate-200 shadow-2xl overflow-hidden ${
        crtEnabled && !reducedMotion ? 'terminal-crt' : ''
      } ${expanded ? 'w-full max-w-4xl h-[80vh]' : 'w-full h-[380px] sm:h-[410px]'}`}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Window Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/95 border-b border-slate-800 select-none">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" aria-hidden="true" />
          <span className="ml-2 font-mono text-[11px] text-slate-400 truncate">
            zakaria@dev:{currentPath.length > 0 ? `~/${currentPath.join('/')}` : '~'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleSound()
            }}
            aria-label={soundEnabled ? 'Mute terminal sounds' : 'Enable terminal sounds'}
            title={soundEnabled ? 'Mute sounds' : 'Enable sounds (off by default)'}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {soundEnabled ? <VolumeOnIcon className="w-3.5 h-3.5" /> : <VolumeOffIcon className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setExpanded((prev) => !prev)
            }}
            aria-label={expanded ? 'Minimize terminal' : 'Expand terminal'}
            title={expanded ? 'Minimize (Esc)' : 'Expand terminal'}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {expanded ? <CloseIcon className="w-3.5 h-3.5" /> : <ExpandIcon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Output Area */}
      <div
        ref={outputScrollRef}
        className="relative flex-1 overflow-y-auto terminal-scroll p-4 space-y-2 font-mono"
      >
        {matrixActive && !reducedMotion && (
          <MatrixRain onClose={() => setMatrixActive(false)} />
        )}

        {history.map((entry, idx) => (
          <div key={idx} className="space-y-0.5">
            {entry.type === 'prompt' ? (
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-emerald-400 shrink-0">guest</span>
                <span className="text-slate-500">@</span>
                <span className="text-sky-400 shrink-0">{entry.path || '~'}</span>
                <span className="text-slate-500">$</span>
                <span className="text-white break-all">{entry.text}</span>
              </div>
            ) : (
              entry.lines.map((line, lineIdx) => (
                <TerminalLine key={lineIdx} line={line} />
              ))
            )}
          </div>
        ))}
      </div>

      {/* Quick Commands + Prompt Input */}
      <div className="border-t border-slate-800 bg-slate-900/70 px-3.5 py-2.5 space-y-2">
        <div
          className="flex flex-wrap items-center gap-1.5 select-none"
          role="group"
          aria-label="Quick terminal commands"
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                if (cmd === 'ai') {
                  setInput('ai ')
                  inputRef.current?.focus()
                } else {
                  runCommand(cmd)
                }
              }}
              className="px-2 py-0.5 rounded bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] font-mono text-slate-300 hover:text-sky-300 transition-colors cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#090e1a] px-3 py-2 focus-within:border-sky-500/60 focus-within:ring-1 focus-within:ring-sky-500/25 transition-all font-mono">
          <div className="flex items-center gap-1 text-xs sm:text-sm shrink-0 select-none">
            <span className="text-emerald-400 font-medium">guest</span>
            <span className="text-slate-600">:</span>
            <span className="text-sky-400">
              {currentPath.length > 0 ? `~/${currentPath.join('/')}` : '~'}
            </span>
            <span className="text-slate-400">$</span>
          </div>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              playSound('click')
            }}
            onKeyDown={handleKeyDown}
            disabled={isAiLoading}
            placeholder={isAiLoading ? 'Waiting for response...' : "Type 'help' or 'ai <question>'"}
            aria-label="Interactive portfolio terminal command input"
            spellCheck={false}
            autoComplete="off"
            className="w-full min-w-0 bg-transparent text-base sm:text-sm text-slate-100 placeholder:text-slate-400/75 outline-none"
          />

          <button
            type="button"
            disabled={isAiLoading || !input.trim()}
            onClick={(e) => {
              e.stopPropagation()
              runCommand(input)
              setInput('')
              inputRef.current?.focus()
            }}
            aria-label="Execute command"
            className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-sky-500/20 border border-slate-700 hover:border-sky-500/40 text-[11px] font-mono text-slate-300 hover:text-sky-300 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            Enter ↵
          </button>
        </div>
      </div>
    </div>
  )

  if (expanded) {
    return (
      <>
        <div className="w-full h-[380px] sm:h-[410px] rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/50 flex items-center justify-center p-6 text-center">
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="px-4 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            Terminal expanded — Click to restore
          </button>
        </div>
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded portfolio terminal"
          onClick={() => setExpanded(false)}
        >
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {shellContent}
          </div>
        </div>
      </>
    )
  }

  return shellContent
}
