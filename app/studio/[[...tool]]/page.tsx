import {NextStudio} from 'next-sanity/studio'
import {config} from '../../../sanity.config'

export const metadata = {title:'Akbar Portfolio Studio', robots:{index:false,follow:false}}

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) {
    return <main>Set the Sanity project ID and dataset to open Studio.</main>
  }
  return <NextStudio config={config}/>
}
