// app/page.tsx
import { DesktopIcon } from '@/components/desktop/DesktopIcon';
import { WindowManager } from '@/components/WindowManager';
import TaskBar from '@/components/desktop/TaskBar';
import HeaderBar from '@/components/desktop/HeaderBar'
import { TASKBAR_HEIGHT } from './lib/constants';
import LayoutShell from '@/components/layouts/LayoutShell';

export default function Page() {
  return <LayoutShell />
}