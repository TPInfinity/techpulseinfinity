import { Zap, Target, Users, Trophy } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Zap, value: '35+', label: 'Projects Delivered' },
    { icon: Users, value: '35+', label: 'Happy Clients' },
    { icon: Target, value: '99%', label: 'Success Rate' },
    { icon: Trophy, value: '10+', label: 'Awards Won' },
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We leverage cutting-edge technology to deliver solutions that push boundaries.',
    },
    {
      title: 'Quality Driven',
      description: 'Every project is crafted with meticulous attention to detail and excellence.',
    },
    {
      title: 'Client Focused',
      description: 'Your vision is our mission. We prioritize your goals and satisfaction.',
    },
    {
      title: 'Future Ready',
      description: 'Building scalable solutions that adapt to tomorrow\'s challenges today.',
    },
  ];

  return (
    <section id="about" className="min-h-screen py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/5 to-black" />
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              ABOUT US
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Pioneering the future of digital innovation
          </p>
        </div>

        <div className="mb-20">
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-black/40 backdrop-blur-sm border border-cyan-500/20 p-8 md:p-12">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                <span className="text-cyan-400 font-bold">TechPulse-Infinity</span> is a forward-thinking
                digital agency that transforms ambitious ideas into extraordinary digital experiences. We are a
                collective of innovators, designers, developers, and strategists united by one vision:
              </p>
              <p className="text-cyan-400 text-xl font-semibold text-center py-4">
                "Building Tomorrow's Technology, Today"
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                With expertise spanning web development, design, security, and artificial intelligence, we deliver
                comprehensive solutions that drive real results. Our team combines technical excellence with creative
                innovation to help businesses thrive in the digital age.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative bg-black/40 backdrop-blur-sm border border-cyan-500/20 p-6 text-center hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="mb-4 flex justify-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                      <Icon size={24} className="text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-cyan-400 mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</div>
                </div>

                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-400/50" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-400/50" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-400/50" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-400/50" />
              </div>
            );
          })}
        </div>

        <div>
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Our Core Values
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group relative bg-black/40 backdrop-blur-sm border border-cyan-500/20 p-8 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-300" />

                <div className="relative z-10">
                  <div className="flex items-center mb-4">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3" />
                    <h4 className="text-xl font-bold text-cyan-400">{value.title}</h4>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </div>

                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400/50" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400/50" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
