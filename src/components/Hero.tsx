
import React from 'react';
import { Rocket } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      {/* Modern gradient background with glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent"></div>
      </div>
      
      {/* Glowing orb effects */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        <div className="flex items-center justify-center mb-8 animate-fade-in">
          <div className="relative">
            <div className="absolute inset-0 w-16 h-16 bg-cyan-400/30 rounded-full blur-xl animate-pulse"></div>
            <Rocket className="relative w-16 h-16 text-cyan-400 animate-pulse" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent animate-fade-in leading-tight">
          NEXUS PATH STUDIOS
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300/90 mb-12 max-w-3xl mx-auto animate-fade-in leading-relaxed">
          Pioneering the future of software development through innovation, exploration, and cutting-edge technology
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center animate-fade-in">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500/90 to-purple-600/90 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            <span className="relative z-10">Explore Projects</span>
          </button>
          <button className="group relative px-8 py-4 border border-cyan-400/50 rounded-full font-semibold text-cyan-300 hover:text-white transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            <span className="relative z-10">View Timeline</span>
          </button>
        </div>

        {/* Trust indicators with glow */}
        <div className="mt-16 animate-fade-in">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-1 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-4 h-4 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/50"></div>
              ))}
            </div>
            <span className="text-gray-400 text-sm">Trusted by innovative companies</span>
          </div>
        </div>
      </div>
      
      {/* Modern scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400/70 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-gradient-to-b from-cyan-400 to-transparent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
