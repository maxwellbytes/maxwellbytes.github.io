'use client';
import { useState, useEffect } from 'react';
import { Theme } from '@/lib/themes';
import { useLocalStorage } from 'usehooks-ts';
import { useTheme } from '@/components/hooks/themeManager'

export function ThemeSwitcher() {
    //const [, setTheme] = useLocalStorage('user_theme','dark_blue')
    
    // function changeTheme(newTheme: string): void {
    //     setTheme(newTheme)
    // }
        //const [theme, setTheme] = useState('dark_blue')
    const {theme, setTheme} = useTheme()

    // useEffect(() => {
    //     if (theme) {
    //         document.documentElement.setAttribute('data-theme', theme)
    //     }
    // }, [theme]);

    //why does button only print a console.log statement once?
    //add color changes to border colors?
    //border border-accent-secondary divide-x-2 divide-accent-secondary
    //move text-text color change to outside?
    //diff dividing nums
    // 15 mins toss 15 mins
    return (
        <div className="flex flex-row gap-2">
        <button className={`cursor-pointer rounded border-2  py-2 grow 
        ${theme === "dark_blue" ? "border-accent-main/80 bg-crust text-accent-main" : "hover:bg-accent-main/20 border-overlay2/40 bg-crust/50 text-text"}
        `} onClick={() => setTheme('dark_blue')}>Dark Blue</button>
        <button className={`cursor-pointer rounded border-2 grow 
            ${theme === "dark_teal" ? "border-accent-main/80 bg-crust text-accent-main" : "border-overlay2/40 bg-crust/50 text-text hover:bg-accent-main/20"}
        `} onClick={() => setTheme('dark_teal')}>Dark Teal</button>
        <button className={`cursor-pointer rounded border-2 grow 
            ${theme === "light_blue" ? "border-accent-main/80 bg-crust text-accent-main" : "border-overlay2/40 hover:bg-accent-main/20 bg-crust/50 text-text"}
        `} onClick={() => setTheme('light_blue')}>Light Blue</button>
        <button className={`cursor-pointer rounded border-2 grow 
            ${theme === "light_teal" ? "border-accent-main/80 bg-crust text-accent-main" : "hover:bg-accent-main/20 border-overlay2/40  bg-crust/50 text-text"}
        `} onClick={() => setTheme('light_teal')}>Light Teal</button>
        </div>
    )
}