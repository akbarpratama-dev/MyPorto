import {isIndonesian} from '../language'
import Arrow from '../Arrow'
import Nav from '../Nav'
import Bird from '../Bird'
import {getProjects} from '../sanityContent'
import {cardImage} from '../projectData'
import {ProjectLink} from '../ProjectTransition'
import HangingCards from './HangingCards'
import '../projects.css'
import './gallery.css'

export async function generateMetadata(){
  return await isIndonesian() ? {title:'Proyek · Akbar Pratama', description:'Proyek web yang dirancang dan dibuat oleh Akbar Pratama.'}
    : {title:'Projects · Akbar Pratama', description:'Web projects designed and built by Akbar Pratama.'}
}

export default async function ProjectsPage() {
  const id = await isIndonesian()
  const projects = (await getProjects()).filter(project=>project.slug)
  return <>
    <Nav detail index/>
    <main className="gallery">
      <div className="gallery-intro">
        <span>{id ? "Dibuat dari rasa penasaran" : "Made out of curiosity"}<i aria-hidden="true"/></span>
        <h1>{id ? "Hal-hal yang pernah saya buat." : "Things I’ve made"}</h1>
      </div>
      <HangingCards>
        {projects.map((project,index)=><li key={project.slug}>
          <div className="hanging" data-tilt={index%2 ? 1 : -1}>
            <ProjectLink className="paper-print" slug={project.slug} title={project.name}>
              <div className="print-window">
                <img src={cardImage(project)} alt={project.alt} draggable={false}/>
              </div>
              <div className="caption"><span>{String(index+1).padStart(2,'0')}</span>{project.category}</div>
              <h2>{project.name}</h2>
            </ProjectLink>
          </div>
        </li>)}
      </HangingCards>
      <section className="gallery-contact">
        <h2>{id ? "Mungkin kita bisa membuat sesuatu bersama?" : "Maybe we could make something together?"}</h2>
        <p>{id ? "Saya terbuka untuk kesempatan bekerja bersama tim, belajar dari developer lain, dan membangun sesuatu yang bermanfaat." : "I’d like to work with a team, learn from other developers, and build something useful."}</p>
        <div>
          <a className="primary" href="mailto:m.akbar.pratama.h@gmail.com">{id ? "Kirim email" : "Send an email"} <Arrow/></a>
          <a className="link" href="https://github.com/akbarpratama-dev">GitHub <Arrow/></a>
        </div>
      </section>
      <Bird/>
    </main>
  </>
}
