import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Cpu, Gamepad2, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface TimelineItem {
  id: number;
  title: string;
  description: string;
  date: string;
  status: string;
  color: string;
  category: string;
}

// Helper function to convert title to URL slug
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
    color: "from-gray-700 to-gray-900",
    category: "Office"
  },
  {
    id: 2,
    title: "The Nexus PowerHouse Solutions",
    description: "Advanced multimedia and content creation platform",
    date: "TBD",
    status: "In Development",
    color: "from-slate-700 to-slate-900",
    category: "Multimedia"
  },
  {
    id: 3,
    title: "Games Division",
    description: "Interactive entertainment and gaming experiences",
    date: "Jun 2025",
    status: "Active Development",
    color: "from-zinc-700 to-zinc-900",
    category: "Games"
  }
];

export const Timeline: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Office":
        return <Briefcase className="w-6 h-6 text-gray-300" />;
      case "Multimedia":
        return <Cpu className="w-6 h-6 text-gray-300" />;
      case "Games":
        return <Gamepad2 className="w-6 h-6 text-gray-300" />;
      default:
        return <Zap className="w-6 h-6 text-gray-300" />;
    }
  };

  return (
    <motion.section 
      id="timeline" 
      className="py-20 px-6 relative bg-gradient-to-b from-gray-950 via-slate-900 to-gray-900 text-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Our Stellar Journey
        </motion.h2>

        <motion.div 
          className="relative w-full flex justify-center items-center py-12"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div 
            className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-sky-500/30 z-0" 
            style={{ transform: 'translateY(-50%)' }}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          <div className="flex justify-between items-start relative z-10 w-full px-4">
            <motion.div 
              className="flex flex-row items-start relative z-10 w-full px-4"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {timelineData.map((item, index) => (
                <motion.article
                  key={item.id}
                  className="flex flex-col items-center w-1/3 px-2"
                  variants={itemVariant}
                  initial="hidden"
                  animate="show"
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <div 
                    className={`w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center bg-gradient-to-br ${item.color} z-20 transition-transform duration-300 ${hoveredItem === index ? 'scale-110' : ''}`}
                  >
                    {getCategoryIcon(item.category)}
                  </div>

                  <div 
                    className={`mt-6 p-6 rounded-xl shadow-lg w-full transition-all duration-300 ${hoveredItem === index ? 'transform -translate-y-2' : ''}`}
                    style={{
                      background: item.color 
                        ? `linear-gradient(135deg, ${(item.color.split(' ')[0] || 'from-gray-700').replace('from-', '')}, ${(item.color.split(' ')[2] || 'to-gray-900').replace('to-', '')})`
                        : 'linear-gradient(135deg, #4b5563, #1f2937)'
                    }}
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-200">
                      {item.date} - <span className="font-semibold text-blue-300">{item.status}</span>
                    </p>
                    <p className="text-sm text-gray-100 mt-2">{item.description}</p>
                    <Link 
                      to={`/${titleToSlug(item.title)}`} 
                      className="inline-block mt-4 text-sm font-semibold py-2 px-4 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
