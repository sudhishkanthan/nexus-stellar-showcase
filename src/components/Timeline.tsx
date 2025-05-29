
import React, { useState } from 'react';
import { Calendar, Star, Rocket, Timer } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    title: "Quantum Navigator",
    description: "Revolutionary AI-powered navigation system for space exploration",
    date: "Q2 2024",
    status: "In Development",
    progress: 75,
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: 2,
    title: "Stellar Network",
    description: "Decentralized communication platform for interplanetary colonies",
    date: "Q3 2024",
    status: "Beta Testing",
    progress: 90,
    color: "from-purple-500 to-pink-600"
  },
  {
    id: 3,
    title: "Cosmos Engine",
    description: "Next-generation 3D rendering engine for immersive space simulations",
    date: "Q4 2024",
    status: "Design Phase",
    progress: 45,
    color: "from-green-500 to-emerald-600"
  },
  {
    id: 4,
    title: "Void Protocol",
    description: "Advanced security framework for deep space data transmission",
    date: "Q1 2025",
    status: "Concept",
    progress: 20,
    color: "from-orange-500 to-red-600"
  }
];

export const Timeline = () => {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Mission Timeline
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our journey through the cosmos of innovation, charting the course for tomorrow's breakthroughs
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400"></div>

          {timelineData.map((project, index) => (
            <div
              key={project.id}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
              onMouseEnter={() => setActiveProject(index)}
            >
              {/* Timeline Node */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${project.color} shadow-lg shadow-cyan-500/50 animate-pulse`}></div>
                <div className="absolute inset-0 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 animate-ping"></div>
              </div>

              {/* Project Card */}
              <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                <div className={`group relative p-6 rounded-2xl border border-gray-700 bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 ${
                  activeProject === index ? 'scale-105 border-cyan-400/50 shadow-xl shadow-cyan-500/20' : ''
                }`}>
                  <div className="flex items-center mb-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${project.color} mr-4`}>
                      {index === 0 && <Rocket className="w-6 h-6 text-white" />}
                      {index === 1 && <Star className="w-6 h-6 text-white" />}
                      {index === 2 && <Timer className="w-6 h-6 text-white" />}
                      {index === 3 && <Calendar className="w-6 h-6 text-white" />}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                      <p className="text-cyan-400 font-semibold">{project.date}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${project.color} text-white`}>
                      {project.status}
                    </span>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-gray-700 rounded-full mr-2">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${project.color}`}
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-400">{project.progress}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
