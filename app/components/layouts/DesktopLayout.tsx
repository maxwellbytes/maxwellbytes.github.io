'use client';

import { DesktopIcon } from '@/components/desktop/DesktopIcon';
import { WindowManager } from '@/components/WindowManager';
import TaskBar from '@/components/desktop/TaskBar';
import HeaderBar from '@/components/desktop/HeaderBar'
import { TASKBAR_HEIGHT } from '@/lib/constants';

export default function DesktopLayout() {
return (
    <main className="relative h-screen w-screen overflow-hidden bg-cover bg-center bg-no-repeat bg-desktop-image selection:bg-accent-main selection:text-crust font-jetbrains">
      <HeaderBar />
      <div className="relative z-0 w-full overflow-hidden" style={{ height: `calc(100vh - ${TASKBAR_HEIGHT}px)`}}>
        <div className="p-4 flex flex-col gap-4">
          <DesktopIcon appType="resume" label="Resume" />
          <DesktopIcon appType="projects" label="Projects" />
          <DesktopIcon appType="about" label="About Me" />
          <DesktopIcon appType="settings" label="Settings" />
        </div>
        <WindowManager />
      </div>
      <TaskBar />
    </main>
  );
}