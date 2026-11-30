import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean | null {
    //const [matches, setMatches] = useState(false);
    //const [hasMounted, setHasMounted] = useState(false);
    const [matches, setMatches] = useState<boolean | null>(null)

    useEffect(() => {
        //setHasMounted(true);
        const mediaQuery = window.matchMedia(query);
        setMatches(mediaQuery.matches);
        
        const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
        mediaQuery.addEventListener("change", handler);
        return () => mediaQuery.removeEventListener("change", handler)
        // const handler = (e: MediaQueryListEvent) =>
        //     setMatches(e.matches);
        //     mediaQuery.addEventListener("change", handler);
        //     return () => mediaQuery.removeEventListener("change", handler);
    }, [query]);

    //avoids hydration mismatch by returning false until mounted on client
    //return hasMounted ? matches : false
    //caused mobile view to flash when loading desktop view due to returning false until mounted

    return matches;
}