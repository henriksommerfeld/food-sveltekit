import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { loadProgress, saveProgress } from './recipe-progress.ts'

const KEY = 'checked-instructions:scones'
const HOUR = 60 * 60 * 1000
const empty = { checked: new Set(), servings: undefined }

function createStorage() {
  const items = new Map<string, string>()
  return {
    get length() {
      return items.size
    },
    key: (index: number) => [...items.keys()][index] ?? null,
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key)
  }
}

describe('recipe progress', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('localStorage', createStorage())
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('saves checked instructions and servings per recipe', () => {
    saveProgress('scones', { checked: new Set(['0-1']), servings: 6 })
    expect(loadProgress('scones')).toEqual({ checked: new Set(['0-1']), servings: 6 })
    expect(loadProgress('pestopasta')).toEqual(empty)
  })

  it('saves servings without checked instructions', () => {
    saveProgress('scones', { checked: new Set(), servings: 6 })
    expect(loadProgress('scones').servings).toBe(6)
  })

  it('expires after 24 hours', () => {
    saveProgress('scones', { checked: new Set(['0-1']), servings: 6 })
    vi.advanceTimersByTime(24 * HOUR)
    expect(loadProgress('scones').servings).toBe(6)
    vi.advanceTimersByTime(1)
    expect(loadProgress('scones')).toEqual(empty)
    expect(localStorage.getItem(KEY)).toBeNull()
  })

  it('reads entries saved without servings', () => {
    localStorage.setItem(KEY, JSON.stringify({ savedAt: Date.now(), checked: ['0-0'] }))
    expect(loadProgress('scones')).toEqual({ checked: new Set(['0-0']), servings: undefined })
  })

  it.each([0, -1, '4', null])('ignores invalid servings %j', servings => {
    localStorage.setItem(KEY, JSON.stringify({ savedAt: Date.now(), checked: ['0-0'], servings }))
    expect(loadProgress('scones')).toEqual({ checked: new Set(['0-0']), servings: undefined })
  })

  it('removes the entry when there is nothing to save', () => {
    saveProgress('scones', { checked: new Set(['0-1']), servings: 6 })
    saveProgress('scones', { checked: new Set() })
    expect(localStorage.getItem(KEY)).toBeNull()
  })
})
