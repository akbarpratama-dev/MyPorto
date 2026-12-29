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
    result:'You got the app working. Now learn how its code works.',
    problem:'AI lets almost anyone build an app, even with very little coding experience. But a working app doesn’t mean you understand how it works.\n\nAt university I watched some of my friends use AI for their programming assignments. The work got done and the apps ran, but they still struggled when they had to explain the code or write it themselves.\n\nThat made me wonder: what if the projects we build with AI could be what we learn programming from?',
    about:'I built Unvibe to help people learn programming through their own projects.\n\nYou don’t start with a tutorial or a code sample you have never seen. Unvibe reads a project you have already made, finds the important programming concepts in it, and turns them into interactive lessons.\n\nYou don’t have to give up AI to learn to code. You just need to start understanding what the two of you made together.',
    contribution:'I designed and built the Unvibe web experience, from the landing page to the lessons.\n\nEvery lesson has three stages: you predict, you explain, and then you prove it.',
    stepsHeading:'Learn from your own code',
    steps:[
      {
        title:'Import a project',
        image:'/unvibe-import.webp',
        alt:'Unvibe import step listing three ideas found in the sample repository',
        text:'Start with a project you have already made, with or without AI. Unvibe shows which files it analyzed, finds the important concepts in them, and suggests which one to learn first.',
      },
      {
        title:'Predict before the answer',
        image:'/unvibe-predict.webp',
        alt:'A question about a deleted line of timer code, with the answer Two selected',
        text:'What happens if you delete one line of code? You make a prediction before you see the answer, and the explanation you get depends on what you chose.',
      },
      {
        title:'Explain it yourself',
        image:'/unvibe-explain.webp',
        alt:'A written explanation of line 14 with three points marked as covered',
        text:'Picking the right answer doesn’t always mean you understand it. Here you explain, in your own words, why the code is needed.\n\nUnvibe then tells you which parts you have understood and which ones still need work.',
      },
      {
        title:'Prove it on new code',
        image:'/unvibe-prove.webp',
        alt:'A new code sample with the correct cleanup line selected',
        text:'Last, you get a piece of code from a different file that uses the same concept. If you can work that one out too, you understood the idea and didn’t just memorize the previous answer.',
      },
    ],
    closing:{
      title:'Where it stands now',
      text:'Unvibe is still a prototype. Running an AI model live for every visitor costs more than I can afford right now.\n\nI set up a demo project with prepared responses, so you can still try the whole learning flow.',
    },
  },
  {
    name:'Lektura', slug:'lektura', category:'Academic AI Assistant',
    year:'2025–2026',
    stack:'React · n8n · Pinecone · OpenAI · Supabase',
    result:'Find answers in academic documents without reading every page.',
    cover:'/lektura.webp', alt:'Lektura chat workspace for academic documents',
    about:'Have you ever opened a thesis handbook just to find the answer to one simple question?\n\nLektura makes that easier. Students ask in everyday language and get an answer based on the academic documents loaded into the system, not on an internet search.\n\nIt uses Retrieval-Augmented Generation (RAG). The web app and the Telegram bot are connected to the same documents.',
    contribution:'In this team project, I built the backend logic in n8n and designed and developed the frontend in React.\n\nI worked on how questions are sent, how responses are processed and received, how session IDs are managed, and how the chat interface connects to the RAG system.\n\nMy teammate built the Telegram bot.',
    stepsHeading:'From document to answer',
    steps:[
      {
        title:'Index documents and retrieve context',
        image:'/lektura-workflow.webp',
        alt:'n8n execution showing a successful run of the Lektura workflow',
        text:'An n8n workflow processes PDF and Word documents from Google Drive. It splits the text into small passages, turns them into embeddings with OpenAI, and stores them in Pinecone.\n\nWhen a student sends a question from the web app, the question and session ID go to n8n. The system finds the relevant passages and gives them to GPT-4o as context, and the answer comes back as JSON.\n\nConversation history is stored separately in Supabase PostgreSQL.',
      },
      {
        title:'Test with a real thesis handbook',
        image:'/lektura-chat.webp',
        alt:'Web chat answering a question about the UII Islamic Education thesis handbook',
        text:'I tested the system with the thesis handbook from UII’s Islamic Education program.\n\nI asked about the thesis guidelines and checked how the system used the document to answer questions about the handbook’s purpose and academic requirements.\n\nThe screenshots show the conversation in the web app and a successful run of the n8n workflow.',
      },
    ],
  },
  {
    name:'Parkir, Bang!', slug:'parkir-bang', year:'2026', category:'CSS learning game',
    live:'https://parkir-bang.vercel.app/',
    stack:'React · TypeScript · Vite · dnd kit',
    cover:'/parkir-bang.webp', alt:'Parkir, Bang! level 12 with six motorbikes and a CSS code panel',
    result:'Learn CSS Flexbox by working as a parking attendant.',
    about:'When I first learned CSS Flexbox, I had a hard time picturing how each property would move an element.\n\nI had to understand the concept, write the code, and only then see the result. I wanted something more interactive, where you see what your code does right away.\n\nThen I had an idea: what if you learned Flexbox by parking motorbikes?\n\nIn Parkir, Bang! the parking lot is the flex container and the motorbikes are the flex items. The CSS properties you use decide how the bikes ride to their parking spots.\n\nThere are 18 levels, all in Indonesian.',
    contribution:'I built the game with React and TypeScript, including the drag-and-drop code editor, the level system, and the way the motorbikes move according to the CSS.\n\nI wanted players to see each property at work in the game as well as learn what it does.\n\nI hope it helps people who find Flexbox as confusing as I did at first.',
    stepsHeading:'Welcome to the parking lot!',
    steps:[
      {
        title:'Complete the CSS',
        image:'/parkir-bang-pick.webp',
        alt:'Level 1 with the value flex-end placed in the justify-content line',
        text:'Every level has parking spots to fill. Pick the right CSS properties and values, then drag them into the code editor.',
      },
      {
        title:'Gas, Bang!',
        image:'/parkir-bang-parked.webp',
        alt:'The red motorbike parked in its target spot with a green check mark',
        text:'That’s Indonesian for “hit it!” Run your code and watch the motorbikes follow your CSS.\n\nIf you get it right, Pak Darto explains why your answer works. If not, look at where the bikes went and try fixing your code.',
      },
      {
        title:'Stuck? Ask Pak Darto',
        image:'/parkir-bang-guide.webp',
        alt:'In-game guide listing Flexbox properties and values with small diagrams',
        text:'The in-game guide explains each CSS property with a simple illustration.\n\nThe further you get, the more properties you have to combine to finish a level.',
      },
    ],
  },
  {
    name:'Tofu Revenge', slug:'tofu-revenge', year:'2026', category:'3D browser game',
    live:'https://tofu-revenge-game.vercel.app/',
    stack:'Three.js · TypeScript · Vite',
    video:'/tofu-revenge.mp4', cover:'/tofu-revenge.webp', fullFrame:true,
    alt:'A block of tofu sliding along a table toward a chef while red slash lines close in',
    result:'A block of tofu takes revenge on an angry chef.',
    about:'A block of tofu usually ends up on a plate. This one has other plans.\n\nIn Tofu Revenge, you play as a block of tofu sliding down a long table toward a chef with two knives.\n\nDodge his slashes, survive for 45 seconds, and reach the end of the table to get your revenge.\n\nYou can play it in the browser on a computer or a phone. The game is in Indonesian.',
    contribution:'I built the game with Three.js and TypeScript.\n\nThe part I enjoyed most was cutting 3D objects. I wanted every slash to really change the shape of the tofu, not just lower a health number.\n\nEach time a slash lands, the tofu splits and you carry on with the largest piece that’s left.\n\nI also made the chef learn how you tend to dodge and adjust his aim to match.',
    stepsHeading:'How to survive as tofu',
    steps:[
      {
        title:'Watch the red lines',
        image:'/tofu-revenge-dodge.webp',
        alt:'Desktop view of the tofu beside two red slash lines, with 100 percent of its volume left',
        text:'Before the chef attacks, red lines show where he is about to slash.\n\nSlide left, slide right, or jump to get out of the way.',
      },
      {
        title:'Getting cut isn’t game over',
        image:'/tofu-revenge-cut.webp',
        alt:'Pieces of tofu flying off after a cut, with 50.4 percent of its volume left',
        text:'There is no ordinary health bar. The size of your tofu is your health.\n\nEvery slash that lands takes away some of its volume. As long as you have at least 10 percent left, you still have a chance against the chef.\n\nBelow that, well… you’re miso soup.',
      },
      {
        title:'Go get the chef',
        image:'/tofu-revenge-chef.webp',
        alt:'The angry chef raising both knives as the tofu nears the end of the table',
        text:'The closer you get to the end of the table, the bigger the chef looks.\n\nSurvive to the end, go right up to him, and let the tofu take its revenge.',
      },
      {
        title:'Play it anywhere',
        image:'/tofu-revenge-phone.webp',
        alt:'Three phone screens showing the menu, a dodge and the chef up close',
        text:'The game is made for both phones and desktops, so you can play it wherever you have a browser.',
      },
    ],
  },
  {name:'LaporWarga', slug:'laporwarga', year:'2026', presentedAt:'UII Informatics Expo', category:'Citizen reporting platform', repo:'LaporWarga', stack:'PHP · MySQL · Docker',
   result:'Residents report problems in their area to the government and follow what happens next.', alt:'LaporWarga homepage with reporting and tracking options', video:'/laporwarga.webm',
   about:'Reporting a problem in your neighborhood shouldn’t be confusing.\n\nSay a fallen tree is blocking the road. Residents need somewhere to report it, and they also want to know it’s being handled and to follow the process openly.\n\nLaporWarga connects residents’ reports with the staff who deal with them.\n\nBoth sides follow the same report, from the moment it’s received until the problem is fixed.',
   stepsHeading:'From report to resolution'},
  {
    name:'Timerly', slug:'timerly', year:'2026', category:'Exam practice timer',
    repo:'Timerly', live:'https://timerly-chi.vercel.app/',
    stack:'React · Vite · Tailwind CSS · Framer Motion',
    cover:'/timerly.webp', alt:'Timerly landing page with an illustrated student and a 90-second example timer',
    result:'A timer that also shows you which questions need more practice.',
    about:'Timerly started with a simple need at home.\n\nWhile preparing for exams, my younger sibling wanted to know which questions took the longest. That way they could see what was difficult and decide which topics to study again.\n\nA regular timer only shows how much time has passed. It doesn’t tell you how long you spent on each question.\n\nSo I made Timerly.\n\nMy sibling was happy with it and found it useful, then shared it with friends from middle school. They used it to prepare for their mock exams too.',
    contribution:'I designed Timerly around three stages: setup, practice, and review.\n\nDuring practice, the screen keeps your attention on the time left and the question you’re on.\n\nAfter a session, you can see how your time was split between questions and use that to plan the next one.',
    stepsHeading:'See how you work through questions',
    steps:[
      {
        title:'Set up your session',
        image:'/timerly-setup.webp',
        alt:'Timerly setup screen showing 10 questions, 3 minutes per question, and a 30-minute session preview',
        text:'Choose the number of questions and a target time for each one. Timerly works out how long the session will take before you start.\n\nFor example, 10 questions at 3 minutes each make a 30-minute session.',
      },
      {
        title:'Focus on the questions',
        image:'/timerly-session.webp',
        alt:'Timerly practice screen with 2 minutes and 50 seconds left on question 1 of 10',
        text:'Work through your practice questions as usual. Mark each one as done when you finish it, and Timerly records how long it took.\n\nIf you go over your target, Timerly keeps counting the extra time. You can also pause whenever you need to.',
      },
      {
        title:'Learn from your results',
        image:'/timerly-results.webp',
        alt:'Timerly results screen showing total duration, average time, and a breakdown by question',
        text:'After the session, you can see the total time, your average per question, and the time for each question.\n\nFrom there you can find the questions that took the longest, go back over those topics, and decide what to practice next.',
      },
    ],
  },
]

export const reportSteps = [
  {title: 'Send a report', image: '/laporwarga.webp', alt: 'Homepage with report and tracking actions',
   text: 'Residents can make a new report or check one they have already sent, all from the same page.\n\nA short timeline explains each stage after a report is sent.'},
  {title: 'Manage incoming reports', image: '/lapor-inbox.webp', alt: 'Admin inbox with report categories and status labels',
   text: 'Staff see every report with its location, category, and status in the admin dashboard.\n\nThey can review each one and update it as the work moves along.'},
  {title: 'Follow the progress', image: '/lapor-status.webp', alt: 'A fallen tree report with a photo and progress tracker',
   text: 'With a report code, residents can look back at the details and photo they sent.\n\nThey can also see whether the report is waiting, in progress, or done.'},
]

const mockups = ['unvibe','laporwarga','parkir-bang','lektura','tofu-revenge','timerly']
/** Laptop photo for project cards. A project added later in Sanity falls back to its cover. */
export const cardImage = ({slug,cover}:Project) =>
  slug && mockups.includes(slug) ? '/mockups/'+slug+'.webp' : cover || '/'+slug+'.webp'
