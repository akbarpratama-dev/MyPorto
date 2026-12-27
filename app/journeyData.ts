/** key stays with an entry when the order changes. Sanity's localKey matches it. */
export type Memory = {key?:string; year:string; title:string; caption:string; detail:string; image?:string}

export const memories:Memory[]=[
  {key:'0',year:'2018',title:'My first lines of HTML & CSS',caption:'I started coding in junior high.',detail:'For my final-year Informatics project, I built a Wi-Fi login page for my school.'},
  {key:'dicoding',year:'2021',title:'Six Dicoding wins in a row',caption:'AR game competitions',detail:'In 2021, in my last year of junior high, I won Dicoding’s AR game competitions six times in a row.',image:'/journey/dicoding.webp'},
  {key:'1',year:'2024',title:'Joining GDGoC UII',caption:'Core Team · Creative Staff',detail:'In my first semester at Universitas Islam Indonesia, I joined the GDGoC creative team. This photo is from the Road to UII #3 community event in July 2025.'},
  {key:'2',year:'2025',title:'Joining a startup hackathon',caption:'IT Centrum Startup Hackathon',detail:'My team and I developed a business idea at the IT Centrum Startup Hackathon.'},
  {key:'3',year:'2025',title:'Taking part in GEMASTIK',caption:'A competition project with my team.',detail:'At GEMASTIK, our team presented EduMatch, a concept to help students explore university majors based on their interests and learning preferences.'},
  {key:'5',year:'May 2026',title:'ENTEEF International Hackathon',caption:'Presenting EduNomad',detail:'On May 20, I presented EduNomad at the ENTEEF hackathon organized by Lucian Blaga University of Sibiu in Romania.'},
  {key:'6',year:'Now · Semester 5',title:'Web Development Lab Assistant',caption:'PABW · Universitas Islam Indonesia',detail:'In my fifth semester, I was selected as a lab assistant for PABW, UII’s web development course.'}
]

/** Entries taken off the site that may still be published in Sanity: 4 is Informatics Expo. */
export const retiredKeys = ['4']
