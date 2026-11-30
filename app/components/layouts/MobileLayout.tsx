'use client';

import { useState } from 'react';
import ResumeMobile from '@/components/apps/resume/ResumeMobile';
import ProjectsMobile from '@/components/apps/projects/ProjectsMobile';
import AboutMobile from '@/components/apps/about/AboutMobile';
import SettingsMobile from '@/components/apps/settings/SettingsMobile';
import { MobileHeaderBar } from '@/components/desktop/HeaderBar';
import { MobileTaskBar } from '@/components/desktop/TaskBar';
import { AppType } from '@/lib/types';
import { ICONS } from '@/lib/icons';

//new type so I don't have to include the welcome window
type MobileApp = Exclude<AppType, "welcome">

const APPS: { type: MobileApp; label: string }[] = [
    { type: 'resume', label: 'Resume' },
    { type: 'projects', label: 'Projects' },
    { type: 'about', label: 'About Me' },
    { type: 'settings', label: 'Settings' },
]


const APP_COMPONENTS: Record<MobileApp, React.ComponentType> = {
    resume: ResumeMobile,
    projects: ProjectsMobile,
    about: AboutMobile,
    settings: SettingsMobile,
};

export default function MobileLayout() {
    const [activeApp, setActiveApp] = useState<MobileApp | null>(null);

    if (activeApp) {
        const ActiveComponent = APP_COMPONENTS[activeApp]
        const Icon = ICONS[activeApp]
        return (
            <div key="app" className="relative h-screen w-screen overflow-y-auto bg-base scrollbar-none">
                <div className="sticky top-0">
                <MobileHeaderBar />
                </div>
                <div className="p-4">
                    <ActiveComponent />
                </div>
                <div className=" text-text sticky inset-x-0 bottom-0 flex items-center gap-3 py-1 pl-4 bg-crust z-10">
                    <button onClick={() => setActiveApp(null)} aria-label="Back to home" className="text-xl">
                    	&lt;&nbsp;Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div key="home" className="relative flex flex-col bg-cover h-screen w-screen overflow-hidden bg-position-[center_top_25%] bg-no-repeat bg-desktop-image ">
        <MobileHeaderBar />
        <div className="h-screen flex flex-col items-center sm:items-start  gap-6">
            {/*change to more flexible grid later maybe*/}
            <div className="flex flex-row justify-between sm:items-start p-6 gap-6 w-full">
            {APPS.map((app) => {
                const Icon = ICONS[app.type];
                return (
                <button
                    key={app.type}
                    onClick={() => setActiveApp(app.type)}
                    className="flex flex-col rounded-lg items-center gap-2 text-accent-main pt-2 pb-1"
                >
                    <Icon size={40} />
                    <span className="text-sm">{app.label}</span>
                </button>
                );
            })}
            </div>
            
        </div>
        {/* leave out for now? just gonna use the back arrow inside apps
        <MobileTaskBar />*/}
        </div>
    )
}
