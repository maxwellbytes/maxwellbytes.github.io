//update bullets before implementing this for more than just skills section

// export interface Resume {
//   id: string,
//   name: string,
//   phoneNumber: string,
//   email: string,
//   linkedIn: string,
//   summary: string,
//   experience: string,
// }

//TODO: update this with my new resume info once I setup the desktop/mobile versions to actually use this data file. I'm just too tired today I will do it later - 11/30/2026

export const resumeData = { 
  name: "Maxwell Brown",
  phoneNumber: "(336) 940-8489",
  email: "hello@maxwellbrown.dev",
  linkedIn: "https://www.linkedin.com/in/maxwellhbrown/",
  summary: "Computer Science graduate (B.S., Dec 2025) focused on software development. Built and deployed a full-stack reservation app for a client using React, Next.js, and TypeScript, plus an interactive OS-style portfolio. Experienced reading, debugging, and evaluating code in multiple coding languages.",
  experience: [
    { 
      title: "RV Rental & Reservation System - Full-Stack Booking Platform (client project)",
      techStack: "Next.js, React, TypeScript, Supabase, Tailwind CSS, Vercel, Resend",
      bullets: [
        "Built and shipped a full-stack booking platform for a small rental business, including a real-time availability calendar and automated email inquiry system",
        "Designed backend logic for secure data handling and used Supabase to track and manage reservations",
        "Integrated the Resend API to automate booking confirmation and host alert notifications, reducing manual follow-up"
      ]
    },
    { 
      title: "Contract Software Engineer - Remote, Multiple Clients", 
      techStack: "TypeScript, Java, WSL/Linux, JavaScript, HTML/CSS",
      bullets: [
        "Implemented and validated features and bug fixes in production open-source library codebases (e.g., Zod), matching existing architecture and error-reporting conventions",
        "Authored and verified example API calls and responses to confirm correct request/response behavior across real-world workflows" ]
    }
  ],
  projects: [
    {
      title: "Interactive Desktop-Style Portofolio",
      techStack: "React, TypeScript, Tailwind CSS, react-draggable, Github Pages",
      bullets: [
        "Built a centralized, reducer-driven window management system handling window lifecycle (e.g., open, close, minimize, move) with immutable state updates",
        "Implemented z-index-based focus logic that promotes the active window on interaction and reuses existing instances instead of duplicating windows per app",
        "Built drag interactions with react-draggable, constraining movement to the parent container and preserving/restoring prior bounds minimizing/maximizing windows"
      ]
    }
  ],
  languageSkills: {
    id: "language_skills",
    skills: ["TypeScript", "JavaScript", "Java", "C++", "Python", "HTML", "CSS"]
  },
  frameworkSkills: { 
    id: "framework_skills",
    skills: ["React", "Tailwind CSS", "Next.js", "Node.js"]
  },
  toolSkills: {
    id: "tool_skills",
    skills: ["Git", "GitHub", "MongoDB"]
  },
  resumeLink: "MaxwellBrownResume.pdf"
}