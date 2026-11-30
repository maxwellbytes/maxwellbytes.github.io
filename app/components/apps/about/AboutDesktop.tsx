'use client'

import { useState } from 'react';
import { languages, frameworks, tools } from '@/components/apps/about/AboutData'

type AboutTab = 'bio' | 'skills' /*old*/

/* Blank figure tag setup for any future entries :)
    <figure className="flex flex-col items-center">
      <img src="/skills/.svg" className="min-w-20 min-h-20" alt=" logo" />
      <figcaption></figcaption>
    </figure>
*/

export default function AboutDesktop() {
  const [currTab, setCurrTab] = useState<AboutTab>('bio')

  return (
    <>
    <div className="text-text">
    <div className="sticky top-0 flex flex-row text-center font-bold">
      <button 
      className={`px-6 py-2 grow 
        ${currTab === 'bio' ? 'bg-base' : 'bg-mantle hover:cursor-pointer'}`}
      onClick={() => {setCurrTab('bio')}}>
        Bio
        <div className="mt-2">
        {currTab === 'bio'}
        </div>
      </button>
      
      <button 
      className={`px-6 py-2 grow ${currTab === 'skills' ? 'bg-base' : 'bg-mantle hover:cursor-pointer'}`}
      onClick={() => {setCurrTab('skills')}}>
        Skills
        <div className="mt-2">
        {currTab === 'skills'}
        </div>
      </button>
    </div>
    <section>
      {currTab === 'bio' && (
        <div className="m-3 p-2 flex flex-col gap-3 text-lg">
          <p>
            Hi, I'm Maxwell Brown, a computer science graduate (B.S., Dec 2025) who likes building interactive things for the web. In fact, you're looking at one of them: this portfolio site, built with React, TypeScript, and Tailwind CSS.
          </p>
          <p>
            Alongside my degree, I took on freelance work. I built and deployed a full-stack booking site for a small family business. I've also been working as a contractor for DataAnnotation, evaluating AI-generated code and writing system prompts and tool definitions for tool-using models, which has sharpened how I read, test, and debug code.
          </p>
          <p>
            Outside of work, I make 3D models in Blender and create games in Godot. I'm currently working on a 3D narrative puzzle game. I'm looking for an entry-level developer role on a collaborative team where I can keep building and learning.
          </p>
        </div>
      )}
    </section>
    <section>
      {currTab === 'skills' && (
        <>
        <div className="flex flex-col p-3 gap-4">
          <section>
              <h2 className="text-text text-xl">Languages</h2>
              <div className="grid grid-cols-7 gap-3">
                {languages.map((skill) => (
                  <figure key={skill.iconKey} className="flex flex-col items-center">
                    <img src={`/skills/${skill.iconKey}.svg`} className="w-30 h-30" alt={`${skill.name} logo`} />
                    <figcaption>{skill.name}</figcaption>
                  </figure>
                ))}
              </div>
          </section>
          <section>
              <h2 className="text-text text-xl">Frameworks & Libraries</h2>
              <div className="grid grid-cols-7 gap-3">
                {frameworks.map((skill) => (
                  <figure key={skill.iconKey} className="flex flex-col items-center">
                    <img src={`/skills/${skill.iconKey}.svg`} className="w-30 h-30" alt={`${skill.name} logo`} />
                    <figcaption>{skill.name}</figcaption>
                  </figure>
                ))}
              </div>
          </section>
          <section>
              <h2 className="text-text text-xl">Tools & Platforms</h2>
              <div className="grid grid-cols-7 gap-3">
                {tools.map((skill) => (
                  <figure key={skill.iconKey} className="flex flex-col items-center">
                    <img src={`/skills/${skill.iconKey}.svg`} className="w-30 h-30" alt={`${skill.name} logo`} />
                    <figcaption>{skill.name}</figcaption>
                  </figure>
                ))}
              </div>
          </section>
        </div>
        </>
      )}
    </section>
    </div>
    </>
  );
}