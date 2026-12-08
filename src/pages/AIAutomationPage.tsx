import React from 'react';
import { Brain, Zap, Calendar, Sparkles, Users, ShieldCheck, Cpu, Bot } from 'lucide-react';

const aiAutomationData = {
  id: 4,
  title: "AI & Automation",
  description: "Leveraging artificial intelligence and automation to build smarter solutions and streamline complex processes. We empower businesses with intelligent systems for enhanced efficiency and innovation.",
  longDescription: "The AI & Automation division at Nexus Path Studios is at the forefront of developing intelligent systems that transform businesses. We specialize in machine learning, natural language processing, computer vision, and robotic process automation (RPA). Our solutions are designed to optimize operations, provide insightful analytics, and create new opportunities for innovation. From intelligent chatbots to predictive maintenance systems, we help clients harness the power of AI.",
  icon: Brain,
  color: "from-pink-500 to-rose-500",
  coverImage: "/images/covers/ai_automation_cover.jpg", // Placeholder
  features: [
    { title: "Machine Learning Models", description: "Developing predictive and analytical models.", icon: Cpu },
    { title: "Natural Language Processing", description: "Enabling human-computer interaction.", icon: Bot },
    { title: "Robotic Process Automation", description: "Automating repetitive tasks for efficiency.", icon: Zap },
    { title: "Computer Vision Solutions", description: "Extracting insights from visual data.", icon: Sparkles },
  ],
  projects: [
    { name: "Intelligent Customer Support Bot", date: "Q3 2024", status: "Beta", progress: 80, description: "An AI-powered chatbot that provides instant customer support, resolving queries and improving user satisfaction.", techStack: ["Python", "TensorFlow", "Dialogflow", "NLP"] },
    { name: "Predictive Analytics Platform", date: "Q4 2024", status: "Development", progress: 45, description: "A platform that uses machine learning to predict market trends and customer behavior, providing actionable insights.", techStack: ["R", "Scikit-learn", "AWS SageMaker", "Big Data"] },
    { name: "Automated Document Processing", date: "Completed Q2 2024", status: "Deployed", progress: 100, description: "An RPA solution that automates the extraction and processing of data from various document types.", techStack: ["UiPath", "OCR", "Python", "API Integration"] }
  ]
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Development': return 'bg-blue-500/20 text-blue-300 border-blue-500';
    case 'Beta': case 'Deployed': return 'bg-green-500/20 text-green-300 border-green-500';
    case 'Planning': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500';
    default: return 'bg-gray-500/20 text-gray-300 border-gray-500';
  }
};

const AIAutomationPage: React.FC = () => {
  const { title, description, longDescription, icon: Icon, color, projects, features, coverImage } = aiAutomationData;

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
                    <span>Target: {project.date}</span>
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

export default AIAutomationPage;