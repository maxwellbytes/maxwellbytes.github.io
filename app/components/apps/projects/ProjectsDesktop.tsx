'use client'

import { projectData } from '@/components/apps/projects/ProjectsData'

export default function ProjectsDesktop() {
  return (
    <>
    <div className="overflow-y-scroll flex mt-3 flex-col w-full text-text">
      {projectData.map((project) => (
        <div key={project.id} className="mb-4 flex flex-row">
          <img src={project.imageUrl} className="h-80 mx-2 border-4 border-crust"/>
          <div className="w-full pl-2 mr-2">
            {/* center text?? */}
            <div className="mb-2">
            <h2 className="pt-2 text-3xl">{project.title}</h2>
            {/* {project.has_live_link && <a href={project.live_link} className="text-sm italic" target="_blank" rel="noopener noreferrer">Link</a>} */}
            </div>
            <h3 className="text-lg border-b border-text">Tech Stack:
              
              {project.techStack.map((techstack) => (
                <span key={techstack} className="first:pl-1 after:content-[',_'] last:after:content-none">{techstack}</span>
              ))}              
            </h3>
            <p className="my-2">{project.description}</p>
            {project.has_live_link && <button className="text-xl bg-accent-main text-crust rounded px-8 py-2 transition duration-200 ease-in-out hover:bg-accent-main/60 cursor-pointer"><a href={project.live_link} target="_blank" rel="noopener noreferrer">Link</a></button>}
            
            </div>
            
          </div>
      ))}
    </div>
    </>
  );
}