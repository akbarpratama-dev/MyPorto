'use server'
import {cookies} from 'next/headers'

export async function changeLanguage(language:'id'|'en'){
  if(language!=='id' && language!=='en') return
  const jar = await cookies()
  jar.set('portfolio-lang',language,{path:'/',sameSite:'lax',maxAge:31536000})
}
