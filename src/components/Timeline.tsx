
import React, { useState } from 'react';
import { Calendar, Star, Rocket, Timer, Gamepad2, Monitor, Music, Video, Briefcase } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    title: "Office Boy Solutions",
    description: "Complete office management and automation solutions",
    date: "Aug 2k25",
    status: "Planning",
    progress: 25,
    color: "from-gray-600 to-gray-800",
    projects: [
      { name: "Finglow", date: "Aug2k25", status: "Development" },
      { name: "Taskmaster", date: "Dec2k25", status: "Planning" },
      { name: "Office Boy Suite", date: "Apr2k26", status: "Concept" }
    ]
  },
  {
    id: 2,
    title: "The Nexus PowerHouse Solutions",
    description: "Advanced multimedia and content creation platform",
    date: "TBD",
    status: "In Development",
    progress: 60,
    color: "from-slate-600 to-slate-800",
    projects: [
      { name: "PH Video Suite", date: "TBD", status: "Development" },
      { name: "PH Audio Station", date: "TBD", status: "Beta" }
    ],
    category: "Video Editing and DAW"
  },
  {
    id: 3,
    title: "Games Division",
    description: "Interactive entertainment and gaming experiences",
    date: "Jun 2k25",
    status: "Active Development",
    progress: 45,
    color: "from-zinc-600 to-zinc-800",
    projects: [
      { name: "Duckey", date: "Jun2k25", status: "Alpha" },
      { name: "Duckey: Reloaded", date: "Nov2k25", status: "Development" },
      { name: "Kelly Covert", date: "TBD", status: "Concept" }
    ]
  }
];

export const Timeline = () => {
  const [activeProject, setActiveProject] = useState(0);

  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Briefcase className="w-6 h-6 text-white" />;
      case 1: return <Video className="w-6 h-6 text-white" />;
      case 2: return <Gamepad2 className="w-6 h-6 text-white" />;
      default: return <Star className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section className="py-20 px-6 relative bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-300 to-gray-500 bg-clip-text text-transparent">
            Applications and Game Development
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-4">
            Plan management
          </p>
          <div className="w-32 h-8 bg-gradient-to-r from-cyan-800 to-blue-900 rounded mx-auto flex items-center justify-center">
            <span className="text-white text-sm font-semibold">Nexus Path Studios</span>
          </div>
        </div>

        <div className="space-y-12">
          {timelineData.map((division, index) => (
            <div
              key={division.id}
              className="relative"
              onMouseEnter={() => setActiveProject(index)}
            >
              {/* Division Header */}
              <div className="flex items-center justify-center mb-8">
                <div className={`group relative p-6 rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900/80 to-black/60 backdrop-blur-sm hover:border-gray-600 transition-all duration-500 transform hover:scale-105 ${
                  activeProject === index ? 'scale-105 border-gray-600 shadow-lg shadow-gray-700/20' : ''
                }`}>
                  <div className="flex items-center mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${division.color} mr-4`}>
                      {getIcon(index)}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-200">{division.title}</h3>
                      <p className="text-gray-400 font-semibold">{division.date}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4">{division.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${division.color} text-white`}>
                      {division.status}
                    </span>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-gray-800 rounded-full mr-2">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${division.color}`}
                          style={{ width: `${division.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500">{division.progress}%</span>
                    </div>
                  </div>

                  {division.category && (
                    <div className="border-t border-gray-700 pt-3 mt-3">
                      <p className="text-gray-400 text-sm">{division.category}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Projects Timeline */}
              <div className="relative">
                <div className="flex justify-center space-x-8 flex-wrap">
                  {division.projects.map((project, projectIndex) => (
                    <div key={projectIndex} className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full mb-2"></div>
                      <div className="text-center">
                        <div className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 mb-2 hover:border-gray-600 transition-colors">
                          <h4 className="text-gray-200 font-semibold text-sm">{project.name}</h4>
                        </div>
                        <p className="text-gray-500 text-xs">{project.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Connection Lines */}
                <div className="absolute top-1.5 left-1/2 transform -translate-x-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-700 to-transparent -z-10"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Dotted separator line */}
        <div className="w-full border-t border-dashed border-gray-700 my-12"></div>
        
        {/* Bottom section note */}
        <div className="text-center">
          <p className="text-gray-500 text-sm">Nexus Path Studios - Pioneering the Future</p>
        </div>
      </div>
    </section>
  );
};
