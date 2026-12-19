const SELECTOR_INTERACTIU = [
  'a[href]',
  'button:not([disabled])',
  '[role="button"]:not([aria-disabled="true"])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function esVisibleIActiu(el) {
  if (!(el instanceof HTMLElement)) return false
  if (el.closest('[aria-hidden="true"]')) return false
  const rect = el.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return false
  const estil = window.getComputedStyle(el)
  return estil.visibility !== 'hidden' && estil.display !== 'none'
}

export function moureFocusAmbFletxa(event, contenidor = document) {
  const tecles = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
  if (!tecles.includes(event.key)) return false

  const actiu = document.activeElement
  if (
    actiu &&
    (actiu.tagName === 'INPUT' ||
      actiu.tagName === 'TEXTAREA' ||
      actiu.tagName === 'SELECT' ||
      actiu.isContentEditable)
  ) {
    return false
  }

  const candidats = Array.from(contenidor.querySelectorAll(SELECTOR_INTERACTIU)).filter(
    esVisibleIActiu
  )
  if (!candidats.length) return false

  if (!actiu || !candidats.includes(actiu)) {
    candidats[0].focus()
    event.preventDefault()
    return true
  }

  const rActual = actiu.getBoundingClientRect()
  const cxActual = rActual.left + rActual.width / 2
  const cyActual = rActual.top + rActual.height / 2

  let millor = null
  let millorPuntuacio = Infinity

  for (const el of candidats) {
    if (el === actiu) continue
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = cx - cxActual
    const dy = cy - cyActual

    let enDireccio = false
    let primari = 0
    let secundari = 0

    if (event.key === 'ArrowRight') {
      enDireccio = dx > 6
      primari = dx
      secundari = Math.abs(dy)
    } else if (event.key === 'ArrowLeft') {
      enDireccio = dx < -6
      primari = -dx
      secundari = Math.abs(dy)
    } else if (event.key === 'ArrowDown') {
      enDireccio = dy > 6
      primari = dy
      secundari = Math.abs(dx)
    } else if (event.key === 'ArrowUp') {
      enDireccio = dy < -6
      primari = -dy
      secundari = Math.abs(dx)
    }

    if (!enDireccio) continue

    const puntuacio = primari + secundari * 2.2
    if (puntuacio < millorPuntuacio) {
      millorPuntuacio = puntuacio
      millor = el
    }
  }

  if (millor) {
    millor.focus({ preventScroll: false })
    event.preventDefault()
    return true
  }

  return false
}