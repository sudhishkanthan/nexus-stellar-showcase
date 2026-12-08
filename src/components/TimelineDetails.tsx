import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { FadeIn } from './animations/FadeIn';
import { GameDetails } from './GameDetails';

interface TimelineDetailItem {
  id: number;
  title: string;
  date: string;
  slug?: string;
  description?: string;
  coverImage?: string;
}

interface TimelineDetailsProps {
  category: string;
  onBack: () => void;
}

interface TimelineDetailItem {
  id: number;
  title: string;
  description?: string;
  date: string;
}

const timelineDetails: Record<string, TimelineDetailItem[]> = {
  'Office': [
    { id: 1, title: 'FinGlow', date: 'Aug 2025' },
    { id: 2, title: 'Envita', date: 'Dec 2025' },
    { id: 3, title: 'Office Boy Suite', date: 'Apr 2026' }
  ],
  'Powerhouse': [
    { 
      id: 1, 
      title: 'PH Video Suite', 
      description: 'A Powerful video Editing software crafting by 50+ Editors in real time',
      date: 'TBD' 
    },
    { 
      id: 2, 
      title: 'PH Audio Station', 
      description: 'Powerful Audio Programming and DAW software crafting by 20+ Inde musicians in real time',
      date: 'TBD' 
    }
  ],
  'Games': [
    { 
      id: 1, 
      title: 'Duckey', 
      date: 'Jun 2025',
      slug: 'duckey',
      description: 'A heartwarming journey home',
      coverImage: '/images/DuckeyDUCKEY.jpg'
    },
    { 
      id: 2, 
      title: 'Duckey: Reloaded', 
      date: 'Nov 2025',
      slug: 'duckey-reloaded',
      description: 'Enhanced edition with new content',
      coverImage: 'https://placehold.co/800x400/1a1a2e/4ade80?text=Duckey+Reloaded'
    },
    { 
      id: 3, 
      title: 'Kelly Covert', 
      date: 'TBD',
      slug: 'kelly-covert',
      description: 'Stealth action adventure',
      coverImage: 'https://placehold.co/800x400/1a1a2e/4ade80?text=Kelly+Covert'
    }
  ]
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Office':
      return 'from-blue-500 to-blue-700';
    case 'Powerhouse':
      return 'from-purple-500 to-purple-700';
    case 'Games':
      return 'from-green-500 to-green-700';
    default:
      return 'from-gray-500 to-gray-700';
  }
};

export const TimelineDetails: React.FC<TimelineDetailsProps> = ({ category, onBack }) => {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const items = timelineDetails[category] || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const categoryColor = getCategoryColor(category);
  
  const currentItem = items[currentIndex];
  
  // If a game is selected, show its details
  if (selectedGame) {
    const game = timelineDetails['Games']?.find(g => g.slug === selectedGame);
    if (game) {
      return (
        <div className="relative w-full min-h-screen">
          <GameDetails onBack={() => setSelectedGame(null)} />
        </div>
      );
    }
  }

  const nextItem = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevItem = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };
  
  if (items.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-gray-400">No items found for this category</p>
      </div>
    );
  }


  return (
    <div className="relative w-full h-full">
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 z-20 flex items-center text-gray-400 hover:text-white transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Timeline
      </button>

      <FadeIn className="relative z-10 h-full flex flex-col justify-center">
        <div className="w-full max-w-6xl mx-auto px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent">
            {category} Projects
          </h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="h-1 bg-gray-800 rounded-full mb-12 relative">
              <div 
                className={`h-full bg-gradient-to-r ${categoryColor} rounded-full transition-all duration-500 ease-out`}
                style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
              />
            </div>
            
            {/* Current item */}
            <div className="text-center">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8 group cursor-pointer transition-all duration-300"
                onClick={() => category === 'Games' && currentItem.slug && setSelectedGame(currentItem.slug)}
              >
                <div className="bg-gradient-to-br from-gray-800/70 to-gray-900/80 rounded-2xl p-6 backdrop-blur-lg border border-gray-700/50 shadow-2xl hover:shadow-green-500/20 transition-all duration-300 hover:border-green-400/30 hover:scale-[1.02]">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    {currentItem.coverImage && (
                      <div className="w-full md:w-1/2 lg:w-1/3 rounded-xl overflow-hidden border-2 border-gray-700/50 shadow-lg transform transition-transform group-hover:scale-105 bg-gray-900/50">
                        <div className="relative w-full" style={{ paddingBottom: '66.67%' /* 3:2 Aspect Ratio */ }}>
                          <img 
                            src={currentItem.coverImage} 
                            alt={currentItem.title}
                            className="absolute inset-0 w-full h-full object-contain p-2"
                            style={{
                              objectFit: 'contain',
                              objectPosition: 'center',
                              width: '100%',
                              height: '100%'
                            }}
                            loading="lazy"
                          />
                        </div>
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {currentItem.title}
                      </h3>
                      <p className="text-gray-400 mb-4">{currentItem.date}</p>
                      {currentItem.description && (
                        <p className="text-gray-300">
                          {currentItem.description}
                        </p>
                      )}
                      {category === 'Games' && currentItem.slug === 'duckey' && (
                        <button 
                          className="mt-4 text-green-400 hover:text-green-300 flex items-center group"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedGame(currentItem.slug);
                          }}
                        >
                          View Details
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                            className="ml-1 group-hover:translate-x-1 transition-transform"
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Navigation dots */}
              <div className="flex justify-center gap-2 mb-8">
                {items.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex 
                        ? `bg-gradient-to-br ${categoryColor} scale-125` 
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                    aria-label={`Go to ${items[index].title}`}
                  />
                ))}
              </div>
              
              {/* Navigation buttons */}
              <div className="flex justify-center gap-4">
                <button
                  onClick={prevItem}
                  className="p-2 rounded-full bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50 transition-colors"
                  aria-label="Previous"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                <button
                  onClick={nextItem}
                  className="p-2 rounded-full bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50 transition-colors"
                  aria-label="Next"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};
