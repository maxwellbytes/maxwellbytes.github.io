'use client';
import { resumeData } from '@/components/apps/resume/ResumeData'
import { resume } from 'react-dom/server';
// TODO: use the data for the rest instead of just for skills

export default function ResumeDesktop() {
  return (
    <>
    <div className="text-text m-3 mr-6">
        <section className="relative flex flex-row justify-between">
        <section className="flex flex-col flex-start mb-2">
            <h2 className="text-3xl font-bold w-fit pr-1 border-b border-subtext1 mb-2">Maxwell Brown</h2>
            <div className="flex flex-col">
                <div className="flex flex-row gap-2">
                <p>(336) 940-8489</p>
                <p> | </p>
                <a href="https://www.linkedin.com/in/maxwellhbrown/" className="hover:text-accent-main">LinkedIn</a>
                </div>
                <a href="mailto:hello@maxwellbrown.dev" className="hover:text-accent-main">hello@maxwellbrown.com</a>
                
            </div>
            
        </section>
        {/* sticky top-0 right-0 || drawing over resume content might look weird test b4 moving it out of parent section & sticking it to the top */}
        <a href={resumeData.resumeLink} className="cursor-default" target="_blank">
            <button className="cursor-pointer bg-crust border-dashed border-text h-10 w-40">DOWNLOAD</button>
        </a>
        </section>
        {/* <section className="mb-3 text-center grid grid-cols-5">
            <h2 className="text-2xl col-span-5 font-bold mb-2">Maxwell Brown</h2>
                <p className="mr-5">(336) 940-8489</p>
                <p>|</p>
                <p className="mx-5">hello@maxwellbrown.dev</p>
                <p>|</p>
                <a href="https://www.linkedin.com/in/maxwellhbrown/" className="ml-5">LinkedIn</a>
        </section> */}
        <section className="mb-2">
            <h2 className="text-xl font-bold">EXPERIENCE</h2>
            <hr />
            <div className="mt-2 flex justify-between font-bold">
                <h3>Freelance Software Developer</h3>
                <h3>Mar 2026 - Present</h3>
            </div>
            <div className="pl-2 mt-1">
                {/* <div className="flex italic justify-between">
                <h4 className="pl-1 text-md pb-1">RV Rental & Reservation System - Full-Stack Booking Platform (client project)</h4>
                <h4>Apr 2026 - Present</h4>
                </div> */}
                <div className="ml-3 border-l border-text">
                    {/* <p className="text-sm pl-2 mb-2">Next.js, React, TypeScript, Supabase, Tailwind CSS, Vercel, Resend</p> */}
                    <ul className="list-['-'] ml-4 flex flex-col gap mb-3">
                        <li className="pl-2">Designed and deployed a full-stack RV reservation web app using React, Next.js, Tailwind CSS, and TypeScript</li>
                        <li className="pl-2">Built real-time availability sync with Supabase so reserved dates update instantly across the calendar</li>
                        <li className="pl-2">Implemented transactional email notifications with Resend API and constructed secure webhooks for single-click database state updates via email approval links</li>
                        <li className="pl-2">Configured production environment, custom DNS routing, version control workflows, and automated continuous deployment pipelines using Git, GitHub, and Vercel</li>
                    </ul>
                </div>
            </div>
            <div className="mt-2 flex justify-between font-bold">
                <h3>Data Annotation Contractor</h3>
                <h3>Apr 2024 - Present</h3>
            </div>
            <div className="pl-2 mt-1">
                <div className="ml-3 border-l border-text">
                    <ul className="list-['-'] ml-4 flex flex-col gap mb-3">
                        <li className="pl-2">Evaluated AI-generated code in JavaScript, GDScript, HTML, and Java, running outputs to verify behavior and identifying logic errors and correctness issues</li>
                        <li className="pl-2">Wrote system prompts (XML and TSX) and authored JSON tool definitions to guide model behavior in tool-using conversations, then reviewed and debugged the results</li>
                    </ul>
                </div>
            </div>
        </section>
        <section className="mb-2">
            <h2 className="text-xl mt-4 font-bold">PROJECTS</h2>
            <hr />
            <h3 className="font-bold mt-2">Interactive Desktop-Style Portfolio</h3>
            <p className="text-sm mb-2">React, TypeScript, Tailwind CSS, react-draggable, GitHub Pages</p>
            <div className="pl-2 mt-1">
                <div className="border-l border-text">
                
                <ul className="list-['-'] ml-4 flex flex-col gap mb-3">
                    <li className="pl-2">Built a multi-window desktop interface powered by a custom reducer-driven state management pattern to handle window instances, positions, and operational states</li>
                    <li className="pl-2">Developed dynamic window controls including drag-and-drop movement, resizing, minimizing/maximizing, and focus stacking using z-index logic</li>
                    <li className="pl-2">Utilized modular component design and Tailwind CSS utility classes to deliver a responsive user experience deployed via GitHub Pages</li>
                </ul>
                </div>
            </div>
        </section>
        <section className="mb-2">
            <h2 className="text-lg font-bold">EDUCATION</h2>
            <hr />
            <div className="mt-2 flex justify-between">
                <h3 className="font-bold">Bachelor of Science - Computer Science</h3>
                <h3>Dec 2025</h3>
            </div>
            <p>Appalachian State University - GPA: 3.48 - Data Science Certificate</p>
        </section>
        <section className="mb-2">
            <h2 className="text-lg font-bold">SKILLS</h2>
            <hr />
            {/* 
            TODO: format this better when I'm not so tired
            
            <div className="mt-4 flex flex-row justify-between">
            <div className="flex flex-col text-center">
            <h4 className="font-bold">Languages:</h4>
            <div className="grid gap-4x text-center grid-cols-2">
                {resumeData.languageSkills?.skills.map((skill) => (
                    <p key={skill}>{skill}</p>
                ))}
                </div>
            </div>
            <div className="flex flex-col text-center">
            <h4 className="font-bold">Frameworks & Libraries</h4>
                {resumeData.frameworkSkills?.skills.map((skill) => (
                    <p key={skill}>{skill}</p>
                ))}
            </div>
            <div className="flex flex-col text-center">
            <h4 className="font-bold">Tools & Platforms</h4>
                {resumeData.toolSkills?.skills.map((skill) => (
                    <p key={skill}>{skill}</p>
                ))}
            </div>
            </div> */}
            {/* <p className="mt-2 font-bold">Languages & Frameworks:</p>
            <p>TypeScript, JavaScript, React, Next.js, Node.js, Java, C++, Python, SQL, HTML/CSS, Tailwind CSS</p>
            <p className="mt-2 font-bold">Tools & Libraries:</p> 
            <p>Git, MongoDB, Supabase, Vercel, Vitest, Jest, AJAX</p> */}
            <p className="mt-2 font-bold">Used in Projects:</p>
            <p>React, TypeScript, JavaScript, Next.js, Tailwind CSS, HTML/CSS, Git, Supabase, Vercel, GDScript</p>
            <p className="mt-2 font-bold">Coursework & Other Experience:</p> 
            <p>Java, C++, C, Python, SQL, Node.js, MongoDB, Jest</p>
        </section>
    </div>
    </>
  );
}