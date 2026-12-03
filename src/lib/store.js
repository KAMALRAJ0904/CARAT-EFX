import { useSyncExternalStore } from 'react'
import { seed } from '../data/seed'
const KEY = 'carat-efx-v1'
let state
try { state = JSON.parse(localStorage.getItem(KEY)) } catch { state = null }
if (!state || !state.settings) state = structuredClone(seed)
const subs = new Set()
export const getState = () => state
export function setState(fn) {
  state = fn(state)
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { alert('Browser storage is full. Use smaller images or paste image URLs.') }
  subs.forEach((s) => s())
}
export const useSite = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, getState)
export const uid = () => Math.random().toString(36).slice(2, 9)
export const resetAll = () => setState(() => structuredClone(seed))
export const updateSetting = (k, v) => setState((st) => ({ ...st, settings: { ...st.settings, [k]: v } }))
export function readImage(file, max = 1400, type = 'image/jpeg') {
  return new Promise((res) => {
    const r = new FileReader()
    r.onload = () => {
      const img = new Image()
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        res(c.toDataURL(type, 0.82))
      }
      img.src = r.result
    }
    r.readAsDataURL(file)
  })
}
export function embedUrl(u = '') {
  const y = u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/)
  if (y) return { iframe: `https://www.youtube.com/embed/${y[1]}` }
  const v = u.match(/vimeo\.com\/(\d+)/)
  if (v) return { iframe: `https://player.vimeo.com/video/${v[1]}` }
  return { video: u }
}
