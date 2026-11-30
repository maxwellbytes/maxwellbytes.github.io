'use client';
import { useDesktop } from '@/context/DesktopContext';
import { LocalTime } from '@/components/desktop/LocalTime';
import { BatteryIcon } from '@/lib/icons';

export default function HeaderBar() {
    const currentUCTime = new Date().toISOString()
    return (
        <>
        <div className="bg-crust text-text flex justify-end px-4 py-1">
            
            <LocalTime date={currentUCTime}></LocalTime>
        </div>
        </>
    )
}

export function MobileHeaderBar() {
    const currentUCTime = new Date().toISOString()
    return (
        <>
        <div className="bg-crust text-text flex justify-between px-4 py-1">
            <LocalTime date={currentUCTime}></LocalTime>
            <BatteryIcon className="text-text"/>
        </div>
        </>
    )
}