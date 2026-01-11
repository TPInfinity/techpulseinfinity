import { useState } from 'react';
import { Mail, MessageSquare, User, Send, CheckCircle, Github, Twitter, Linkedin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
  ];

  return (
    <section id="contact" className="min-h-screen py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/5 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              GET IN TOUCH
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to start your next project? Let's create something extraordinary together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">Let's Connect</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Whether you have a question, a project idea, or just want to say hello, we'd love to hear from you.
                Our team is ready to turn your vision into reality.
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email Us</h4>
                  <p className="text-gray-400">armanmalik.dev@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Live Chat</h4>
                  <p className="text-gray-400">Available 24/7 for instant support</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className="group w-12 h-12 border border-cyan-500/30 flex items-center justify-center hover:border-cyan-500 transition-all duration-300 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 transform scale-0 group-hover:scale-100 transition-transform duration-300" />
                      <Icon size={20} className="text-cyan-400 group-hover:text-white relative z-10 transition-colors duration-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-black/40 backdrop-blur-sm border border-cyan-500/20 p-8">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <CheckCircle size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">Message Sent!</h3>
                  <p className="text-gray-400 text-center">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-cyan-400 text-sm font-semibold mb-2 uppercase tracking-wider">
                      Your Name
                    </label>
                    <div className="relative">
                      <User size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400/50" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/50 border border-cyan-500/30 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-cyan-400 text-sm font-semibold mb-2 uppercase tracking-wider">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400/50" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/50 border border-cyan-500/30 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-cyan-400 text-sm font-semibold mb-2 uppercase tracking-wider">
                      Your Message
                    </label>
                    <div className="relative">
                      <MessageSquare
                        size={20}
                        className="absolute left-4 top-4 text-cyan-400/50"
                      />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full bg-black/50 border border-cyan-500/30 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors duration-300 resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group relative w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-4 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
                    style={{ clipPath: 'polygon(3% 0%, 100% 0%, 97% 100%, 0% 100%)' }}
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      SEND MESSAGE
                      <Send size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block px-6 py-3 border border-cyan-500/30 bg-black/40 backdrop-blur-sm">
            <p className="text-cyan-400/70 text-sm tracking-widest font-mono">
              © 2024 TechPulse-Infinity. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
