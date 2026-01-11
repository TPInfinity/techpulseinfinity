import { Code, Palette, Video, Shield, TrendingUp, Brain } from 'lucide-react';
import { useState } from 'react';

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Full-stack web applications with modern frameworks and technologies. From concept to deployment.',
      color: 'from-cyan-400 to-blue-500',
      features: ['React/Vue/Angular', 'Node.js/Python', 'Database Design', 'Cloud Deployment'],
    },
    {
      icon: Palette,
      title: 'Graphic Design',
      description: 'Stunning visual identities that captivate audiences. Brand design, UI/UX, and creative solutions.',
      color: 'from-blue-400 to-purple-500',
      features: ['Brand Identity', 'UI/UX Design', 'Marketing Materials', 'Illustrations'],
    },
    {
      icon: Video,
      title: 'Video Editing',
      description: 'Professional video production and editing. Bring your stories to life with cinematic quality.',
      color: 'from-purple-400 to-pink-500',
      features: ['Post-Production', 'Motion Graphics', 'Color Grading', 'Sound Design'],
    },
    {
      icon: Shield,
      title: 'Cyber Security',
      description: 'Comprehensive security solutions to protect your digital assets. Penetration testing and audits.',
      color: 'from-red-400 to-orange-500',
      features: ['Security Audits', 'Penetration Testing', 'Compliance', 'Threat Analysis'],
    },
    {
      icon: TrendingUp,
      title: 'SEO Optimization',
      description: 'Data-driven SEO strategies that boost your online visibility and drive organic traffic.',
      color: 'from-green-400 to-emerald-500',
      features: ['Keyword Research', 'On-Page SEO', 'Link Building', 'Analytics'],
    },
    {
      icon: Brain,
      title: 'AI/ML Projects',
      description: 'Intelligent solutions powered by artificial intelligence and machine learning algorithms.',
      color: 'from-cyan-400 to-teal-500',
      features: ['Deep Learning', 'NLP', 'Computer Vision', 'Predictive Models'],
    },
  ];

  return (
    <section id="services" className="min-h-screen py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/5 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              OUR SERVICES
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cutting-edge solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative"
              >
                <div className="relative h-full bg-black/40 backdrop-blur-sm border border-cyan-500/20 p-8 transition-all duration-500 hover:border-cyan-500/50 overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400" />
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400" />

                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  <div
                    className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-all duration-500`}
                  />

                  <div className="relative z-10">
                    <div className="mb-6 relative">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon size={32} className="text-white" />
                      </div>
                      <div
                        className={`absolute inset-0 w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
                      />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                      {service.title}
                    </h3>

                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        hoveredIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="border-t border-cyan-500/30 pt-4 mt-4">
                        <p className="text-cyan-400 text-sm font-semibold mb-3">Key Features:</p>
                        <ul className="space-y-2">
                          {service.features.map((feature, i) => (
                            <li key={i} className="text-gray-400 text-sm flex items-center">
                              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-3" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`absolute inset-0 border-2 border-cyan-500 transform transition-all duration-300 pointer-events-none ${
                    hoveredIndex === index ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
                  }`}
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-cyan-400/70 text-sm tracking-widest font-mono">
            [ INNOVATION MEETS EXECUTION ]
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
