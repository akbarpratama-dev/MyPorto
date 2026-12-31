import {isIndonesian} from '../../language'
import Arrow from '../../Arrow'
import {notFound} from 'next/navigation'
import {ProjectLink} from '../../ProjectTransition'
import Nav from '../../Nav'
import Bird from '../../Bird'
import {cardImage, reportSteps} from '../../projectData'
import {getProjects} from '../../sanityContent'
import CaseMotion from './CaseMotion'
import './case.css'

/** A blank line in the text starts a new paragraph. */
const Paragraphs = ({text}:{text:string}) => text.split('\n\n').map(part=><p key={part}>{part}</p>)

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params
  const project = (await getProjects()).find(item=>item.slug===slug)
  return project ? {title:project.name+' · Akbar Pratama', description:project.result} : {}
}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}) {
  const id = await isIndonesian()
  const {slug} = await params
  const projects = await getProjects()
  const project = projects.find(item=>item.slug===slug)
  if(!project) notFound()
  // The next four, wrapping around, so the row is always full.
  const at = projects.indexOf(project)
  const more = [...projects.slice(at+1),...projects.slice(0,at)].slice(0,4)
  const steps = project.steps ?? (slug === 'laporwarga' ? reportSteps : [])
  const isEduMatch = slug === 'edumatch'
  const sketch = project.sketch || (isEduMatch ? '/edumatch/sketches.png' : undefined)
  const cover = project.cover || (slug === 'laporwarga' ? '/laporwarga.webp' : undefined)
  return <>
    <Nav detail/>
    <main className="case-study" data-project={slug}>
      <CaseMotion key={slug+id}/>
      <div className="case-intro">
        <span>{project.category}<i aria-hidden="true"/></span>
        <h1>{project.name}</h1>
        <p>{project.result}</p>
      </div>
      <dl>
        <div><dt>{id ? (project.presentedAt?'Dipresentasikan di':'Jenis proyek') : project.presentedAt ? 'Presented at' : 'Project type'}</dt>
          <dd>{project.presentedAt || project.category}</dd></div>
        {project.role && <div><dt>{id?'Peran saya':'My role'}</dt><dd>{project.role}</dd></div>}
        <div><dt>{id ? "Tahun" : "Year"}</dt><dd>{project.year || '—'}</dd></div>
        <div><dt>{id ? "Teknologi" : "Stack"}</dt><dd>{project.stack}</dd></div>
      </dl>
      <div className={project.video ? "case-film"+(project.fullFrame ? " full-frame" : "") : project.fullFrame ? "case-cover full-frame" : "case-cover"}>
        {project.video ? <video muted playsInline loop preload="metadata" poster={cover}
          src={project.video} aria-label={id?'Demo '+project.name:project.name+' walkthrough'}/> : cover && <img src={cover} alt={project.alt}/>}
      </div>
      {project.problem && <section>
        <h2>{id ? "Masalahnya" : "The problem"}</h2>
        <Paragraphs text={project.problem}/>
      </section>}
      {project.research && <section>
        <h2>{project.research.title}</h2>
        <Paragraphs text={project.research.text}/>
      </section>}
      {project.process && <section>
        <h2>{project.process.title}</h2>
        <Paragraphs text={project.process.text}/>
        {sketch && <a className="case-sketch" href={sketch} target="_blank" rel="noopener">
          <img src={sketch} width="954" height="399" alt={id?'Sketsa awal navigasi EduMatch dari proposal GEMASTIK':'Early EduMatch navigation sketches from our GEMASTIK proposal'}/>
        </a>}
      </section>}
      <section>
        <h2>{id ? (project.problem?'Solusinya':'Tentang proyek') : project.problem ? 'The solution' : 'About the project'}</h2>
        <Paragraphs text={project.about || project.result}/>
        {project.live && <a className="primary case-demo" href={project.live}>{id ? "Coba langsung" : "Try it live"} <Arrow/></a>}
        {project.repo && <a className="primary" href={'https://github.com/akbarpratama-dev/'+project.repo}>{id ? "Lihat di GitHub" : "View on GitHub"} <Arrow/></a>}
      </section>
      {project.contribution && <section>
        <h2>{project.role ? (id?'Peran saya dalam tim':'My role on the team') : id ? "Yang saya buat" : "What I built"}</h2>
        <Paragraphs text={project.contribution}/>
      </section>}
      {steps.length > 0 && <h2>{project.stepsHeading || (id?'Cara kerja':'How it works')}</h2>}
      {steps.map((step,index)=>
        <figure key={step.image}>
          <a href={step.image} target="_blank" rel="noopener" aria-label={(id?'Perbesar ':'Enlarge ')+step.title}>
            <img src={step.image} alt={step.alt} loading={isEduMatch?"lazy":undefined}/>
          </a>
          <figcaption>
            <small>{id ? "Langkah" : "Step"} 0{index+1}</small>
            <h3>{step.title}</h3>
            <Paragraphs text={step.text}/>
          </figcaption>
        </figure>
      )}
      {project.closing && <section>
        <h2>{project.closing.title}</h2>
        <Paragraphs text={project.closing.text}/>
      </section>}
      <section className="more-cases">
        <h2>{id ? "Proyek lainnya" : "More projects"}</h2>
        {more.map(item=>{
          const preview = <><span className="case-window"><img src={cardImage(item)} alt="" loading="lazy"/></span>{item.name} <Arrow/></>
          return item.slug
            ? <ProjectLink key={item.slug} slug={item.slug} title={item.name} className="case-link">{preview}</ProjectLink>
            : <a key={item.name} href={'/#'+item.name.toLowerCase()}>{preview}</a>
        })}
      </section>
      <div className="all-cases">
        <ProjectLink href="/projects" title={id?'Proyek':'Projects'} label={id?'Lihat semua proyek':'See all projects'} className="primary">{id ? "Lihat semua proyek" : "See all projects"} <Arrow/></ProjectLink>
      </div>
      <Bird/>
    </main>
  </>
}
