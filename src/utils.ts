import type { CSSProperties } from 'react'
import type { CategoryMeta } from './data/questions'

export function blurActiveElement() {
  ;(document.activeElement as HTMLElement)?.blur()
}

export function themeStyle(meta: CategoryMeta): CSSProperties {
  const surface = meta.bg ?? meta.color
  return {
    '--accent': meta.color,
    '--accent-text': meta.textColor,
    '--surface': surface,
    background: surface,
  } as CSSProperties
}

export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}
