'use client';
import { resumeData } from '@/components/apps/resume/ResumeData';
// not too different functionally from desktop version? so todo either merge this with desktop or add additional functionality

export default function ResumeDesktop() {
    return (
        <>
        <div className="text-text">
            <section className="flex flex-row justify-between">
                <section className="flex flex-col flex-start mb-2">
                    <h2 className="text-3xl font-bold w-fit pr-1 border-b border-subtext1 mb-2">Maxwell Brown</h2>
                    <div className="flex flex-col">
                        <div className="flex flex-row gap-2">
                        <p>(336) 940-8489</p>
                        <p> | </p>
                        <a href="https://www.linkedin.com/in/maxwellhbrown/">LinkedIn</a>
                        </div>
                        <a href="mailto:hello@maxwellbrown.dev">hello@maxwellbrown.com</a>
                    </div>
                </section>
                
                <a href={resumeData.resumeLink} target="_blank">
                    <button className=" bg-crust rounded cursor-pointer h-10 w-30 transition duration-200 ease-in-out hover:bg-black">DOWNLOAD</button>
                </a>
            </section>
            <section className="mb-2">
            <h2 className="text-xl font-bold">EXPERIENCE</h2>
            <hr />
            <div className="mt-2 flex justify-between font-bold items-baseline">
                <h3>Freelance Software Developer</h3>
                <h3 className="text-sm">Apr 2026 - Present</h3>
            </div>
            <div className="pl-2 mt-1">
                <div className="ml-3 mt-2 border-l border-text">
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
            {/*put react-draggable back??*/}
            <p className="text-sm mb-2">React, Typescript, Tailwind CSS, Github Pages</p>
            <div className="pl-2 m-1">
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
            <h4 className="mt-2 font-bold">Bachelor of Science - Computer Science</h4>
            <h4 className="font-sm pb-1 italic">Appalachian State University</h4>
            <div className="ml-4 border-l border-text">
            <ul className="list-['-'] ml-4 flex flex-col gap mb-3">
                <li className="pl-2">3.48 GPA</li>
                <li className="pl-2">Graduated December 2025</li>
                <li className="pl-2">Also received a Data Science Certificate</li>
            </ul>
            </div>
        </section>
        <section>
            <h2 className="text-lg font-bold">SKILLS</h2>
            <hr />
            <p className="mt-2 font-bold">Used in Projects:</p>
            <p>React, TypeScript, JavaScript, Next.js, Tailwind CSS, HTML/CSS, Git, Supabase, Vercel, GDScript</p>
            <p className="mt-2 font-bold">Coursework & Other Experience:</p> 
            <p>Java, C++, C, Python, SQL, Node.js, MongoDB, Jest</p>
        </section>
        </div>
        </>
    )
}