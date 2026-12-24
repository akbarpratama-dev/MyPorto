import Arrow from '../Arrow'
import Nav from '../Nav'
import {getProjects} from '../sanityContent'
import {ProjectLink} from '../ProjectTransition'
import HangingCards from './HangingCards'
import '../projects.css'
import './gallery.css'

export const metadata = {title:'Projects · Akbar Pratama', description:'Web projects designed and built by Akbar Pratama.'}

export default async function ProjectsPage() {
  const projects = (await getProjects()).filter(project=>project.slug)
  return <>
    <Nav detail index/>
    <main className="gallery">
      <div className="gallery-intro">
        <span>Selected projects</span>
        <h1>My work</h1>
        <svg viewBox="0 0 310 26" fill="none" aria-hidden="true">
          <path pathLength="1" d="M3 21C52 14 118 17 172 12S262 9 307 4"/>
        </svg>
      </div>
      <HangingCards>
        {projects.map((project,index)=><li key={project.slug}>
          <div className="hanging" data-tilt={index%2 ? 1 : -1}>
            <ProjectLink className="paper-print" slug={project.slug} title={project.name}>
              <div className="print-window">
                <img src={project.cover || '/'+project.slug+'.webp'} alt={project.alt} draggable={false}/>
              </div>
              <div className="caption"><span>{String(index+1).padStart(2,'0')}</span>{project.category}</div>
              <h2>{project.name}</h2>
            </ProjectLink>
          </div>
        </li>)}
      </HangingCards>
      <section className="gallery-contact">
        <h2>Looking for a web developer?</h2>
        <p>I’m open to roles where I can contribute to a team and ship software people use.</p>
        <div>
          <a className="primary" href="mailto:m.akbar.pratama.h@gmail.com">Email me <Arrow/></a>
          <a className="link" href="https://github.com/akbarpratama-dev">GitHub <Arrow/></a>
        </div>
      </section>
    </main>
  </>
}
