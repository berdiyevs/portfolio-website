import { useEffect, useState } from 'react'
import { useI18n } from '../../../shared/lib/i18n'
import './Terminal.css'

type Line = { prompt: string; output: string[] }

const TYPE_SPEED = 32
const HOLD_MS = 1800
const ERASE_SPEED = 14

export function Terminal() {
  const { t } = useI18n()

  const lines: Line[] = [
    { prompt: 'whoami', output: [t.terminal.whoamiOutput] },
    {
      prompt: 'cat skills.json',
      output: ['React.js, TypeScript, Tailwind CSS', 'Node.js, Express.js, PostgreSQL'],
    },
    { prompt: 'ls projects/', output: ['task-manager-bot   rulda   portfolio'] },
    { prompt: 'echo $STATUS', output: [t.terminal.statusOutput] },
  ]

  const [lineIndex, setLineIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState<'typing' | 'holding' | 'erasing'>('typing')

  useEffect(() => {
    setLineIndex(0)
    setTyped('')
    setPhase('typing')
  }, [t])

  const current = lines[lineIndex].prompt

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>

    if (phase === 'typing') {
      if (typed.length < current.length) {
        timeout = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), TYPE_SPEED)
      } else {
        timeout = setTimeout(() => setPhase('holding'), HOLD_MS)
      }
    } else if (phase === 'holding') {
      timeout = setTimeout(() => setPhase('erasing'), HOLD_MS)
    } else {
      if (typed.length > 0) {
        timeout = setTimeout(() => setTyped(typed.slice(0, -1)), ERASE_SPEED)
      } else {
        setLineIndex((i) => (i + 1) % lines.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [typed, phase, current, lines.length])

  const visible = lines.slice(0, lineIndex)

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="dot dot-red" />
        <span className="dot dot-amber" />
        <span className="dot dot-green" />
        <span className="terminal-title">sarvarbek@portfolio</span>
      </div>
      <div className="terminal-body">
        {visible.map((line, i) => (
          <div className="terminal-block" key={i}>
            <p className="terminal-prompt">
              <span className="terminal-caret">$</span> {line.prompt}
            </p>
            {line.output.map((o, j) => (
              <p className="terminal-output" key={j}>
                {o}
              </p>
            ))}
          </div>
        ))}
        <p className="terminal-prompt">
          <span className="terminal-caret">$</span> {typed}
          <span className="cursor" aria-hidden="true" />
        </p>
      </div>
    </div>
  )
}
