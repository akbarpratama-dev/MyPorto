/** key stays with an entry when the order changes. Sanity's localKey matches it. */
export type Memory = {key?:string; year:string; title:string; caption:string; detail:string; image?:string}

export const memories:Memory[]=[
  {key:'0',year:'2018',title:'Meeting HTML & CSS for the first time',caption:'How I started coding.',detail:'I started learning to code in junior high. One of my first projects was a login page for the school Wi-Fi, made for my final Informatics assignment.'},
  {key:'dicoding',year:'2021',title:'Six wins in Dicoding competitions',caption:'Building AR games with Spark AR',detail:'In ninth grade, I built augmented reality (AR) games that people could play using Instagram filters. I won six times in a row in Dicoding’s filter competitions.',image:'/journey/dicoding.webp'},
  {key:'1',year:'2024',title:'Becoming part of GDGoC UII',caption:'Core Team · Creative Staff',detail:'In my first semester at Universitas Islam Indonesia, I joined the GDGoC UII creative team and got to work in a tech community. This photo is from Road to UII #3 in July 2025.'},
  {key:'2',year:'2025',title:'Trying out startups at a hackathon',caption:'IT Centrum Startup Hackathon',detail:'My team and I worked on a business idea at the IT Centrum Startup Hackathon. It gave me a chance to see how an idea can grow into something with business value.'},
  {key:'3',year:'2025',title:'Taking EduMatch to GEMASTIK',caption:'A competition with my team',detail:'My team and I developed EduMatch, a concept for students who aren’t sure which university major to choose. It uses their interests and the way they learn to help them explore their options.'},
  {key:'5',year:'May 2026',title:'ENTEEF International Hackathon',caption:'Presenting EduNomad',detail:'On May 20, 2026, I presented EduNomad at ENTEEF, an international hackathon organized by Lucian Blaga University of Sibiu in Romania.'},
  {key:'6',year:'Now · Semester 5',title:'From student to lab assistant',caption:'PABW · Universitas Islam Indonesia',detail:'In my fifth semester, I became a lab assistant for PABW, the web development course at Universitas Islam Indonesia. I’m still learning web development, and now I get to help other students learn it too.'}
]

/** Entries taken off the site that may still be published in Sanity: 4 is Informatics Expo. */
export const retiredKeys = ['4']
