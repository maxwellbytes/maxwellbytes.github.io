'use client'

import { projectData } from '@/components/apps/projects/ProjectsData'

export default function ProjectsMobile() {
  return (
    <>
    <div className="flex w-full text-text flex-col">
      {projectData.map((project) => (
        <div className="first:mb-3 "key={project.id}>
          {/* find way to differentiate screen size between mobile and dekstop? */}
          <div className="flex flex-col">
            <img src={project.imageUrl} className="w-full border-4 border-crust" alt="" />
            {project.has_live_link && <h2 className="bold text-xl mt-2 mb-1 border-b border-text"><a href={project.live_link} target="_blank" rel="noopener noreferrer">{project.title}🔗</a></h2>}
            {!project.has_live_link && <h2 className="bold text-xl mt-2 mb-1 border-b border-text"><a href={project.live_link} target="_blank" rel="noopener noreferrer">{project.title}</a></h2>}
            {/* <h2 className="bold text-xl mt-2 mb-1 border-b border-text">{project.title}</h2> */}
            <p className="mb-2 text-sm italic">React, TypeScript Tailwind CSS, Next.js</p>
            {/* <div className="flex flex-row">
            {project.techStack.map((techstack) => (
                <p key={techstack} className="after:content-[',_'] last:after:content-none italic text-sm">{techstack}</p>
            ))}
            </div> */}
            <p>{project.description}</p>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}