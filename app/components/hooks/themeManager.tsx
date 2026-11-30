'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { Theme } from '@/lib/types';

const ThemeContext = createContext<{ theme: Theme; setTheme: (t: Theme) => void } | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("dark_blue");

    useEffect(() => {
        const current = document.documentElement.getAttribute("data-theme") as Theme | null
        if (current) setThemeState(current);
    }, []);

    const setTheme = (t: Theme) => {
        setThemeState(t)
        document.documentElement.setAttribute("data-theme", t)
        try { localStorage.setItem("theme", t); } catch {}
    }
    return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error("useTheme must be used inside ThemeProvider")
    return ctx
}

// // components/hooks/ThemeManager.tsx
// 'use client';
// import { useEffect } from "react";
// import { useLocalStorage } from "usehooks-ts";

// export function ThemeManager() {
//     const [theme] = useLocalStorage('user-theme', 'dark_blue'); //reads same key as OG switcher

//     // from OG theme switcher. moved here so theme choice stays on reload even before opening settings app
//     useEffect(() => {
//         if (theme) {
//             document.documentElement.setAttribute('data-theme', theme)
//             console.log('setting')
//         }
//     }, [theme]);
//     return null;
// }