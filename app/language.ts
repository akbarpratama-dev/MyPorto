import {cookies} from 'next/headers'

export async function isIndonesian(){
  return (await cookies()).get('portfolio-lang')?.value === 'id'
}
