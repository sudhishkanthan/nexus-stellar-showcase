
import React, { useState } from 'react';
import { Briefcase, Video, Gamepad2, Clock, Calendar } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    title: "Office Boy Solutions",
    description: "Complete office management and automation solutions",
    date: "Aug 2025",
    status: "Planning",
    progress: 25,
    color: "from-gray-700 to-gray-900",
    projects: [
      { name: "Finglow", date: "Aug 2025", status: "Development", progress: 40 },
      { name: "Taskmaster", date: "Dec 2025", status: "Planning", progress: 15 },
      { name: "Office Boy Suite", date: "Apr 2026", status: "Concept", progress: 5 }
    ]
  },
  {
    id: 2,
    title: "The Nexus PowerHouse Solutions",
    description: "Advanced multimedia and content creation platform",
    date: "TBD",
    status: "In Development",
    progress: 60,
    color: "from-slate-700 to-slate-900",
    projects: [
      { name: "PH Video Suite", date: "TBD", status: "Development", progress: 70 },
      { name: "PH Audio Station", date: "TBD", status: "Beta", progress: 85 }
    ],
    category: "Video Editing and DAW"
  },
  {
    id: 3,
    title: "Games Division",
    description: "Interactive entertainment and gaming experiences",
    date: "Jun 2025",
    status: "Active Development",
    progress: 45,
    color: "from-zinc-700 to-zinc-900",
    projects: [
      { name: "Duckey", date: "Jun 2025", status: "Alpha", progress: 60 },
      { name: "Duckey: Reloaded", date: "Nov 2025", status: "Development", progress: 30 },
      { name: "Kelly Covert", date: "TBD", status: "Concept", progress: 10 }
    ]
  }
];

export const Timeline = () => {
  const [activeProject, setActiveProject] = useState(0);

  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Briefcase className="w-5 h-5 text-gray-300" />;
      case 1: return <Video className="w-5 h-5 text-gray-300" />;
      case 2: return <Gamepad2 className="w-5 h-5 text-gray-300" />;
      default: return <Clock className="w-5 h-5 text-gray-300" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Development': return 'bg-blue-900/30 text-blue-300 border-blue-700';
      case 'Alpha': case 'Beta': return 'bg-green-900/30 text-green-300 border-green-700';
      case 'Planning': case 'Concept': return 'bg-yellow-900/30 text-yellow-300 border-yellow-700';
      case 'Active Development': case 'In Development': return 'bg-purple-900/30 text-purple-300 border-purple-700';
      default: return 'bg-gray-900/30 text-gray-300 border-gray-700';
    }
  };

  return (
    <section className="py-20 px-6 relative bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent">
            Development Timeline
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-6">
            Strategic roadmap and project development phases
          </p>
          <div className="w-40 h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent mx-auto"></div>
        </div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-gray-700 via-gray-600 to-gray-700"></div>
          
          <div className="space-y-16">
            {timelineData.map((division, index) => (
              <div
                key={division.id}
                className={`relative flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                onMouseEnter={() => setActiveProject(index)}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-800 border-2 border-gray-600 rounded-full z-10"></div>
                
                {/* Content card */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className={`group relative p-6 rounded-xl border border-gray-800 bg-gradient-to-br from-gray-900/90 to-black/80 backdrop-blur-sm hover:border-gray-700 transition-all duration-500 ${
                    activeProject === index ? 'border-gray-600 shadow-lg shadow-gray-800/20' : ''
                  }`}>
                    
                    {/* Header */}
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${division.color} mr-4 border border-gray-700`}>
                        {getIcon(index)}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-200">{division.title}</h3>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{division.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-400 mb-4 text-sm">{division.description}</p>
                    
                    {/* Status and Progress */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(division.status)}`}>
                        {division.status}
                      </span>
                      <div className="flex items-center">
                        <div className="w-20 h-1.5 bg-gray-800 rounded-full mr-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-gray-600 to-gray-500"
                            style={{ width: `${division.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500">{division.progress}%</span>
                      </div>
                    </div>

                    {/* Projects */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-gray-300 mb-2">Projects:</h4>
                      {division.projects.map((project, projectIndex) => (
                        <div key={projectIndex} className="flex items-center justify-between bg-gray-800/50 rounded-lg p-2 border border-gray-700/50">
                          <div>
                            <span className="text-sm text-gray-300 font-medium">{project.name}</span>
                            <div className="text-xs text-gray-500">{project.date}</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-0.5 rounded text-xs border ${getStatusColor(project.status)}`}>
                              {project.status}
                            </span>
                            <div className="w-12 h-1 bg-gray-700 rounded-full">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-gray-500 to-gray-400"
                                style={{ width: `${project.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {division.category && (
                      <div className="border-t border-gray-800 pt-3 mt-3">
                        <p className="text-gray-500 text-xs">{division.category}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="w-40 h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent mx-auto mb-4"></div>
          <p className="text-gray-500 text-sm">Nexus Path Studios - Pioneering the Future</p>
        </div>
      </div>
    </section>
  );
};
