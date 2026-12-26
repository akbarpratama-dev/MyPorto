import Arrow from '../../Arrow'
import {notFound} from 'next/navigation'
import {ProjectLink} from '../../ProjectTransition'
import Nav from '../../Nav'
import Bird from '../../Bird'
import {cardImage, reportSteps} from '../../projectData'
import {getProjects} from '../../sanityContent'
import CaseMotion from './CaseMotion'
import './case.css'

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params
  const project = (await getProjects()).find(item=>item.slug===slug)
  return project ? {title:project.name+' · Akbar Pratama', description:project.result} : {}
}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params
  const projects = await getProjects()
  const project = projects.find(item=>item.slug===slug)
  if(!project) notFound()
  // The next four, wrapping around, so the row is always full.
  const at = projects.indexOf(project)
  const more = [...projects.slice(at+1),...projects.slice(0,at)].slice(0,4)
  const steps = project.steps ?? (slug === 'laporwarga' ? reportSteps : [])
  const cover = project.cover || (slug === 'laporwarga' ? '/laporwarga.webp' : undefined)
  return <>
    <Nav detail/>
    <main className="case-study">
      <CaseMotion key={slug}/>
      <div className="case-intro">
        <span>{project.category}<i aria-hidden="true"/></span>
        <h1>{project.name}</h1>
        <p>{project.result}</p>
      </div>
      <dl>
        <div><dt>{project.presentedAt ? 'Presented at' : 'Project type'}</dt>
          <dd>{project.presentedAt || project.category}</dd></div>
        <div><dt>Year</dt><dd>{project.year || '—'}</dd></div>
        <div><dt>Stack</dt><dd>{project.stack}</dd></div>
      </dl>
      <div className={project.video ? "case-film"+(project.fullFrame ? " full-frame" : "") : "case-cover"}>
        {project.video ? <video muted playsInline loop preload="metadata" poster={cover}
          src={project.video} aria-label={project.name+' walkthrough'}/> : cover && <img src={cover} alt={project.alt}/>}
      </div>
      {project.problem && <section>
        <h2>The problem</h2>
        <p>{project.problem}</p>
      </section>}
      <section>
        <h2>{project.problem ? 'The solution' : 'About the project'}</h2>
        <p>{project.about || (slug === 'laporwarga' ? 'When a tree falls across a street, residents need a way to report it and find out what happens next. LaporWarga connects each report to a status tracker, so residents and staff can follow the same issue from submission to resolution.' : project.result)}</p>
        {project.live && <a className="primary case-demo" href={project.live}>Open live demo <Arrow/></a>}
        {project.repo && <a className="primary" href={'https://github.com/akbarpratama-dev/'+project.repo}>View on GitHub <Arrow/></a>}
      </section>
      {project.contribution && <section>
        <h2>What I built</h2>
        <p>{project.contribution}</p>
      </section>}
      {steps.length > 0 && <h2>{project.stepsHeading || 'How it works'}</h2>}
      {steps.map((step,index)=>
        <figure key={step.image}>
          <a href={step.image} target="_blank" rel="noopener" aria-label={'Enlarge '+step.title}>
            <img src={step.image} alt={step.alt}/>
          </a>
          <figcaption>
            <small>Step 0{index+1}</small>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </figcaption>
        </figure>
      )}
      {project.closing && <section>
        <h2>{project.closing.title}</h2>
        <p>{project.closing.text}</p>
      </section>}
      <section className="more-cases">
        <h2>More projects</h2>
        {more.map(item=>{
          const preview = <><img src={cardImage(item)} alt="" loading="lazy"/>{item.name} <Arrow/></>
          return item.slug
            ? <ProjectLink key={item.slug} slug={item.slug} title={item.name} className="case-link">{preview}</ProjectLink>
            : <a key={item.name} href={'/#'+item.name.toLowerCase()}>{preview}</a>
        })}
      </section>
      <Bird/>
    </main>
  </>
}
