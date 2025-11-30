import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0a0e27] via-[#1a1e3f] to-[#0f1535] py-20"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#00ff00]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#ffff00]/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00]">
            GET IN TOUCH
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00ff00] to-[#ffff00] rounded-full mx-auto" />
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Let's discuss your next project or just say hello
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="group bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/20 rounded-2xl p-6 hover:border-[#00ff00]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,0,0.3)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00ff00] to-[#ffff00] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-[#0a0e27]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Email</h3>
                    <p className="text-white/70">rashmikhairnar80@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="group bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/20 rounded-2xl p-6 hover:border-[#00ff00]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,0,0.3)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00ff00] to-[#ffff00] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-[#0a0e27]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Phone</h3>
                    <p className="text-white/70">+91 9156963298</p>
                  </div>
                </div>
              </div>

              <div className="group bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/20 rounded-2xl p-6 hover:border-[#00ff00]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,0,0.3)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00ff00] to-[#ffff00] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-[#0a0e27]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Location</h3>
                    <p className="text-white/70">Nashik, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/20 rounded-2xl p-6">
              <h3 className="text-white font-semibold text-lg mb-4">Follow Me</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-[#00ff00]/10 border border-[#00ff00]/30 rounded-lg flex items-center justify-center hover:bg-[#00ff00] hover:border-[#00ff00] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(0,255,0,0.5)] group"
                >
                  <Github className="w-5 h-5 text-[#00ff00] group-hover:text-[#0a0e27]" />
                </a>
                <a
                  href="https://www.linkedin.com/in/rashmi-khairnar-39a357284"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#00ff00]/10 border border-[#00ff00]/30 rounded-lg flex items-center justify-center hover:bg-[#00ff00] hover:border-[#00ff00] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(0,255,0,0.5)] group"
                >
                  <Linkedin className="w-5 h-5 text-[#00ff00] group-hover:text-[#0a0e27]" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-[#00ff00]/10 border border-[#00ff00]/30 rounded-lg flex items-center justify-center hover:bg-[#00ff00] hover:border-[#00ff00] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(0,255,0,0.5)] group"
                >
                  <Twitter className="w-5 h-5 text-[#00ff00] group-hover:text-[#0a0e27]" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/20 rounded-2xl p-8 hover:border-[#00ff00]/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,0,0.3)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#0a0e27]/80 border border-[#00ff00]/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#00ff00] focus:shadow-[0_0_20px_rgba(0,255,0,0.3)] transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#0a0e27]/80 border border-[#00ff00]/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#00ff00] focus:shadow-[0_0_20px_rgba(0,255,0,0.3)] transition-all"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#0a0e27]/80 border border-[#00ff00]/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#00ff00] focus:shadow-[0_0_20px_rgba(0,255,0,0.3)] transition-all resize-none"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#00ff00] to-[#ffff00] text-[#0a0e27] font-bold rounded-lg hover:shadow-[0_0_30px_rgba(0,255,0,0.6)] transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}

      </div>
    </section>
  );
};

export default ContactSection;
