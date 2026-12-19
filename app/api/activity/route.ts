type Day={date:string,count:number}
const login='akbarpratama-dev'
async function calendar(token:string):Promise<Day[]>{
  const query='{user(login:"'+login+'"){contributionsCollection{contributionCalendar{weeks{contributionDays{date count:contributionCount}}}}}}'
  const response=await fetch('https://api.github.com/graphql',{method:'POST',
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({query}),signal:AbortSignal.timeout(5000)})
  const data=await response.json()
  return data.data.user.contributionsCollection.contributionCalendar.weeks.flatMap((w:{contributionDays:Day[]})=>w.contributionDays)
}

async function publicDays():Promise<Day[]>{
  const res=await fetch('https://github.com/users/'+login+'/contributions',{
    headers:{'Accept-Language':'en-US'},signal:AbortSignal.timeout(7500),next:{revalidate:3600}
  })
  if(!res.ok)throw Error('Calendar unavailable')
  const html=await res.text()
  const counts=new Map<string,number>()
  for(const [,id,n] of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on/gi))
    counts.set(id,n==='No'?0:Number(n.replaceAll(',','')))
  const days:Day[]=[]
  for(const [cell] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)){
    const date=cell.match(/data-date="([\d-]+)"/)?.[1]
    const count=counts.get(cell.match(/\bid="([^"]+)"/)?.[1]||'')
    if(date&&count!==undefined)days.push({date,count})
  }
  return days.sort((a,b)=>a.date.localeCompare(b.date))
}

export async function GET(){
  try{
    const token=process.env.GITHUB_TOKEN
    const days=token?await calendar(token).catch(publicDays):await publicDays()
    if(days.length<365||days.some((d,i)=>!Number.isInteger(d.count)||(i&&Date.parse(d.date)-Date.parse(days[i-1].date)!==86400000)))throw Error('Incomplete calendar')
    return Response.json(days.slice(-365),{headers:{'Cache-Control':'public, max-age=300, s-maxage=3600'}})
  }catch{
    return Response.json({error:'Calendar unavailable'},{status:503})
  }
}
