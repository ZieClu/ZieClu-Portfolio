export function customCursor() {
  // phones and tablets: keep the normal pointer
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const dot = document.createElement('div')
  const ring = document.createElement('div')
  dot.className = 'cursor-dot'
  ring.className = 'cursor-ring'
  document.body.append(ring, dot)

  // only hide the normal pointer once ours exists
  document.documentElement.classList.add('has-custom-cursor')

  const follow = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.15
  let mx = 0
  let my = 0
  let rx = 0
  let ry = 0
  let seen = false

  const place = (el: HTMLElement, x: number, y: number) => {
    el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
  }

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    mx = e.clientX
    my = e.clientY
    place(dot, mx, my)
    if (!seen) {
      seen = true
      rx = mx // start the ring on the dot, not at the corner
      ry = my
      dot.classList.add('visible')
      ring.classList.add('visible')
    }
  })

  // the ring eases toward the dot, which is what makes it trail
  const loop = () => {
    rx += (mx - rx) * follow
    ry += (my - ry) * follow
    place(ring, rx, ry)
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)

  const interactive = 'a, button, [role="button"], input, textarea, select, label'
  document.addEventListener('pointerover', (e) => {
    const on = (e.target as Element).closest(interactive) !== null
    dot.classList.toggle('hover', on)
    ring.classList.toggle('hover', on)
  })
  document.addEventListener('pointerdown', () => dot.classList.add('press'))
  document.addEventListener('pointerup', () => dot.classList.remove('press'))

  // hide both when the mouse leaves the window
  document.documentElement.addEventListener('pointerleave', () => {
    dot.classList.remove('visible')
    ring.classList.remove('visible')
  })
  document.documentElement.addEventListener('pointerenter', () => {
    if (!seen) return
    dot.classList.add('visible')
    ring.classList.add('visible')
  })
}