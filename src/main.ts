import './style.css'
import { sparkleTrail } from './cursor'
import { typewriter } from './intro'
import { setupMusic } from './music'

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!

const intro = $('#intro')
const site = $('#site')
const enter = $<HTMLButtonElement>('#enter')
const startMusic = setupMusic($<HTMLAudioElement>('#bgm'), $<HTMLButtonElement>('#music-toggle'))

sparkleTrail()

enter.addEventListener(
  'click',
  () => {
    startMusic() // keep this directly inside the click
    intro.classList.add('leaving')
    setTimeout(() => {
      intro.hidden = true
      site.hidden = false
    }, 600)
  },
  { once: true },
)

typewriter($('#typed'), 'welcome to my little corner of the web...').then(() => {
  enter.disabled = false // reveals the button
  enter.focus()
})