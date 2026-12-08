
import React from 'react';
import { FadeIn } from './animations/FadeIn';

export const Hero = () => {
  return (
    <section className="relative h-full w-full flex items-center justify-center px-4">
      {/* Subtle glowing orbs */}
      <FadeIn delay={0.1} className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-gray-700/5 to-slate-700/5 rounded-full blur-3xl animate-pulse"></FadeIn>
      <FadeIn delay={0.2} className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-slate-700/5 to-gray-700/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></FadeIn>
      
      <FadeIn delay={0.3} className="relative z-10 text-center w-full max-w-6xl mx-auto">
        <div className="flex items-center justify-center mb-8">
          <img 
            src="/images/logo.png" 
            alt="Nexus Path Studios Logo" 
            className="h-20 md:h-24 transition-transform duration-700 hover:scale-105"
          />
        </div>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto animate-fade-in leading-relaxed">
          Pioneering the future of software development through innovation, exploration, and cutting-edge technology
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center animate-fade-in">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-gray-700/25 border border-gray-600 glow-effect">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10">Explore Projects</span>
          </button>
          <button className="group relative px-8 py-4 border border-gray-500 rounded-full font-semibold text-gray-300 hover:text-white transition-all duration-300 overflow-hidden hover:border-gray-400 glow-effect">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-800/10 to-gray-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10">View Timeline</span>
          </button>
        </div>

        <div className="mt-16 animate-fade-in">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-1 text-gray-500">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-3 h-3 bg-gray-500 rounded-full"></div>
              ))}
            </div>
            <span className="text-gray-500 text-sm">Trusted by innovative companies</span>
          </div>
        </div>
      </FadeIn>
      
      <FadeIn delay={1} className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-gradient-to-b from-gray-400 to-transparent rounded-full mt-2 animate-pulse"></div>
        </div>
      </FadeIn>
    </section>
  );
};
