export function typewriter(el: HTMLElement, text: string, speed = 70): Promise<void> {
  el.setAttribute('aria-label', text) // screen readers get the whole line at once

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    let i = 0
    const timer = setInterval(() => {
      el.textContent = text.slice(0, ++i)
      if (i >= text.length) {
        clearInterval(timer)
        resolve()
      }
    }, speed)
  })
}