
export type Shot = { src: string; alt: string; caption: string };

export type Project = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  live: string;
  code?: string;
  shots: [Shot, Shot, Shot];
  context: string;
  idea: string;
  outcome: string;
  description: string;
};

export type SocialLabel = 'GitHub' | 'LinkedIn' | 'X' | 'Instagram' | 'Medium';

const socials: { label: SocialLabel; href: string }[] = [
  { label: 'GitHub', href: 'https://github.com/Rukkyoo' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michael-omonedo/' },
  { label: 'X', href: 'https://x.com/rukkyoo' },
  { label: 'Instagram', href: 'https://www.instagram.com/_ruky._/' },
  { label: 'Medium', href: 'https://medium.com/@michaelomonedo001' },
];

declare const __HAS_CV__: boolean;

// To publish or update the CV, save it as public/michael-omonedo-cv.pdf and rebuild.
export const cv = __HAS_CV__ ? '/michael-omonedo-cv.pdf' : null;

export const site = {
  name: 'Michael Omonedo',
  handle: 'rukkyoo',
  role: 'Frontend developer',
  url: 'https://rukkyoo-dev.vercel.app',
  description:
    'Michael Omonedo is a frontend developer and former chemical engineer from Nigeria who builds React and Next.js interfaces. See his projects and get in touch.',
  email: 'michaelomonedo001@gmail.com',
  timeZone: 'Africa/Lagos',
  socials,
};

export const hero = {
  line: 'I\'m Michael, I build web interfaces. I trained as a chemical/process engineer, so I still draw the flow before I build anything.',
  feed: 'Feed: an idea',
  glass: 'Sight glass',
  glassLine: 'Hello there.',
};

export const projects: Project[] = [
  {
    slug: 'rise-classroom',
    tag: 'V-101',
    title: 'Rise Classroom',
    summary: 'A learning platform where academies run cohorts, live classes, assignments and progress tracking, with separate spaces for students, instructors, mentors and admins.',
    role: 'Frontend developer and product manager, team project',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'LiveKit'],
    live: 'https://riseclassroom.com',
    shots: [
      { src: '/rc-1.webp', alt: 'Rise Classroom landing page with the headline One platform. Every part of learning. and buttons to request access or explore the platform', caption: 'One platform for classes, materials, assignments and progress.' },
      { src: '/rc-2.webp', alt: 'Rise Classroom student dashboard with a Continue Learning card for a Flexbox and Grid lesson, upcoming events and recently graded assignments', caption: 'Students pick up where they left off and see what is due next.' },
      { src: '/rc-3.webp', alt: 'Rise Classroom admin dashboard with participant, track, engagement and at-risk counts, a program health ring, track health bars and an Attention Required list', caption: 'Admins see program health and what needs attention across every track.' },
    ],
    context: 'An academy runs cohorts, tracks, live classes and assignments, and every role sees the same students differently. Students need their next lesson, instructors need their reviews, and admins need the health of the whole program.',
    idea: 'Build the shared parts once (calendar, search, profile, settings) and configure them per role: a read-only calendar for students, one search box scoped to each area. Engagement from live classes and assignments drives the rest. Students under 50% are flagged as at risk on the instructor, mentor and admin dashboards, and Leafy, a companion widget, tours new students through their pages.',
    outcome: 'Live at riseclassroom.com. Alongside the product decisions, I built the platform admin area, the engagement features and attendance report, the shared calendar, Leafy\'s page tours, and the mentor and instructor profiles and settings. I also cut landing page JavaScript by 33% (1,022 → 681 KiB) and network requests by 23% by prefetching routes on hover instead of on load.',
    description: 'Rise Classroom is a learning platform for academies, with dashboards for students, instructors, mentors and admins. Michael Omonedo is its frontend developer and product manager.',
  },
  {
    slug: 'sampleviz',
    tag: 'V-102',
    title: 'SampleViz',
    summary: 'A family tree for songs: who sampled, interpolated or parodied whom, with an AI historian you can ask about any link.',
    role: 'Design and build',
    stack: ['React', 'TypeScript', 'xyflow', 'GSAP', 'MongoDB', 'Better Auth', 'AI SDK with Gemini'],
    live: 'https://sample-viz-psi.vercel.app/',
    code: 'https://github.com/rukkyoo/SampleViz',
    shots: [
      { src: '/sv-1.webp', alt: 'SampleViz graph linking Footsteps in the Dark by The Isley Brothers to It Was a Good Day by Ice Cube, Them Changes by Thundercat and Won\'t Do by J Dilla, with a Music Historian chat beside it', caption: 'One Isley Brothers song and three that sampled it, with the Music Historian ready for questions.' },
      { src: '/sv-2.webp', alt: 'SampleViz create screen with a Spotify link for Pastime Paradise by Stevie Wonder and the title, artist and year filled in', caption: 'Paste a Spotify link and the title, artist and year fill themselves in.' },
      { src: '/sv-3.webp', alt: 'SampleViz timeline running from Pastime Paradise in 1976 to Gangsta\'s Paradise in 1995 and Amish Paradise in 1996', caption: 'The timeline puts each song under its release year, so you can follow a sound from 1976 to its parody in 1996.' },
    ],
    context: 'I love burrowing into rabbit holes of samples, interpolations and parodies, and it is so satisfying to spot one without help. Footsteps in the Dark by The Isley Brothers, for example, was sampled in Ice Cube\'s It Was a Good Day, J Dilla\'s Won\'t Do and Thundercat\'s Them Changes. I simply wanted to see connections like that drawn out.',
    idea: 'Treat songs as nodes and borrowing as edges. A three-word legend (sample, interpolation, parody) keeps every link honest, and xyflow turns the list into a graph you can pan and click. Any song can have songs built on it, so a graph grows into a family tree.',
    outcome: 'Shipped as a public web app. Anyone can build a graph, and logging in with Google saves it. I later added an AI chat that explains why two songs are linked, and wrote up how it works. Since then it has gained a timeline by release year and public links for sharing a graph.',
    description: 'SampleViz maps songs that were sampled, interpolated or parodied as family trees and timelines, with an AI historian to ask about each link. Built by Michael Omonedo.',
  },
  {
    slug: 'resume-tailor',
    tag: 'V-103',
    title: 'AI Résumé Tailor',
    summary: 'Paste a job description, drop in a résumé, and get a match score, a tailored résumé and a cover letter, then track the application.',
    role: 'Design and build',
    stack: ['Next.js 16', 'TypeScript', 'Vercel AI SDK', 'Gemini', 'MongoDB', 'NextAuth', 'Chrome extension'],
    live: 'https://rezzyt.vercel.app/',
    code: 'https://github.com/Rukkyoo/resume',
    shots: [
      { src: '/rt-1.webp', alt: 'AI Résumé Tailor landing page with a résumé upload area and a job description field beside the headline', caption: 'One form, shared by the landing page and the dashboard: upload, paste, tailor.' },
      { src: '/rt-2.webp', alt: 'AI Résumé Tailor showing a sample résumé before and after tailoring, with removed wording crossed out and new wording highlighted', caption: 'Every change is marked, so you can check the rewrite before you edit or download it.' },
      { src: '/rt-3.webp', alt: 'AI Résumé Tailor Applications tab listing three sample jobs with their status, date applied and notes', caption: 'Each tailored résumé becomes a tracked application, with a nudge to follow up after two weeks.' },
    ],
    context: 'Tailoring a résumé for every application is slow, and the keywords an applicant tracking system looks for are easy to miss when you edit by hand. AI can speed that up, but it can also invent experience you do not have.',
    idea: 'Let the AI write and let plain code check it. The file is read in the browser, and only its text goes to Gemini. A word search builds the keyword checklist, a comparison marks every changed word, and numbers that were not in the original are flagged. Guests see a score and a preview. Signing in with Google unlocks the rest.',
    outcome: 'Live on Vercel. It now writes tailored résumés and cover letters you can edit and download as PDF or Word, keeps the links from the original, and tracks each application. I also built a Chrome extension that sends a job post to the site from a side panel. It is not in the Chrome Web Store yet, but the code is in the repository.',
    description: 'AI Résumé Tailor scores a résumé against a job, writes a tailored version and cover letter, and tracks applications. Built with Next.js by Michael Omonedo.',
  },
  {
    slug: 'luminary',
    tag: 'V-104',
    title: 'Luminary',
    summary: 'A directory and news feed for women making impact across business, science, technology, politics and the arts.',
    role: 'Frontend developer, team project',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express', 'PostgreSQL'],
    live: 'https://luminary-for-women.vercel.app/',
    code: 'https://github.com/Tabi-Project/Luminary',
    shots: [
      { src: '/l-1.webp', alt: 'Luminary home page titled Celebrating our Women with an illustrated group of women', caption: 'The home page sets the tone: celebratory, but credible.' },
      { src: '/l-2.webp', alt: 'Luminary nomination form beside a four-step verification workflow: submission, outreach and consent, verification, publication', caption: 'Every nomination runs through four steps before a profile goes live.' },
      { src: '/l-3.webp', alt: 'Luminary news feed with field, region and time filters, story cards and a weekly roundup', caption: 'The news feed, filtered by field, region and time, with a weekly roundup.' },
    ],
    context: 'Built for an International Women\'s Day initiative by Tabî Project and TEE Foundation. Women leading work across Africa and beyond are under-recognised, and existing lists are hard to search or verify.',
    idea: 'Make every profile verifiable: at least one evidence link, an editorial review, consent for third-party nominations and a "last verified" date. On the frontend that means accessible forms, 44 px touch targets and SEO-first pages.',
    outcome: 'Live with a directory, nominations and a news feed. I moved the frontend to Next.js for version 2 and wrote about the migration.',
    description: 'Luminary is a verified directory and news feed celebrating women making global impact. Michael Omonedo worked on the frontend and its Next.js migration.',
  },
  {
    slug: 'audiophile',
    tag: 'V-105',
    title: 'Audiophile',
    summary: 'An e-commerce store for high-end headphones, speakers and earphones, with a cart, checkout and order emails.',
    role: 'Design and build',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Convex', 'Nodemailer'],
    live: 'https://audiophile-store-kyiz.vercel.app/',
    code: 'https://github.com/Rukkyoo/audiophile-store',
    shots: [
      { src: '/ap-1.webp', alt: 'Audiophile home page with a hero for a pair of headphones', caption: 'Product-first pages for a fictional audio brand.' },
      { src: '/ap-2.webp', alt: 'Audiophile product page for YX1 Earphones with price, quantity stepper and add to cart button', caption: 'Add to cart from any product. The cart persists in local storage across visits.' },
      { src: '/ap-3.webp', alt: 'Audiophile checkout with billing and shipping fields and an order summary with totals', caption: 'Checkout validates as you type, totals the order, then saves it to Convex.' },
    ],
    context: 'A full storefront from a design brief: browse by category, add to cart, check out, and get a confirmation that the order actually exists somewhere.',
    idea: 'Keep the cart in React context backed by local storage, and let Convex own orders with unique IDs. Confirmation emails go out through Nodemailer, and a failed email never blocks an order.',
    outcome: 'Live on Vercel with working checkout, stored orders and a confirmation modal that clears the cart.',
    description: 'Audiophile is a responsive e-commerce store for audio gear with cart, checkout and order emails, built with Next.js and Convex by Michael Omonedo.',
  },
];

export const notes = {
  heading: 'Process notes',
  figureCaption: 'Fig. 1. Every interface, drawn as a flow sheet.',
  figure: { in: 'Input (Raw Data)', unit: 'Process', out: 'Output(Something useful)' },
  paragraphs: [
    'I studied chemical engineering, and I am a member of the Nigerian Society of Engineers. That training is about following material through a system: what goes in, what changes it, what has to come out.',
    'Interfaces work the same way. Data comes in, state changes it, and a person has to get something useful out the other end. I draw that flow first, then build it in React and Next.js.',
  ],
  spec: [
    { k: 'Trained as', v: 'Chemical engineer, NSE member' },
    { k: 'Builds with', v: 'React, Next.js, TypeScript, Tailwind CSS, Node.js, Express' },
    { k: 'Also uses', v: 'MongoDB, Firebase, PostgreSQL, Git, Postman, Framer Motion' },
    { k: 'Also studied', v: 'Cloud engineering, AltSchool Africa' },
  ],
};

export type Role = { org: string; role: string; period: string; href?: string };
export type FreelanceSite = { name: string; what: string; href: string; shot: string; alt: string };

export const experience: { heading: string; intro: string; items: Role[]; freelance: FreelanceSite[] } = {
  heading: 'Run log',
  intro: 'Every run so far, most recent first.',
  items: [
    { org: 'Rise Academy (Risevest Technologies)', role: 'Frontend Developer Intern', period: 'Jan 2026 to Dec 2026' },
    { org: 'HNG Internship', role: 'Frontend Engineer Intern', period: 'Oct 2025 to Nov 2025' },
    { org: 'Flexisaf Internship', role: 'Frontend Engineer Intern', period: 'May 2025 to Aug 2025' },
  ],
  freelance: [
    { name: 'Kenwiza', what: 'Site for a music producer', href: 'https://www.kenwiza.com/', shot: '/freelance-kenwiza.webp', alt: 'Kenwiza home page: The producer behind, with a portrait and stats for tracks, artists and streams' },
    { name: 'Xiqlabs', what: 'Site for an independent music company', href: 'https://www.wearexiqlabs.com/', shot: '/freelance-xiqlabs.webp', alt: 'Xiqlabs home page with the headline Behind every great record' },
  ],
};

export type ByProduct = { tag: string; title: string; text: string; media?: { src: string; alt: string; pixel?: boolean }; fmCard?: boolean };

export const fmCard = {
  name: 'Michael Omonedo',
  position: 'Frontend Developer, Nigeria',
  status: 'Available for transfer',
  groups: [
    {
      title: 'Technical',
      attributes: [
        { name: 'React', rating: 16 },
        { name: 'TypeScript', rating: 15 },
        { name: 'Next.js', rating: 15 },
        { name: 'Tailwind CSS', rating: 17 },
        { name: 'Motion', rating: 14 },
        { name: 'Node.js', rating: 12 },
      ],
    },
    {
      title: 'Mental',
      attributes: [
        { name: 'Attention to detail', rating: 17 },
        { name: 'Curiosity', rating: 18 },
        { name: 'Daydreaming', rating: 20 },
      ],
    },
  ],
};

export const byproducts: { heading: string; intro: string; poster: { src: string; alt: string }; items: ByProduct[] } = {
  heading: 'By-products',
  intro: 'Things that came out of the process that nobody asked for.',
  poster: { src: '/fun-facts.avif', alt: 'A blue poster that repeats the words Fun facts, with a light bulb floating above an open hand' },
  items: [
    { tag: 'B-01', title: 'Football Manager veteran', text: 'I lost most of my undergrad evenings to Football Manager. I still read a spreadsheet like a scouting report, so here is mine. Ratings out of 20, entirely self-assessed so you know it’s true, haha.', fmCard: true },
    { tag: 'B-02', title: 'One Time Digital Artist', text: 'The icon next to my name is computer art I made on my first laptop back in 2022.', media: { src: '/art.png', alt: 'Michael\'s 2022 pixel art: blue, grey and lime shapes with a pink ring', pixel: true } },
    { tag: 'B-03', title: 'Rewatches The Office', text: 'My favourite sitcom. I go back to it every so often and it still works.', media: { src: '/the-office.webp', alt: 'Michael Scott from The Office shouting I love it' } },
    { tag: 'B-04', title: 'Daydreamer', text: 'Some of my best ideas show up when I am meant to be doing something else.' },
  ],
};

export type Report = { title: string; kind: string; href: string; cover?: string };

export const reports: { heading: string; intro: string; items: Report[] } = {
  heading: 'Lab reports',
  intro: 'I write up how I built things, mostly on Medium.',
  items: [
    { title: 'Building SampleViz: adding an AI chat system to the connections graph', kind: 'Build notes', href: 'https://medium.com/@michaelomonedo001/sampleviz-ai-chat-system-ecb6b43f7458', cover: '/sv-1.webp' },
    { title: 'Luminary V2: migrating to the Next.js framework', kind: 'Migration', href: 'https://medium.com/@michaelomonedo001/luminary-v2-migrating-to-the-nextjs-framework-41589c497482', cover: '/luminary-logo.webp' },
    { title: 'A case study on Sonnet', kind: 'Case study', href: 'https://medium.com/@michaelomonedo001/a-case-study-on-sonnet-2f7f1a4d92c7', cover: '/sonnet.webp' },
    { title: 'Deploying a static webpage on EC2 instances with automation', kind: 'Cloud, AltSchool', href: 'https://medium.com/@michaelomonedo001/deploying-a-static-webpage-on-ec2-instances-with-automation-my-2nd-semester-cloud-project-with-9c72fbb34b53', cover: '/cloud-altsch.webp' },
  ],
};

export const outlet = {
  heading: 'Say hello there, like General Kenobi.',
  line: 'A role, a project, or a question about any of the above. It lands in my inbox.',
  formHeading: 'Send a message',
  sent: 'Message sent. I will reply to',
};

export const notFound = {
  title: 'Dead leg',
  line: 'This line was capped off. Nothing flows here.',
  back: 'Back to the main line',
};
