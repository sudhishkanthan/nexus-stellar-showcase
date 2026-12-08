
import React from 'react';
import { Rocket, Star, Timer } from 'lucide-react';
import { FadeIn } from './animations/FadeIn';

const projects = [
  {
    id: 1,
    title: "Galactic Interface",
    description: "Intuitive control systems for spacecraft navigation and exploration",
    image: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=800&h=600&fit=crop",
    tech: ["React", "Three.js", "WebGL"],
    status: "Live",
    icon: Rocket
  },
  {
    id: 2,
    title: "Nebula Analytics",
    description: "Advanced data visualization for cosmic phenomenon analysis",
    image: "https://images.unsplash.com/photo-1487887235947-a955ef187fcc?w=800&h=600&fit=crop",
    tech: ["Python", "TensorFlow", "D3.js"],
    status: "Beta",
    icon: Star
  },
  {
    id: 3,
    title: "Orbital Simulator",
    description: "Real-time physics simulation for planetary orbital mechanics",
    image: "https://images.unsplash.com/photo-1439337153520-7082a56a81f4?w=800&h=600&fit=crop",
    tech: ["Unity", "C#", "Physics Engine"],
    status: "Development",
    icon: Timer
  }
];

export const Projects = () => {
  const [hoveredProject, setHoveredProject] = React.useState<number | null>(null);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-900/30 text-green-300 border border-green-700';
      case 'Beta': return 'bg-blue-900/30 text-blue-300 border border-blue-700';
      case 'Development': return 'bg-yellow-900/30 text-yellow-300 border border-yellow-700';
      default: return 'bg-gray-900/30 text-gray-300 border border-gray-700';
    }
  };

  return (
    <section className="py-12 relative">
      <FadeIn className="max-w-7xl mx-auto px-4" delay={0.2}>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-6">
            Explore our constellation of innovative solutions, each designed to push the boundaries of what's possible
          </p>
          <div className="w-40 h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-900/90 to-black/80 backdrop-blur-sm border border-gray-800 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-900/50"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{
                animationDelay: `${index * 0.2}s`,
                transform: hoveredProject === index ? 'scale(1.05) translateY(-5px)' : 'scale(1) translateY(0px)',
                borderColor: hoveredProject === index ? 'rgba(110, 231, 183, 0.7)' : 'rgba(55, 65, 81, 1)' // Using emerald-300 for hover, gray-800 for normal
              }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)} ${hoveredProject === index ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'} transition-opacity`}>
                    {project.status}
                  </span>
                </div>

                {/* Icon */}
                <div className={`absolute bottom-4 left-4 p-2 rounded-lg bg-gray-800/80 backdrop-blur-sm border border-gray-700 ${hoveredProject === index ? 'border-emerald-500/70' : 'border-gray-700'} transition-colors`}>
                  <project.icon className={`w-6 h-6 ${hoveredProject === index ? 'text-emerald-300' : 'text-gray-300'} transition-colors`} />
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 group-hover:text-gray-100 transition-colors duration-300 ${hoveredProject === index ? 'text-emerald-300' : 'text-gray-200'}`}>
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-2 py-1 text-xs rounded-md bg-gray-800/50 border ${hoveredProject === index ? 'text-emerald-200 border-emerald-700/50' : 'text-gray-400 border-gray-700'} transition-all`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform border ${hoveredProject === index ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white scale-105 border-emerald-500' : 'bg-gradient-to-r from-gray-700 to-gray-800 text-gray-200 hover:from-gray-600 hover:to-gray-700 border-gray-600 hover:border-gray-500'}`}>
                  Explore Project
                </button>
              </div>
            </div>
          ))}
          {/* The map function above now handles all project cards */}
        </div>
      </FadeIn>
    </section>
  );
};

// Remove the old static card structure as it's now dynamically generated by the map function

export default Projects;
