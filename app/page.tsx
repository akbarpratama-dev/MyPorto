import {TypeMotion,JobTag} from './Motion'
import Photo from './Photo'
import Activity from './Activity'
import {Journey,Capabilities,ScrollRevealText} from './Story'
import './story.css'
import Toolbox from "./Toolbox"
import {Letter, Signature} from "./Contact"
import "./closing.css"
import Projects from './Projects'
import Nav from './Nav'

const github = 'https://github.com/akbarpratama-dev'

export default function Home() {
  return <>
    <Nav/>
    <main id="home" tabIndex={-1}>
      <section className="hero"><TypeMotion/><JobTag/>
        <div className="identity">Fullstack Developer</div>

        <h1>I build web<br className="small"/> apps<br className="large"/> for real<br/> <span>workflows.</span></h1>
        <div className="hero-bottom">
          <div className="actions flex flex-wrap items-center gap-6">
          <a className="primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
          <a className="link" href={github}>GitHub ↗</a>
          </div>
        </div>
        <div className="flight" aria-hidden="true">
          <svg viewBox="0 0 190 100"><path d="M2 93 Q105 90 102 51 C98 17 56 63 99 67 Q136 72 171 12" fill="none" stroke="currentColor" strokeDasharray="5 5" strokeWidth="1.6"/></svg>
          <img src="/bird.png" alt="" width="400" height="186"/>
        </div>
      </section>
      <section className="intro" id="about" tabIndex={-1}>
        <Photo/>
        <div>
          <h2>Hey, nice to meet you!</h2>
          <ScrollRevealText text="I’m Akbar, an Informatics student and web developer. I enjoy exploring new technologies and learning how other developers approach the same problem."/>
          <ScrollRevealText text="I’m looking for a role where I can contribute to a team, learn from code reviews, and get better at shipping software people use."/>
        </div>
      </section>
      <Projects/>
      <Journey/>
      <Capabilities/>
      <Toolbox/>
      <Activity/>
    </main>
    <footer className="bottom" id="contact" tabIndex={-1}>
      <Letter/>
      <h2>Get in touch</h2>
      <div className="flex gap-6 flex-wrap">
        <a className="link" href="mailto:m.akbar.pratama.h@gmail.com">Email me ↗</a>
        <a className="link" href="https://www.linkedin.com/in/muhammad-akbar-pratama-hantoro-455344337/">LinkedIn ↗</a>
        <a className="link" href={github}>GitHub ↗</a>
      </div>
      <Signature/>
    </footer>
  </>
}
