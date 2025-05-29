
import React from 'react';
import { Rocket } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-black"></div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        <div className="flex items-center justify-center mb-8 animate-fade-in">
          <div className="relative">
            <Rocket className="w-16 h-16 text-cyan-400 animate-pulse" />
            <div className="absolute inset-0 w-16 h-16 bg-cyan-400/20 rounded-full animate-ping"></div>
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in">
          NEXUS PATH STUDIOS
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in">
          Pioneering the future of software development through innovation, exploration, and cutting-edge technology
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-fade-in">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold hover:scale-105 transition-transform duration-300 hover:shadow-lg hover:shadow-cyan-500/25">
            Explore Projects
          </button>
          <button className="px-8 py-4 border border-cyan-400 rounded-full font-semibold hover:bg-cyan-400/10 transition-all duration-300">
            View Timeline
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
