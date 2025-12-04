import React, { type JSX } from 'react'

type CalloutType = 'note' | 'caution' | 'check' | 'warning' | string

const TYPE_MAP: Record<string, { color: string }> = {
  note: { color: '#8792a2' },
  caution: { color: '#d97917' },
  check: { color: '#000000' },
  warning: { color: '#ed5f74' }
}

export interface CalloutProps {
  children?: React.ReactNode
  type?: CalloutType
  title?: React.ReactNode
}

export function Callout({ children, type = 'note', title }: CalloutProps): JSX.Element {
  const color = TYPE_MAP[type]?.color ?? TYPE_MAP.note.color

  return (
    <div
      className="callout"
      style={{
        backgroundColor: color
      }}
    >
      {title ? <h3>{title}</h3> : null}
      {children}
    </div>
  )
}

export default Callout
