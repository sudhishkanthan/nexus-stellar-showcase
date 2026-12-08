import React from 'react';
import { Search, BarChart2, Calendar, Sparkles, Users, ShieldCheck, TrendingUp, Target } from 'lucide-react';

const digitalMarketingData = {
  id: 2,
  title: "Digital Marketing & SEO",
  description: "Elevating online presence and driving growth through strategic digital marketing and advanced SEO techniques. We help businesses connect with their target audience effectively.",
  longDescription: "Our Digital Marketing & SEO division specializes in creating and implementing data-driven strategies to enhance online visibility, attract qualified leads, and boost conversions. We offer a comprehensive suite of services, including search engine optimization (SEO), pay-per-click (PPC) advertising, content marketing, social media management, and email marketing. Our team stays ahead of industry trends to deliver measurable results and sustainable growth for our clients.",
  icon: Search,
  color: "from-blue-400 to-teal-400",
  coverImage: "/images/covers/digital_marketing_cover.jpg", // Placeholder
  features: [
    { title: "Advanced SEO Strategies", description: "Improving search rankings and organic traffic.", icon: TrendingUp },
    { title: "Data-Driven Campaigns", description: "Utilizing analytics for optimized performance.", icon: BarChart2 },
    { title: "Content Marketing", description: "Creating valuable content to engage audiences.", icon: Sparkles },
    { title: "Social Media Management", description: "Building brand presence across social platforms.", icon: Users },
  ],
  projects: [
    { name: "E-commerce SEO Boost", date: "Ongoing", status: "Active", progress: 75, description: "Comprehensive SEO overhaul for a major online retailer, resulting in a 60% increase in organic traffic.", techStack: ["Google Analytics", "SEMrush", "Ahrefs", "Content Strategy"] },
    { name: "Local Business PPC Campaign", date: "Completed Q1 2024", status: "Completed", progress: 100, description: "Targeted PPC campaign for local service businesses, achieving a 200% ROI.", techStack: ["Google Ads", "Facebook Ads", "Landing Page Optimization"] },
    { name: "Startup Content Strategy", date: "Ongoing", status: "Active", progress: 50, description: "Developing and executing a content marketing strategy for a tech startup to build brand awareness and thought leadership.", techStack: ["HubSpot", "WordPress", "SEO Writing", "Social Media Marketing"] }
  ]
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-green-500/20 text-green-300 border-green-500';
    case 'Completed': return 'bg-sky-500/20 text-sky-300 border-sky-500';
    case 'Planning': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500';
    default: return 'bg-gray-500/20 text-gray-300 border-gray-500';
  }
};

const DigitalMarketingSEOPage: React.FC = () => {
  const { title, description, longDescription, icon: Icon, color, projects, features, coverImage } = digitalMarketingData;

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
                    <span>Date: {project.date}</span>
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

export default DigitalMarketingSEOPage;