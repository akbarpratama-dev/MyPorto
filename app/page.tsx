import {isIndonesian} from './language'
import {getProjects, getMemories} from './sanityContent'
import Receipt from './Receipt'
import {HeroEntrance,SectionTransitions} from './Motion'
import Photo from './Photo'
import Sticker from './Sticker'
import Activity from './Activity'
import {Journey,Capabilities,ScrollRevealText} from './Story'
import './story.css'
import Toolbox from "./Toolbox"
import {Letter, Signature} from "./Contact"
import "./closing.css"
import Projects from './Projects'
import Nav from './Nav'

const roleStrokes = [
  'M4 28L3 6L17 5',
  'M4 16L14 15',
  'M21 6Q19 29 28 28Q37 29 36 5',
  'M42 6L43 28L55 27',
  'M59 6L60 28L72 27',
  'M90 8C83 2 71 8 78 14C82 17 94 18 89 25Q83 31 75 25',
  'M94 6L111 5',
  'M102 6L103 28',
  'M111 28L120 5L127 28',
  'M115 20L124 19',
  'M145 9C130 -6 122 39 146 25',
  'M151 6L152 28',
  'M165 5L152 17L166 28',
  'M182 6L183 28',
  'M182 6C203 2 204 28 183 28',
  'M216 6L203 6L204 28L217 27',
  'M204 16L214 16',
  'M220 6L228 28L236 5',
  'M253 6L241 6L242 28L255 27',
  'M242 16L252 15',
  'M260 6L261 28L273 27',
  'M285 6C274 4 273 28 284 28C296 28 296 5 285 6',
  'M299 28L298 6C317 1 317 20 299 18',
  'M329 5L317 6L318 28L331 27',
  'M318 16L328 16',
  'M336 28L335 6C353 2 355 17 336 17L352 28',
]
const role = "Fullstack Developer"
const contacts = [
  ['Email', 'mailto:m.akbar.pratama.h@gmail.com'],
  ['LinkedIn', 'https://www.linkedin.com/in/muhammad-akbar-pratama-hantoro-455344337/'],
  ['GitHub', 'https://github.com/akbarpratama-dev'],
]

export default async function Home() {
  const id = await isIndonesian()
  const [projects, memories] = await Promise.all([getProjects(), getMemories()])
  const featured = projects.slice(0,5)
  return <>
    <Nav/>
    <main id="home" tabIndex={-1}>
      <SectionTransitions/>
      <section className="hero"><HeroEntrance/>
        <div className="identity">
          <span className="sr-only">{role}</span>
          <svg className="identity-writing" aria-hidden="true" viewBox="0 0 374 42" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.15">
            {roleStrokes.map((stroke, index) => (
              <path key={stroke} pathLength="1" d={stroke}
                style={{animationDelay: (180 + index * 43) + 'ms'}}/>
            ))}
            <path pathLength="1" d="M1 36Q157 30 363 36Q371 37 317 39" stroke="var(--accent)" strokeWidth="2.6"/>
          </svg>
        </div>

        <h1>
          <span className="hero-ink">{id ? <>Saya suka mencari tahu<br/> cara sesuatu bekerja, lalu</> : <>I find out how<br/> things work, then</>}</span>{' '}
          <span className="hero-dots"><em>{id?'mencoba membuat versi saya sendiri.':'build my own.'}</em></span>
        </h1>
        <div className="flight" aria-hidden="true">
          <svg viewBox="0 0 190 100"><path d="M2 93 Q105 90 102 51 C98 17 56 63 99 67 Q136 72 171 12" fill="none" stroke="currentColor" strokeDasharray="5 5" strokeWidth="1.6"/></svg>
          <img src="/bird.png" alt="" width="400" height="186"/>
        </div>
      </section>
      <section className="intro sticker-surface" id="about" tabIndex={-1}>
        <Photo/>
        <div>
          <h2>{id ? "HAI, SALAM KENAL!" : "HEY, NICE TO MEET YOU!"}</h2>
          <ScrollRevealText text={id ? "Saya Akbar, mahasiswa Informatika yang senang mendesain dan membangun aplikasi web. Rasa penasaran sering membawa saya mencoba banyak hal, mulai dari pengembangan web, AI, otomasi, hingga membuat game. Saya juga senang melihat bagaimana developer lain menyelesaikan masalah dengan pendekatan yang berbeda." : "I’m Akbar, an Informatics student who likes designing and building web apps. Curiosity has led me to try a lot of things: web development, AI, automation, even making games. I also like seeing how other developers solve the same problem in a different way."}/>
          <ScrollRevealText text={id ? "Saat ini, saya ingin mendapatkan lebih banyak pengalaman bekerja bersama tim developer, belajar dari cara mereka menulis dan meninjau kode, serta ikut membangun software yang benar-benar digunakan orang." : "Right now I want more experience working with a team of developers. I want to learn from how they write and review code, and help build software people really use."}/>
        </div>
        <Sticker name="coding" label="Coding"/>
      </section>
      <Projects projects={featured}/>
      <Journey memories={memories}/>
      <Capabilities/>
      <Toolbox/>
      <Activity/>
    </main>
    <footer className="bottom" id="contact" tabIndex={-1}>
      <Letter/>
      <div className="contact-row">
        <div className="contact-details">
          <h2>{id ? "Mari berkenalan" : "Let’s meet"}</h2>
          <div className="footer-links">
            {[
              contacts[1], contacts[2],
              ['Instagram', 'https://www.instagram.com/_akbarprtama/'],
              ['m.akbar.pratama.h@gmail.com', contacts[0][1]],
              ['+62 821-3619-0863', 'tel:+6282136190863'],
            ].map(([label, href]) =>
              <a key={href} className="link" href={href}>{label}</a>)}
          </div>
          <Signature/>
        </div>
        <Receipt projects={featured.map(({name,category})=>({name,category}))}>
          {contacts.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </Receipt>
      </div>
    </footer>
  </>
}
