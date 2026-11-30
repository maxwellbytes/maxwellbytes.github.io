'use client';
import { useState, useEffect } from 'react';
import { roadmap } from '@/components/apps/settings/SettingsData';
import { ThemeSwitcher } from '@/components/hooks/themeSwitcher';


export default function SettingsMobile() {
    //const [theme, setTheme] = useState('dark_blue')

    // useEffect(() => {
    //     if (theme) {
    //         document.documentElement.setAttribute('data-theme', theme)
    //     }
    // }, [theme]);

    return(
        <div className="flex flex-col text-text">
            <h2 className="text-2xl bold border-b mb-2">About</h2>
            <p className="mb-2">This site is a passion project I have been working on for a year now. This is the third iteration of the site, which is why it is still under construction. While I was using basic HTML/Tailwind CSS/JavaScript for the first two iterations, the current version now uses react. I'm hoping this will allow me to implement more complex features in the future.</p>
            <p>If you have any major issue with this site, find any bugs, have any questions, or just want to chat, please email me at <a className="text-accent-main" href="mailto:hello@maxwellbrown.dev">hello@maxwellbrown.dev</a></p>
            <h2 className="text-2xl bold border-b mb-2 mt-4">Color Scheme:</h2>
            <ThemeSwitcher />
            <p className="text-xl mt-3"><strong>Color Palette:</strong> Catppuccin</p>
            <h2 className="text-2xl bold border-b mb-2 mt-4">Roadmap:</h2>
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
            <h2 className="text-2xl bold border-b mb-2 mt-4">Credits:</h2>
            {/* <div className="flex flex-row justify-between">
            <p className="text-xl">Color Palette:</p>
            <p className="text-xl">Catppuccin</p>
            </div> */}
            <p className="text-lg">Color Palette: Catpuccin</p>            
        </div>
    )
}