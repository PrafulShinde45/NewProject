

const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0a0e27] via-[#0f1535] to-[#1a1e3f]"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00ff00]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00ff00]/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Centered Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                I'm{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00]">
                  Rashmi Khairnar
                </span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white/90">
                Full Stack Developer
              </h2>
              <p className="text-lg text-white/70 max-w-xl mx-auto">
                Crafting innovative web solutions with modern technologies and
                creative design
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={scrollToProjects}
                className="px-8 py-4 bg-[#00ff00] text-[#0a0e27] font-bold rounded-lg hover:bg-[#00ff00]/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,0,0.6)] hover:scale-105"
              >
                SEE PROJECTS
              </button>
              <a
                href="/Rashmi_Khairnar.pdf"
                download="Rashmi_Khairnar.pdf"
                className="px-8 py-4 border-2 border-[#00ff00] text-[#00ff00] font-bold rounded-lg hover:bg-[#00ff00]/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,0,0.3)]"
              >
                DOWNLOAD CV
              </a>
              <a
                href="https://www.linkedin.com/in/rashmi-khairnar-39a357284"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border-2 border-[#00ff00] text-[#00ff00] font-bold rounded-lg hover:bg-[#00ff00]/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,0,0.3)] flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
