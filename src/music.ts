export function setupMusic(audio: HTMLAudioElement, toggle: HTMLButtonElement) {
  audio.volume = 0.35

  const play = () => audio.play().catch((err) => console.warn('Music could not start:', err))
  const label = () => {
    toggle.textContent = audio.paused ? '[ MUSIC: OFF ]' : '[ MUSIC: ON ]'
  }

  audio.addEventListener('play', label)
  audio.addEventListener('pause', label)
  toggle.addEventListener('click', () => {
    if (audio.paused) void play()
    else audio.pause()
  })

  // call this from a click: browsers block sound before the user interacts
  return function start() {
    label()
    toggle.hidden = false
    void play()
  }
}