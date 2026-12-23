export type Step = {title:string; image:string; alt:string; text:string}
export type Project = {
  name:string; category:string; repo?:string; stack:string; result:string; alt:string
  slug?:string; live?:string; video?:string; cover?:string
  about?:string; contribution?:string; stepsHeading?:string; year?:string; presentedAt?:string; steps?:Step[]
}
export const projects:Project[] = [
  {name:'LaporWarga', slug:'laporwarga', year:'2026', presentedAt:'UII Informatics Expo', category:'Civic reporting', repo:'LaporWarga', stack:'PHP · MySQL · Docker',
   result:'Residents can report local issues and track their status.', alt:'LaporWarga homepage with reporting and tracking options', video:'/laporwarga.webm'},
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
