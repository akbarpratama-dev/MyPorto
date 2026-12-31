import {isIndonesian} from './language'
import translations from './projects.id.json'
import journey from './journey.id.json'
import {reportSteps} from './projectData'
import {createClient} from 'next-sanity'
import {memories, retiredKeys, type Memory} from './journeyData'
import {projects, type Project, type Step} from './projectData'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
const client = projectId && dataset ? createClient({
  projectId, dataset, apiVersion:'2026-01-01', perspective:'published', useCdn:false,
}) : null

async function read<T>(query:string):Promise<T[]> {
  try {
    return await client?.fetch<T[]>(query, {}, {cache:'no-store', signal:AbortSignal.timeout(4000)}) ?? []
  } catch (error) {
    console.error('Could not load published Sanity content', error)
    return []
  }
}

type LocalizedStep = Step & {indonesian?:Partial<Pick<Step,'title'|'text'|'alt'>>}
type PublishedProject = Omit<Project,'steps'> & {
  indonesian?:Partial<Omit<Project,'steps'>>
  steps?:LocalizedStep[]
}

export async function getProjects() {
  const published = await read<PublishedProject>(
    `*[_type == "portfolioProject" && defined(slug.current)] | order(order asc) {
      name, "slug":slug.current, category, repo, stack, result, alt, live, about, contribution, stepsHeading, year, presentedAt,
      fullFrame, problem, research, process, closing, role, indonesian,
      "mockup":coalesce(mockup.asset->url, mockupPath), "sketch":coalesce(sketch.asset->url, sketchPath),
      "cover":coalesce(cover.asset->url, coverPath), "video":coalesce(video.asset->url, videoPath),
      steps[]{title, text, alt, indonesian, "image":coalesce(image.asset->url, imagePath)}
    }`,
  )
  const bySlug = new Map(projects.map(project=>[project.slug || project.name.toLowerCase(),project]))
  for (const project of published) bySlug.set(project.slug!,project)
  // Preserve the live order while legacy projects are still being imported.
  const list = published.length === bySlug.size ? published : Array.from(bySlug.values())
  return await isIndonesian() ? list.map(translateProject) : list
}

export async function getMemories() {
  type Entry = Memory & {localKey?:string; indonesian?:Partial<Pick<Memory,'year'|'caption'|'detail'|'title'>>}
  const published = await read<Entry>(
    `*[_type == "journeyEntry"] | order(order asc, _id asc) {
      title, year, caption, detail, indonesian, localKey, "key":coalesce(localKey,_id),
      "image":coalesce(image.asset->url, imagePath)
    }`,
  )
  const id = await isIndonesian()
  const visible = published.filter(entry=>!retiredKeys.includes(entry.key))
  const byKey = new Map(visible.map(entry=>[entry.key,entry]))
  const entries:Entry[] = memories.every(entry=>byKey.has(entry.key)) ? visible : [
    ...memories.map(entry=>byKey.get(entry.key) ?? entry),
    ...visible.filter(entry=>!memories.some(memory=>memory.key===entry.key)),
  ]
  return entries.map(entry=>id ? {...entry,...(entry.indonesian ?? journey[entry.key as keyof typeof journey])} : entry)

}

// Keep Sanity media, links and ordering in both languages.
function translateProject(project:PublishedProject):Project {
  if(project.indonesian || project.steps?.some(step=>step.indonesian)){
    return {...project,...project.indonesian,
      steps:project.steps?.map((step:LocalizedStep)=>({...step,...step.indonesian}))}
  }
  // Legacy documents and the offline copy still use the original translations.

  const copy = translations[project.slug as keyof typeof translations]
  if(!copy) return project
  const steps = project.steps ?? (project.slug==='laporwarga' ? reportSteps : undefined)
  return {...project,...copy,alt:'alt' in copy ? copy.alt : 'Tampilan '+project.name,
    steps:steps?.map((step,i)=>{
      const entry = copy.steps[i]
      return entry ? {...step,...entry,alt:project.name+' — '+entry.title} : step
    })}
}
