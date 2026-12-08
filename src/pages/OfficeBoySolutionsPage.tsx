import React from 'react';
import { Briefcase, Calendar, Zap, TrendingUp, ListChecks } from 'lucide-react';

const officeBoySolutionsData = {
  id: 1,
  title: "Office Boy Solutions",
  description: "Streamlining your office operations with intelligent automation and management tools. Our solutions are designed to enhance productivity, reduce manual effort, and provide seamless integration across your daily tasks.",
  longDescription: "Office Boy Solutions is a comprehensive suite aimed at revolutionizing how modern offices operate. From task management and scheduling to resource allocation and communication, we provide a holistic platform. Our goal is to empower businesses by automating repetitive tasks, offering insightful analytics, and fostering a more efficient and collaborative work environment. We focus on user-friendly interfaces and robust backend systems to ensure reliability and ease of use.",
  icon: Briefcase,
  color: "from-sky-500 to-cyan-500",
  coverImage: "/images/covers/office_solutions_cover.jpg", // Placeholder
  features: [
    { title: "Task Automation", description: "Automate routine office tasks and workflows.", icon: Zap },
    { title: "Resource Management", description: "Efficiently manage and allocate office resources.", icon: ListChecks },
    { title: "Productivity Analytics", description: "Gain insights into team performance and operational efficiency.", icon: TrendingUp },
    { title: "Seamless Integration", description: "Integrate with existing tools and platforms.", icon: Briefcase },
  ],
  projects: [
    { name: "Finglow", date: "Aug 2025", status: "Development", progress: 40, description: "A comprehensive financial management tool for small to medium businesses, offering budgeting, invoicing, and expense tracking.", techStack: ["React", "Node.js", "PostgreSQL"] },
    { name: "Taskmaster", date: "Dec 2025", status: "Planning", progress: 15, description: "An advanced project and task management platform with collaborative features and customizable workflows.", techStack: ["Vue.js", "Firebase", "Python"] },
    { name: "Office Boy Suite", date: "Apr 2026", status: "Concept", progress: 5, description: "An all-in-one office automation suite integrating various modules for a seamless operational experience.", techStack: ["Angular", "Spring Boot", "MongoDB"] }
  ]
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Development': return 'bg-blue-500/20 text-blue-300 border-blue-500';
    case 'Alpha': case 'Beta': return 'bg-green-500/20 text-green-300 border-green-500';
    case 'Planning': case 'Concept': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500';
    default: return 'bg-gray-500/20 text-gray-300 border-gray-500';
  }
};

const OfficeBoySolutionsPage: React.FC = () => {
  const { title, description, longDescription, icon: Icon, color, projects, features, coverImage } = officeBoySolutionsData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-gray-100 py-8 px-4 md:px-8 font-tt-commons-pro">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <header className="relative rounded-xl overflow-hidden mb-12 p-8 md:p-12 text-center min-h-[300px] flex flex-col justify-center items-center">
          <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-80`}></div>
          <img src={coverImage} alt={`${title} cover`} className="absolute inset-0 w-full h-full object-cover opacity-30"/>
          <div className="relative z-10">
            <div className={`inline-block p-4 bg-white/10 rounded-lg mb-6 backdrop-blur-sm`}>
              <Icon className="w-12 h-12 md:w-16 md:h-16 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-white shadow-lg">{title}</h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">{description}</p>
          </div>
        </header>

        {/* Detailed Description Section */}
        <section className="mb-12 p-6 md:p-8 bg-gray-800/50 rounded-xl shadow-xl backdrop-blur-md">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r ${color}">About {title}</h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {longDescription}
          </p>
        </section>

        {/* Key Features Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r ${color}">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="p-6 bg-gray-800/40 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 backdrop-blur-sm border border-gray-700/50 flex flex-col items-center text-center">
                <div className={`p-3 rounded-full bg-gradient-to-br ${color} mb-4 inline-block`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-100">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r ${color}">Projects under {title}</h2>
          <div className="space-y-8">
            {projects.map((project, index) => (
              <div key={index} className="p-6 md:p-8 bg-gray-800/60 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 backdrop-blur-md border border-gray-700/60">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <h3 className="text-2xl font-bold text-gray-100 mb-2 md:mb-0">{project.name}</h3>
                  <span className={`px-4 py-1 rounded-full text-sm font-semibold border ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Expected: {project.date}</span>
                  </div>
                  <div className="flex items-center w-1/3 md:w-1/4">
                    <div className="w-full h-2.5 bg-gray-700 rounded-full mr-2">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${color}`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-300">{project.progress}%</span>
                  </div>
                </div>
                <div className="border-t border-gray-700/50 pt-4">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full border border-gray-600/50">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default OfficeBoySolutionsPage;