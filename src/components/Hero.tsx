
import React from 'react';
import { Rocket } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800/20 via-transparent to-transparent"></div>
      </div>
      
      {/* Subtle glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-gray-600/10 to-slate-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-slate-700/10 to-gray-700/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        <div className="flex items-center justify-center mb-8 animate-fade-in">
          <div className="relative">
            <div className="absolute inset-0 w-16 h-16 bg-gray-400/20 rounded-full blur-xl animate-pulse"></div>
            <Rocket className="relative w-16 h-16 text-gray-300 animate-pulse" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent animate-fade-in leading-tight">
          NEXUS PATH STUDIOS
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto animate-fade-in leading-relaxed">
          Pioneering the future of software development through innovation, exploration, and cutting-edge technology
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center animate-fade-in">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-gray-700/25 border border-gray-600">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10">Explore Projects</span>
          </button>
          <button className="group relative px-8 py-4 border border-gray-500 rounded-full font-semibold text-gray-300 hover:text-white transition-all duration-300 overflow-hidden hover:border-gray-400">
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
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-gradient-to-b from-gray-400 to-transparent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
