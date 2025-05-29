
import React from 'react';
import { Hero } from '@/components/Hero';
import { Timeline } from '@/components/Timeline';
import { Projects } from '@/components/Projects';
import { ParticleBackground } from '@/components/ParticleBackground';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-slate-900 text-white relative overflow-hidden">
      <ParticleBackground />
      <Hero />
      <Timeline />
      <Projects />
    </div>
  );
};

export default Index;
