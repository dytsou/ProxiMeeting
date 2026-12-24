import { useEffect, useRef, useState } from 'react'

type Props = Readonly<{ command: string; label: string; copied: string; failed: string }>

export function CopyCommand({ command, label, copied, failed }: Props) {
  const [message, setMessage] = useState('')
  const timer = useRef<number>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    setMessage('')
    try {
      await navigator.clipboard.writeText(command)
      setMessage(copied)
    } catch {
      setMessage(failed)
    }
    timer.current = window.setTimeout(() => setMessage(''), 2000)
  }

  return (
    <div className="cmd">
      <pre>
        <code>{command}</code>
      </pre>
      <button type="button" onClick={copy}>
        {message || label}
      </button>
      <output className="visually-hidden">{message}</output>
    </div>
  )
}
