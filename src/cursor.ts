const COLORS = ['#DF96A1', '#C4ABC3', '#A3B1CF', '#F3E3C3']

export function sparkleTrail(gap = 45) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let last = 0
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.timeStamp - last < gap) return
    last = e.timeStamp

    const sparkle = document.createElement('span')
    sparkle.className = 'sparkle'
    sparkle.style.left = `${e.clientX + 10}px`
    sparkle.style.top = `${e.clientY + 14}px`
    sparkle.style.background = COLORS[Math.floor(Math.random() * COLORS.length)]
    document.body.append(sparkle)

    const drift = (Math.random() - 0.5) * 24
    const animation = sparkle.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(${drift}px, 14px) scale(0.2) rotate(90deg)`, opacity: 0 },
      ],
      { duration: 700, easing: 'ease-out' },
    )
    animation.onfinish = () => sparkle.remove()
  })
}