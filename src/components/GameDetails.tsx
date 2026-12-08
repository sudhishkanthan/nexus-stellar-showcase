import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface GameDetailsProps {
  onBack: () => void;
}

export const GameDetails = ({ onBack }: GameDetailsProps) => {
  return (
    <div className="relative w-full h-full min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white p-4 sm:p-6 overflow-x-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-500/5 via-transparent to-transparent transform rotate-45 animate-pulse" />
      </div>
      <button 
        onClick={onBack}
        className="absolute top-6 left-4 sm:top-8 sm:left-8 z-20 flex items-center bg-gradient-to-r from-green-500/10 to-green-500/5 backdrop-blur-sm border border-green-500/20 text-green-300 hover:text-white hover:border-green-400/40 hover:bg-green-500/20 transition-all duration-300 px-4 py-2 rounded-full group"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Back to Timeline</span>
      </button>

      <div className="relative max-w-6xl mx-auto pt-20 pb-16 px-2 sm:px-4">
        {/* Cover Image with Glossy Overlay */}
        <div className="relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden mb-12 shadow-2xl group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />
          <div 
            className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
            style={{
              backgroundImage: `url('/images/DuckeyDUCKEY.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-transparent z-10" />
          {/* Glossy reflection effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent opacity-30 mix-blend-overlay" />
          
          <div className="relative z-20 h-full flex flex-col justify-end p-6 sm:p-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-green-200 mb-3">
                Duckey
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 font-medium bg-gradient-to-r from-green-300 to-green-100 bg-clip-text text-transparent">
                A heartwarming journey home
              </p>
            </div>
          </div>
        </div>

        {/* Game Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mb-6 text-green-400 flex items-center">
                🐤 Concept Overview
              </h2>
              <p className="text-lg leading-relaxed text-gray-300">
                Ducky is a 2D story-driven video game centered around an emotionally resonant and visually charming adventure. The game follows a small duck who gets separated from its family during a mysterious war. Now lost in a broken world, the duck must find its way back home by solving puzzles, overcoming obstacles, and unlocking a series of doors that lead to its family.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6 text-green-400 flex items-center">
                🌍 Story & Setting
              </h2>
              <p className="text-lg leading-relaxed text-gray-300">
                After a catastrophic war sweeps through the duck's homeland, the protagonist – a young, determined duck – wakes up in a strange and damaged environment. The surroundings are war-torn but full of clues, forgotten places, and hidden memories.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-gray-300">
                The duck begins its journey with a simple mission: find the family. To do that, it must gather 5 to 6 magical keys scattered across different levels. Each key unlocks a symbolic door, representing a step toward home and reunion.
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 sm:space-y-8">
            {/* Glossy Card */}
            <div className="relative bg-gradient-to-br from-gray-800/70 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 shadow-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-green-500/5 via-transparent to-transparent rounded-2xl" />
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4 text-green-400">Game Details</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between pb-2 border-b border-gray-700/50">
                    <span className="text-gray-400">Platform:</span>
                    <span className="text-gray-200">PC, Consoles</span>
                  </li>
                  <li className="flex justify-between py-2 border-b border-gray-700/50">
                    <span className="text-gray-400">Release Date:</span>
                    <span className="text-gray-200">June 2025</span>
                  </li>
                  <li className="flex justify-between py-2 border-b border-gray-700/50">
                    <span className="text-gray-400">Genre:</span>
                    <span className="text-gray-200">Adventure, Puzzle</span>
                  </li>
                  <li className="flex justify-between pt-2">
                    <span className="text-gray-400">Players:</span>
                    <span className="text-gray-200">Single Player</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Glossy Card */}
            <div className="relative bg-gradient-to-br from-gray-800/70 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 shadow-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-green-500/5 via-transparent to-transparent rounded-2xl" />
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4 text-green-400">Features</h3>
                <ul className="space-y-3">
                  <li className="flex items-start group">
                    <span className="text-green-400 mr-3 text-lg">•</span>
                    <span className="text-gray-300 group-hover:text-white transition-colors">Emotional narrative-driven gameplay</span>
                  </li>
                  <li className="flex items-start group">
                    <span className="text-green-400 mr-3 text-lg">•</span>
                    <span className="text-gray-300 group-hover:text-white transition-colors">Challenging environmental puzzles</span>
                  </li>
                  <li className="flex items-start group">
                    <span className="text-green-400 mr-3 text-lg">•</span>
                    <span className="text-gray-300 group-hover:text-white transition-colors">Beautiful hand-drawn 2D art style</span>
                  </li>
                  <li className="flex items-start group">
                    <span className="text-green-400 mr-3 text-lg">•</span>
                    <span className="text-gray-300 group-hover:text-white transition-colors">Atmospheric soundtrack</span>
                  </li>
                  <li className="flex items-start group">
                    <span className="text-green-400 mr-3 text-lg">•</span>
                    <span className="text-gray-300 group-hover:text-white transition-colors">Multiple endings based on player choices</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
