'use client';

import { useState, useEffect } from 'react';
import { useMediaQuery } from '@/components/hooks/useMediaQuery';
import DesktopLayout from '@/components/layouts/DesktopLayout';
import MobileLayout from '@/components/layouts/MobileLayout';

export default function LayoutShell() {
    const isDesktop = useMediaQuery("(min-width: 1020px)");
    if (isDesktop === null) {
        return <div className="h-dvh w-dvw bg-base" />
    }
    return isDesktop ? <DesktopLayout /> : <MobileLayout />
}