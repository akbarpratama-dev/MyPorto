export type Step = {title:string; image:string; alt:string; text:string}
export type Project = {
  name:string; category:string; repo?:string; stack:string; result:string; alt:string
  slug?:string; live?:string; video?:string; cover?:string
  /** Shows the whole 16:9 video on the project page, without the parallax crop. */
  fullFrame?:boolean
  /** Last section of the project page, after the steps. */
  closing?:{title:string; text:string}
  /** Shown first. The about text then becomes the solution. */
  problem?:string
  about?:string; contribution?:string; stepsHeading?:string; year?:string; presentedAt?:string; steps?:Step[]
}
export const projects:Project[] = [
  {
    name:'Unvibe', slug:'unvibe', year:'2026', category:'Code learning platform',
    live:'https://unvibe-zeta.vercel.app/',
    stack:'Next.js · React · TypeScript · Tailwind CSS',
    video:'/unvibe.mp4', cover:'/unvibe.webp', fullFrame:true,
    alt:'Unvibe landing page with an illustrated student at a laptop',
    result:'Learn to code from a project you have already made.',
    problem:'AI has made it easier than ever to build a web app, but not everyone who builds one understands what they made or how it works. I saw this with my own classmates. From our first semester to the fifth, many of them still could not code on their own, because they turned to vibe coding for every assignment and everything they built.',
    about:'I built Unvibe so you can learn to code from a project you have already made, whether or not AI wrote it. It reads your project, picks out the ideas that hold it together, and turns them into short lessons. When the code is your own, you have a reason to stay curious, and you come away understanding what you made.',
    contribution:'I designed and built the web experience from the landing page to the learning flow. Each lesson follows the same order: predict, explain, then prove it on new code. The answer stays hidden until you have made your own guess.',
    stepsHeading:'How it works',
    steps:[
      {
        title:'Import a project',
        image:'/unvibe-import.webp',
        alt:'Unvibe import step listing three ideas found in the sample repository',
        text:'Start with a project you have already made, with or without AI. Unvibe shows which files it read and picks the ideas that hold the app together, with one marked as the place to start.',
      },
      {
        title:'Predict before the answer',
        image:'/unvibe-predict.webp',
        alt:'A question about a deleted line of timer code, with the answer Two selected',
        text:'You read a few lines and guess what happens if line 14 is deleted. The explanation comes after you choose, and it responds to the answer you picked.',
      },
      {
        title:'Explain it yourself',
        image:'/unvibe-explain.webp',
        alt:'A written explanation of line 14 with three points marked as covered',
        text:'Next you say why the line is needed. The feedback shows which parts your explanation covers: what the line does, when it runs, and what goes wrong without it.',
      },
      {
        title:'Prove it on new code',
        image:'/unvibe-prove.webp',
        alt:'A new code sample with the correct cleanup line selected',
        text:'The last question uses the same idea in a different file. Choosing the right line there shows that you understood the idea and did not just remember the first answer.',
      },
    ],
    closing:{
      title:'Where it stands now',
      text:'This version of Unvibe is a prototype. Running an AI model for every visitor costs more than my current budget allows, so the live demo uses a sample project and replies written in advance.',
    },
  },
  {name:'LaporWarga', slug:'laporwarga', year:'2026', presentedAt:'UII Informatics Expo', category:'Civic reporting', repo:'LaporWarga', stack:'PHP · MySQL · Docker',
   result:'Residents can report local issues and track their status.', alt:'LaporWarga homepage with reporting and tracking options', video:'/laporwarga.webm'},
  {
    name:'Parkir, Bang!', slug:'parkir-bang', year:'2026', category:'CSS learning game',
    live:'https://parkir-bang.vercel.app/',
    stack:'React · TypeScript · Vite · dnd kit',
    cover:'/parkir-bang.webp', alt:'Parkir, Bang! level 12 with six motorbikes and a CSS code panel',
    result:'A browser game that teaches CSS Flexbox by parking motorbikes.',
    about:'Flexbox is easier to learn when you can see things move. In Parkir, Bang! the parking lot is a flex container and the motorbikes are its items. Pick the right CSS and every bike rides to its spot. The game has 18 levels, and its text is in Indonesian.',
    contribution:'I built the game with React and TypeScript, including the drag-and-drop code editor, the levels, and the way the bikes ride to their places. Pak Darto, the parking attendant, gives hints and explains what each answer does.',
    stepsHeading:'How to play',
    steps:[
      {
        title:'Complete the CSS',
        image:'/parkir-bang-pick.webp',
        alt:'Level 1 with the value flex-end placed in the justify-content line',
        text:'Each level marks where the bikes should go. Drag a property or value into the code, or tap a block and then its slot.',
      },
      {
        title:'Hit the gas',
        image:'/parkir-bang-parked.webp',
        alt:'The red motorbike parked in its target spot with a green check mark',
        text:'Press “Gas, Bang!” and the bikes follow your code. When they park correctly, Pak Darto explains why it worked. When they do not, you can see where your CSS sent them.',
      },
      {
        title:'Look it up when you are stuck',
        image:'/parkir-bang-guide.webp',
        alt:'In-game guide listing Flexbox properties and values with small diagrams',
        text:'The in-game guide shows the properties and values for the level with small diagrams. Later levels combine several of them and add new missions along the way.',
      },
    ],
  },
  {
    name:'Lektura', slug:'lektura', category:'Academic AI Assistant',
    year:'2025–2026',
    stack:'React · n8n · Pinecone · OpenAI · Supabase',
    result:'An academic chatbot that helps students find and understand guidance in documents such as thesis handbooks.',
    cover:'/lektura.webp', alt:'Lektura chat workspace for academic documents',
    about:'Thesis handbooks can be long. Lektura lets students ask a question in plain language and get an explanation based on relevant passages. The web app and Telegram bot use the same document index, so both can draw on the same academic material.',
    contribution:'I built the React web app and connected it to the n8n backend. I handled chat requests and responses, passed the session ID with each question, and integrated the web interface with the RAG workflow. My teammate handled the Telegram bot.',
    stepsHeading:'How I built the web experience',
    steps:[
      {
        title:'Index documents and retrieve context',
        image:'/lektura-workflow.webp',
        alt:'n8n execution showing a successful run of the Lektura workflow',
        text:'In the team’s ingestion workflow, n8n reads PDFs and Word documents from Google Drive, extracts text, splits it into smaller passages, and stores OpenAI embeddings in Pinecone. The React app sends the question and session ID to an n8n webhook. The agent retrieves relevant passages from Pinecone, uses them as context for GPT-4o, and returns the answer as JSON. Supabase PostgreSQL keeps conversation context separate from the document index.',
      },
      {
        title:'Test with a real thesis handbook',
        image:'/lektura-chat.webp',
        alt:'Web chat answering a question about the UII Islamic Education thesis handbook',
        text:'I tested the web flow with the UII Islamic Education thesis handbook. After the PDF was processed, I asked about the program’s thesis guidelines. The response summarized the handbook’s purpose and academic requirements. The chat screenshot records that example, and the workflow screenshot shows a successful n8n execution.',
      },
    ],
  },
  {
    name:'Tofu Revenge', slug:'tofu-revenge', year:'2026', category:'3D browser game',
    live:'https://tofu-revenge-game.vercel.app/',
    stack:'Three.js · TypeScript · Vite',
    video:'/tofu-revenge.mp4', cover:'/tofu-revenge.webp', fullFrame:true,
    alt:'A block of tofu sliding along a table toward a chef while red slash lines close in',
    result:'A 45-second browser game about a block of tofu taking on a chef.',
    about:'You are a block of tofu, sliding down a long table toward a chef with two knives. Dodge his slashes for 45 seconds, reach the end, and you get to knock him over. It runs in the browser on a computer or a phone, and its text is in Indonesian.',
    contribution:'I built the game with Three.js and TypeScript. The part I cared about most is the cutting: every slash that lands really divides the 3D shape, and the tofu carries on as whatever piece is left. The chef also picks up on how you tend to dodge and aims with that in mind.',
    stepsHeading:'How to play',
    steps:[
      {
        title:'Read the lines',
        image:'/tofu-revenge-dodge.webp',
        alt:'Desktop view of the tofu beside two red slash lines, with 100 percent of its volume left',
        text:'Thin red lines show where the next slashes will land. Slide left or right, or jump, before they reach you.',
      },
      {
        title:'Lose a piece, keep going',
        image:'/tofu-revenge-cut.webp',
        alt:'Pieces of tofu flying off after a cut, with 50.4 percent of its volume left',
        text:'There are no hearts to count. Your health is the volume of tofu you have left, and the largest piece stays in play. Drop below 10 percent and you end up in a bowl of miso soup.',
      },
      {
        title:'Get to the chef',
        image:'/tofu-revenge-chef.webp',
        alt:'The angry chef raising both knives as the tofu nears the end of the table',
        text:'The closer you get, the bigger and angrier he looks. Make it to the end of the table and the tofu takes its revenge.',
      },
      {
        title:'Play it on your phone',
        image:'/tofu-revenge-phone.webp',
        alt:'Three phone screens showing the menu, a dodge and the chef up close',
        text:'The same game fits a phone screen. Swipe sideways to slide and swipe up to jump. On a computer, use the arrow keys or A, D and W.',
      },
    ],
  },
  {
    name:'Timerly', slug:'timerly', year:'2026', category:'Exam practice timer',
    repo:'Timerly', live:'https://timerly-chi.vercel.app/',
    stack:'React · Vite · Tailwind CSS · Framer Motion',
    cover:'/timerly.webp', alt:'Timerly landing page with an illustrated student and a 90-second example timer',
    result:'A practice timer that helps students see which exam questions take the longest and where to focus next.',
    about:'I built Timerly for my younger sibling to use while working through mock exam questions. We wanted to see which questions took the longest so they could decide what to practice next. My sibling shared it with friends at middle school, and they used it during their mock exam preparation.',
    contribution:'I built the flow around three screens: setup, practice, and review. The practice screen keeps the remaining time and question number prominent. After a session, the results show both the overall pace and the time spent on each question.',
    stepsHeading:'From practice to review',
    steps:[
      {
        title:'Set up the practice session',
        image:'/timerly-setup.webp',
        alt:'Timerly setup screen showing 10 questions, 3 minutes per question, and a 30-minute session preview',
        text:'Enter the number of questions and a time limit per question. The preview shows the total time budget before practice starts. In this example, 10 questions at 3 minutes each gives a 30-minute session.',
      },
      {
        title:'Work through each question',
        image:'/timerly-session.webp',
        alt:'Timerly practice screen with 2 minutes and 50 seconds left on question 1 of 10',
        text:'Work through your own practice questions while Timerly runs the countdown. Pause and resume as needed, then mark the question done to record the time and move on. If the countdown reaches zero, the timer tracks overtime.',
      },
      {
        title:'Review where the time went',
        image:'/timerly-results.webp',
        alt:'Timerly results screen showing total duration, average time, and a breakdown by question',
        text:'The summary shows total duration, average time per question, and a breakdown for each question. Use the breakdown to spot which questions took longer, revisit those topics, and decide what to practice in the next session.',
      },
    ],
  },
]

export const reportSteps = [
  {title: 'Start a report', image: '/laporwarga.webp', alt: 'Homepage with report and tracking actions',
   text: 'Residents can report a problem or check an existing report from the same page. A short timeline explains what happens after submission.'},
  {title: 'Review incoming reports', image: '/lapor-inbox.webp', alt: 'Admin inbox with report categories and status labels',
   text: 'The admin inbox brings the location, category and current status of each report into one list. Staff can open a report to review it and update its progress.'},
  {title: 'Follow the response', image: '/lapor-status.webp', alt: 'A fallen tree report with a photo and progress tracker',
   text: 'Residents use their report code to revisit the original description and photo, then check whether the report has been received, is in progress or has been resolved.'},
]

const mockups = ['unvibe','laporwarga','parkir-bang','lektura','tofu-revenge','timerly']
/** Laptop photo for project cards. A project added later in Sanity falls back to its cover. */
export const cardImage = ({slug,cover}:Project) =>
  slug && mockups.includes(slug) ? '/mockups/'+slug+'.webp' : cover || '/'+slug+'.webp'
