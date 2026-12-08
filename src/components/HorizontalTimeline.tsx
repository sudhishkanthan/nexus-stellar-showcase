import React, { useState, useEffect } from 'react';
import { Briefcase, Cpu, Gamepad2, Zap, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from './animations/FadeIn';
import { TimelineDetails } from './TimelineDetails';

interface TimelineItem {
  id: number;
  title: string;
  description: string;
  date: string;
  status: string;
  color: string;
  category: string;
}

const titleToSlug = (title: string) => {
  return title.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and');
};

const timelineData: TimelineItem[] = [
  {
    id: 1,
    title: "Office Boy Solutions",
    description: "Complete office management and automation solutions",
    date: "Aug 2025",
    status: "Planning",
    color: "#4f46e5",
    category: "Office"
  },
  {
    id: 2,
    title: "The Nexus PowerHouse",
    description: "Advanced multimedia and content creation platform",
    date: "TBD",
    status: "In Development",
    color: "#8b5cf6",
    category: "Powerhouse"
  },
  {
    id: 3,
    title: "Games Division",
    description: "Interactive entertainment and gaming experiences",
    date: "Jun 2025",
    status: "Active Development",
    color: "#10b981",
    category: "Games"
  }
];

export const HorizontalTimeline = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [viewingCategory, setViewingCategory] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPaused) {
        setCurrentIndex((prev) => (prev + 1) % timelineData.length);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Office":
        return <Briefcase className="w-8 h-8 text-white" />;
      case "Multimedia":
        return <Cpu className="w-8 h-8 text-white" />;
      case "Games":
        return <Gamepad2 className="w-8 h-8 text-white" />;
      default:
        return <Zap className="w-8 h-8 text-white" />;
    }
  };

  if (viewingCategory) {
    return (
      <div className="relative w-full h-full">
        <TimelineDetails 
          category={viewingCategory} 
          onBack={() => setViewingCategory(null)} 
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <FadeIn className="relative z-10 h-full flex flex-col justify-center" delay={0.3}>
        <div className="w-full max-w-6xl mx-auto py-8">
          {/* Timeline line */}
          <div className="relative mb-16">
            <div className="absolute left-0 right-0 h-0.5 bg-gray-800 top-1/2 -translate-y-1/2">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 5, ease: 'linear' }}
                onAnimationComplete={() => {
                  if (!isPaused) {
                    setCurrentIndex((prev) => (prev + 1) % timelineData.length);
                  }
                }}
              />
            </div>

            {/* Timeline indicators */}
            <div className="flex justify-between relative z-10">
              {timelineData.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 flex items-center justify-center ${
                    index === currentIndex ? 'scale-125' : ''
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-white' : 'bg-gray-600'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700">
                  {getCategoryIcon(timelineData[currentIndex].category)}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent">
                  {timelineData[currentIndex].title}
                </h2>
                <p className="text-lg text-center text-gray-400 max-w-3xl mx-auto mb-8">
                  {timelineData[currentIndex].description}
                </p>
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <span className="px-4 py-2 bg-gray-800/50 text-gray-300 rounded-full text-sm">
                    {timelineData[currentIndex].date}
                  </span>
                  <span className="px-4 py-2 bg-gray-800/50 text-gray-300 rounded-full text-sm">
                    {timelineData[currentIndex].status}
                  </span>
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 border border-blue-500/30 rounded-full text-sm">
                    {timelineData[currentIndex].category}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setViewingCategory(timelineData[currentIndex].category)}
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full hover:opacity-90 transition-opacity"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-gray-700/50 text-white rounded-full hover:bg-gray-600/50 transition-colors"
                  >
                    {isPaused ? 'Resume Auto-scroll' : 'Pause Auto-scroll'}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </FadeIn>
    </div>
  );
};
