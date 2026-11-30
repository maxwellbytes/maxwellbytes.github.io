'use client';
import { useState } from 'react';
import { ThemeSwitcher } from '@/components/hooks/themeSwitcher';
import { roadmap } from '@/components/apps/settings/SettingsData';
import { useTheme } from '@/components/hooks/themeManager';
// import GithubIcon from '@/GitHub_Invertocat_White_Clearspace.svg';

type SettingsTab = 'about' | 'theme' | 'roadmap' | 'credits'

export default function SettingsDesktop() {
  const [currTab, setCurrTab] = useState<SettingsTab>('about')
  //const {theme, setTheme} = useTheme()
  
  return (
    <>
    <div className="text-text">
    <div className="sticky top-0 flex flex-row text-center font-bold">
      <button
      className={`px-6 py-2 flex-1 ${currTab === 'about' ? 'bg-base' : 'bg-mantle hover:cursor-pointer'} ${currTab === 'about' ? 'ring-t-4 ring-inset ring-sky' : '' }`}
      onClick={() => {setCurrTab('about')}}>
        About the Site
      </button>
      <button
      className={`px-6 py-2 flex-1 ${currTab === 'theme' ? 'bg-base' : 'bg-mantle hover:cursor-pointer'}`}
      onClick={() => {setCurrTab('theme')}}>
        Theme
      </button>
      <button
      className={`px-6 py-2 flex-1 ${currTab === 'roadmap' ? 'bg-base' : 'bg-mantle hover:cursor-pointer'}`}
      onClick={() => {setCurrTab('roadmap')}}>
        Roadmap
      </button>
      {/* <button
      className={`px-6 py-2 flex-1 ${currTab === 'credits' ? 'bg-base' : 'bg-mantle hover:cursor-pointer'}`}
      onClick={() => {setCurrTab('credits')}}>
        Credits
      </button> */}
    </div>
    <div className="p-3 m-2">
    <section>
      {currTab === 'about' && (
        <>
          <p className=" mb-4">This site is a passion project I have been working on for a year now. This is the third iteration of the site, which is why it is still under construction. While I was using basic HTML/Tailwind CSS/JavaScript for the first two iterations, the current version now uses react. I'm hoping this will allow me to implement more complex features in the future.</p>
          <p className=" mb-4">If you have any major issue with this site, find any bugs, have any questions, or just want to chat, please email me at <a className="hover:text-accent-main" href="mailto:hello@maxwellbrown.dev">hello@maxwellbrown.dev</a></p>
          
          <h2 className="text-xl">Tech Stack:</h2>
          <div className="flex gap-3 flex-row">
            <figure className="w-30 flex flex-col items-center">
              <img className="w-full" src="/skills/react.svg" alt="React logo" />
              <figcaption>React</figcaption>
            </figure>
            <figure className="w-30 flex flex-col items-center">
              <img className="w-full" src="/skills/typescript.svg" alt="TypeScript logo" />
              <figcaption className="text-md">TypeScript</figcaption>
            </figure>
            {/* <figure className="w-20 flex flex-col items-center">
              <img className="w-full" src="/skills/tsx.svg" alt="Unofficial logo for TSX" />
              <figcaption>TypeScript XML</figcaption>
              esling, githubpages
            </figure> */}
           <figure className="w-30 flex flex-col items-center">
              <img className="w-full" src="/skills/tailwind.svg" alt="Tailwind CSS logo" />
              <figcaption>Tailwind CSS</figcaption>
            </figure>
            <figure className="w-30 flex flex-col items-center">
              <img className="w-full" src="/skills/nextjs.svg" alt="Next.js logo" />
              <figcaption>Next.js</figcaption>
            </figure>
            <figure className="w-30 flex flex-col items-center">
              {/* change this to be dynamic once I fix the color themes */}
              <img className="w-full" src="/skills/github.svg" alt="HTML logo" />
              {/* <GithubIcon /> */}
              <figcaption>GitHub Pages</figcaption>
            </figure>
          </div>
        </>
      )}
    </section>
    <section>
      {currTab === 'theme' && (
        <>
          <ThemeSwitcher />
          <p className="text-xl mt-3"><strong>Color Palette:</strong> Catppuccin</p>
        </>
      )}
    </section>
    <section className="">
      {currTab === 'roadmap' && (
        <>
          <h2 className="text-2xl bold border-b mb-2">Roadmap:</h2>
            <div>
                <h3 className="text-lg">Features in Progress:</h3>
                <ul className="list-['-'] ml-4 gap-2">
                    {roadmap.inProgress.map((feature, index) => (
                        <li className="pl-2" key={index}>{feature}</li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-lg mt-2">Planned Features:</h3>
                <ul className="list-['-'] ml-4 gap-2">
                    {roadmap.future.map((feature, index) => (
                        <li className="pl-2" key={index}>{feature}</li>
                    ))}
                </ul>
            </div>
        </>
      )}
    </section>
    {/* <section>
      {currTab === 'credits' && (
        <div>
          <p className="text-xl"><strong>Color Palette:</strong> Catppuccin</p>
        </div>
      )}
    </section> */}
    </div>
    </div>
    </>
  );
}