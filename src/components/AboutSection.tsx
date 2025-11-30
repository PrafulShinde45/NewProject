import { ArrowRight, Code, Database, Palette } from 'lucide-react';

const AboutSection = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0f1535] via-[#0a0e27] to-[#1a1e3f] py-20"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-10 w-64 h-64 bg-[#ffff00]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-[#00ff00]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00]">
                WHO AM I?
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-[#00ff00] to-[#ffff00] rounded-full" />
            </div>

            <div className="space-y-6 text-white/80 text-lg leading-relaxed">
              <p>
                I am a <span className="text-[#00ff00] font-semibold">full-stack website developer</span> specialized in React JS. But I love to design and that's the reason I'm working at the time of my academic career.
              </p>
              <p>
                Programming isn't just my profession, it's my passion. That's the reason I'm always working on my projects even at the time of my academic career.
              </p>
              <p>
                Additionally, I like to play PC games and read new things in my leisure which is why I am a fast learner and making.
              </p>
            </div>

            <button
              onClick={scrollToProjects}
              className="group px-8 py-4 bg-gradient-to-r from-[#00ff00] to-[#ffff00] text-[#0a0e27] font-bold rounded-lg hover:shadow-[0_0_30px_rgba(0,255,0,0.6)] transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              SHOW MY PROJECTS
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Content - Floating Images */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Floating Image 1 */}
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-2xl overflow-hidden border-2 border-[#00ff00]/30 shadow-[0_0_40px_rgba(0,255,0,0.3)] hover:shadow-[0_0_60px_rgba(0,255,0,0.5)] transition-all duration-300 hover:scale-105 animate-float"
              style={{ animationDelay: '0s' }}
            >
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80"
                alt="Coding"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27]/80 to-transparent flex items-end p-4">
                <div className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-[#00ff00]" />
                  <span className="text-white font-semibold text-sm">Clean Code</span>
                </div>
              </div>
            </div>

            {/* Floating Image 2 */}
            <div
              className="absolute bottom-0 left-0 w-56 h-56 rounded-2xl overflow-hidden border-2 border-[#ffff00]/30 shadow-[0_0_40px_rgba(255,255,0,0.3)] hover:shadow-[0_0_60px_rgba(255,255,0,0.5)] transition-all duration-300 hover:scale-105 animate-float"
              style={{ animationDelay: '2s' }}
            >
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80"
                alt="Development"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27]/80 to-transparent flex items-end p-4">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-[#ffff00]" />
                  <span className="text-white font-semibold text-sm">Full Stack</span>
                </div>
              </div>
            </div>

            {/* Floating Icon Card */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#0a0e27]/80 backdrop-blur-md border border-[#00ff00]/30 rounded-2xl shadow-[0_0_40px_rgba(0,255,0,0.3)] hover:shadow-[0_0_60px_rgba(0,255,0,0.5)] transition-all duration-300 hover:scale-105 animate-float flex items-center justify-center"
              style={{ animationDelay: '1s' }}
            >
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#00ff00] to-[#ffff00] rounded-full flex items-center justify-center">
                  <Palette className="w-8 h-8 text-[#0a0e27]" />
                </div>
                <p className="text-white font-semibold">Creative Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
