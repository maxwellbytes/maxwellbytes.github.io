export interface Project {
    index: number;
    id: string;
    has_live_link: boolean;
    live_link?: string;
    title: string;
    description: string;
    techStack: string[];
    imageUrl?: string;
    repoLink?: string;
}

export const projectData: Project[] = [
{
    index: 1,
    id: "desktop_portfolio_site",
    has_live_link: false,
    title: "Desktop-Style Portfolio",
    description: "A portfolio site styled like a desktop OS, with draggable, resizable windows that can be minimized, maximized, and closed. Uses z\u2011index based logic to control window behavior and appearance, and supports multiple color schemes.\nThe mobile version of this site includes a status bar with a clock that updates in real-time along with various apps. More advanced features are in progress for the mobile layout, and the desktop layout currently has the most interactivity.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    repoLink: "https://github.com/maxwellbytes/maxwellbytes.github.io",
    imageUrl: "/projects/desktop_gif.gif",
},
{
    index: 2,
    id: "rv_rental_system",
    has_live_link: true,
    live_link: "https://boonervsite.com",
    title: "RV Rental and Reservation System",
    description: "A full-stack booking platform for a small rental business. Includes a real-time availability calendar and automated email inquiry system. Supabase was used to handle data and track reservations. Resend was used for the automatic host notification email system.",
    techStack: ["React, TypeScript, Next.js, Tailwind CSS, Vercel, Supabase"],
    repoLink: "https://github.com/maxwellbytes/maxwellbytes.github.io",
    imageUrl: "/projects/boonerv_gif.gif",
},
// {
//     index: 2,
//     id: "",
//     title: "",
//     description: "",
//     techStack: [""],
//     liveUrl: "",
//     repoLink: ""
// },
// {
//     index: 3,
//     id: "old_portfolio_site",
//     title: "",
//     description: "",
//     techStack: [""],
//     liveUrl: "",
//     repoLink: ""
// }
  // RV site, school projects??, old site
];

// export const PROJECTS: { name: string; img: string; description: string }[] = [
    
// ]