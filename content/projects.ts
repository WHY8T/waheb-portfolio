// ADD A PROJECT: copy one entry below, change the fields, save. That's it.
// cat: "biz" = Business websites | "event" = Events | "own" = Personal projects
export type Category = "biz" | "event" | "own";
export type Project = {
  slug: string;
  title: string;
  cat: Category;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  live?: string;
  github?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  callouts?: string[]; // short labels floating around the mockup
  shots?: { desktop?: string; mobile?: string }; // real screenshots, e.g. "/projects/nahda-desktop.png"
};

export const CATEGORIES: Record<Category | "all", string> = {
  all: "All",
  biz: "Business websites",
  event: "Events",
  own: "Personal projects",
};

export const projects: Project[] = [
  {
    slug: "nahda-edu",
    title: "Nahda.Edu",
    cat: "own",
    year: "2025",
    role: "Design and development",
    summary: "A website for students with all the tools they need to study: Pomodoro, AI quizzes from PDFs, XP, streaks and leaderboards.",
    stack: ["Web app", "AI", "Payments", "Android"],
    live: "https://www.nahda-edu.com",
    callouts: ["AI quizzes from PDFs", "XP, levels and streaks", "Arabic, French, English"],
    problem: "Students need a single place to stay focused, organise revision and stay motivated, in their own language and with local payment methods.",
    solution: "A free-to-start platform with a Pomodoro timer, tasks and calendar, an AI quiz generator that turns a course PDF into a practice test, and XP, levels and leaderboards with friends. It runs in Arabic (right to left), French and English, calculates averages with coefficients for Grandes Écoles and universities, installs on a phone, and takes EDAHABIA and CIB payments through Chargily.",
    features: [
      "AI quizzes from PDFs up to 10 MB, with hints and explanations",
      "XP, levels, badges and daily streaks",
      "Friends system and leaderboards",
      "Grade calculator with coefficients",
      "Arabic, French and English with RTL layout",
      "Pro plan paid with EDAHABIA or CIB",
    ],
  },
  {
    slug: "wora",
    title: "Wora",
    cat: "own",
    year: "2026",
    role: "Design and development",
    summary: "An Android app for books: a personal library and a distraction-free reader.",
    stack: ["Android", "TypeScript"],
    live: "https://wora-henna.vercel.app",
    github: "https://github.com/WHY8T/Wora",
    callouts: ["Your library", "Distraction-free reader", "Reading progress"],
  },
  {
    slug: "nexus-automation",
    title: "Nexus Automation",
    cat: "own",
    year: "2026",
    role: "Development",
    summary: "A file organizer built with Python: it sorts messy folders into clean ones automatically, with a simple web interface.",
    stack: ["Python", "Streamlit"],
    live: "https://nexus-automation-a3jjjjr2yds7cfx7dqudnm.streamlit.app",
    github: "https://github.com/WHY8T/nexus-automation",
    callouts: ["Sorts files by type", "Automatic rules", "Live activity log"],
  },
  {
    slug: "houasnia-ahmed-adem",
    title: "Houasnia Ahmed Adem",
    cat: "biz",
    year: "2026",
    role: "Design and development",
    summary: "A portfolio website I built for a designer, to show their work in a clean, editorial way.",
    stack: ["Next.js", "TypeScript"],
    live: "https://houasnia-ahmed-adem.vercel.app",
    github: "https://github.com/WHY8T/my-portfolio",
    callouts: ["Designer portfolio", "Editorial layout", "Mobile first"],
  },
  {
    slug: "casa-beaute",
    title: "Casa Beauté",
    cat: "biz",
    year: "2026",
    role: "Design and development",
    summary: "A website for a business that sells cosmetics products.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://why8t.github.io/casa-beaute/",
    github: "https://github.com/WHY8T/casa-beaute",
    callouts: ["Cosmetics store", "Product showcase", "Soft, elegant look"],
  },
  {
    slug: "bs-sisters-salon",
    title: "The BS Sisters",
    cat: "biz",
    year: "2026",
    role: "Design and development",
    summary: "A website for a salon: it shows the salon’s work and lets clients reserve appointments.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/WHY8T/bs-sisters-salon",
    callouts: ["Gallery of work", "Online reservations", "Mobile booking"],
  },
  {
    slug: "salon-emploi",
    title: "Salon Emploi",
    cat: "event",
    year: "2026",
    role: "Design and development",
    summary: "A website for a job-fair event built around a game: visitors explore a map of the school and find the letters that lead them to a reward.",
    stack: ["JavaScript"],
    github: "https://github.com/WHY8T/salon-emploi",
    callouts: ["Map of the school", "Find the letters", "Unlock the reward"],
  },
  {
    slug: "eic-resumes",
    title: "Job Fair CV Scanner",
    cat: "event",
    year: "2026",
    role: "Design and development",
    summary: "A QR system for the same event: each company got a QR code and an account on the website, and receives the CVs of visitors who scan and are interested.",
    stack: ["QR codes", "Web app", "Cloudflare Workers"],
    live: "https://eic-resumes.eic-jobfair.workers.dev",
    callouts: ["A QR code per company", "Company accounts", "CVs delivered instantly"],
    features: ["Private repository: the code is not public"],
  },
];
