"use client";

import dynamic from 'next/dynamic';

const DynamicHero = dynamic(() => import('@/components/home/hero'), { ssr: false });

export default function ClientHero() {
  return <DynamicHero />;
}
