'use client';
import React from 'react';
import { TASKBAR_HEIGHT, ICON_MAP, SVG_MAP, COLOR_LIST} from '@/lib/constants';
import { ICONS, HomeIcon } from '@/lib/icons';
import { useDesktop } from '@/context/DesktopContext';
//import { Window } from '@/components/desktop/Window'; //??
import { AppType } from '@/lib/types';

export default function TaskBar() {
  const { windows, focusedId, focusWindow, minimizeWindow } = useDesktop();
  
  return (
    <>
    <div className="fixed left-1/2 bottom-0 -translate-x-1/2 px-4 mb-2 z-100 rounded-2xl">
      <nav className="flex gap-2 text-text rounded-xl bg-[rgba(24, 24, 37, 0.4)] backdrop-blur-xl" 
      style={{ height: TASKBAR_HEIGHT }}
      >
        {windows.map((w) => {
          //const iconSrc = ICON_MAP[w.appType] ?? ICON_MAP.welcome;
          const isActive = w.id === focusedId;
          //const svg_html = match_icon(w.appType)
          
          const Icon = ICONS[w.appType];

          return (
            <button key={w.id}
              onClick={() => {
                console.log("working")
                if (w.isMinimized || w.id != focusedId) {
                  focusWindow(w.id)
                } else {
                  minimizeWindow(w.id)
                }
              }}
        className={`flex h-full w-12 items-center justify-center rounded-lg transition
                ${isActive ? 'transition duration-150 ease-in bg-accent-secondary/15 hover:bg-accent-secondary/30' : 'transition duration-200 ease-in bg-transparent hover:bg-accent-main/10'}
                ${isActive ? 'text-accent-secondary' : 'text-accent-main'}`}
              //title={w.title}
              //{SVG_MAP["welcome"]}
              //<img src={iconSrc} />
              //${isActive ? 'bg-lavender/15' : 'bg-transparent hover:bg-lavender/15'} //in className tag from above
              //${isActive ? 'text-red' : 'text-teal'} hover:text-peach`}
            >
              <Icon size={40} />
              
            </button>
          );
        })}
      </nav>
      </div>
    </>
  );
}

export function MobileTaskBar() {
  return (
    <>
    
        <div className="bg-crust text-text flex w-full px-4 py-1">
          <p>&lt;</p>
          {/* <HomeIcon className="text-text" />*/}
        </div>
    </>
  )
}
