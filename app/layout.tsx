import {ProjectTransition} from './ProjectTransition'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import '@fontsource/architects-daughter/latin-400.css'
import './globals.css'

export const metadata = {title: 'Akbar Pratama · Web Developer', description: 'Web development projects and contact information for Akbar Pratama.'}

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" className={GeistSans.variable+' '+GeistMono.variable}><body><ProjectTransition>{children}</ProjectTransition></body></html>
}
