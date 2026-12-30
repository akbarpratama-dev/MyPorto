import {isIndonesian} from './language'
import {LanguageProvider} from './LanguageProvider'
import Parallax from './Parallax'
import {ProjectTransition} from './ProjectTransition'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import '@fontsource/architects-daughter/latin-400.css'
import './globals.css'

export async function generateMetadata(){
  return await isIndonesian() ? {title:'Akbar Pratama · Web Developer', description:'Proyek pengembangan web dan kontak Akbar Pratama.'}
    : {title: 'Akbar Pratama · Web Developer', description: 'Web development projects and contact information for Akbar Pratama.'}
}

export default async function Layout({children}: {children: React.ReactNode}) {
  const id = await isIndonesian()
  return <html lang={id?'id':'en'} className={GeistSans.variable+' '+GeistMono.variable}><body><LanguageProvider id={id}><Parallax/><ProjectTransition>{children}</ProjectTransition></LanguageProvider></body></html>
}
