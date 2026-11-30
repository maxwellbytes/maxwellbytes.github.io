import { languages, frameworks, tools } from '@/components/apps/about/AboutData'

export default function AboutMobile() {
    return (
        <>
        <div className="overflow-scroll text-text">
        <div className=" text-sm p-1">
          <p>
            Hi, I'm Maxwell Brown, a computer science graduate (B.S., Dec 2025) who likes building interactive things for the web. In fact, you're looking at one of them: this portfolio site, built with React, TypeScript, and Tailwind CSS.
          </p>
          <br />
          <p>
            Alongside my degree, I took on freelance work. I built and deployed a full-stack booking site for a small family business. I've also been working as a contractor for DataAnnotation, evaluating AI-generated code and writing system prompts and tool definitions for tool-using models, which has sharpened how I read, test, and debug code.
          </p>
          <br />
          <p>
            Outside of work, I make 3D models in Blender and create games in Godot. I'm currently working on a 3D narrative puzzle game. I'm looking for an entry-level developer role on a collaborative team where I can keep building and learning.
          </p>
        </div>
        <h2 className="text-xl my-2 bold border-b border-text">Skills</h2>
            <section className="mb-2 overflow-scroll">
                <h3 className="text-md">Languages</h3>
                <div className="grid grid-cols-4 gap-2">
                    {languages.map((skill) => (
                        <figure key={skill.iconKey} className="flex flex-col items-center">
                            <img src={`/skills/${skill.iconKey}.svg`} className="w-20 h-20" alt={`${skill.name} logo`} />
                            <figcaption className="text-xs">{skill.name}</figcaption>
                        </figure>
                    ))}
                </div>
            </section>
            <section className="mb-2 overflow-scroll">
                <h3 className="text-md">Frameworks & Libraries</h3>
                <div className="grid grid-cols-4 gap-2">
                    {frameworks.map((skill) => (
                        <figure key={skill.iconKey} className="flex flex-col items-center">
                            <img src={`/skills/${skill.iconKey}.svg`} className="w-20 h-20" alt={`${skill.name} logo`} />
                            <figcaption className="text-xs">{skill.name}</figcaption>
                        </figure>
                    ))}
                </div>
            </section>
            <section className="overflow-scroll">
                <h3 className="text-md">Tools & Platforms</h3>
                <div className="grid grid-cols-4 gap-2">
                    {tools.map((skill) => (
                        <figure key={skill.iconKey} className="flex flex-col items-center">
                            <img src={`/skills/${skill.iconKey}.svg`} className="w-20 h-20" alt={`${skill.name} logo`} />
                            <figcaption className="text-xs">{skill.name}</figcaption>
                        </figure>
                    ))}
                </div>
            </section>
        </div>
        </>
    )
}