import { Badge } from '@/components/ui/badge';

const SkillsSection = () => {
  const skills = [
    {
      name: 'HTML5',
      icon: '🌐',
      color: 'from-orange-500 to-red-500',
      level: 95,
    },
    {
      name: 'CSS3',
      icon: '🎨',
      color: 'from-blue-500 to-cyan-500',
      level: 90,
    },
    {
      name: 'JavaScript',
      icon: '⚡',
      color: 'from-yellow-400 to-yellow-600',
      level: 92,
    },
    {
      name: 'React',
      icon: '⚛️',
      color: 'from-cyan-400 to-blue-500',
      level: 95,
    },
    {
      name: 'Node.js',
      icon: '🟢',
      color: 'from-green-500 to-emerald-600',
      level: 88,
    },
    {
      name: 'Express',
      icon: '🚀',
      color: 'from-gray-600 to-gray-800',
      level: 85,
    },
    {
      name: 'MongoDB',
      icon: '🍃',
      color: 'from-green-600 to-green-800',
      level: 87,
    },
    {
      name: 'Git',
      icon: '📦',
      color: 'from-orange-600 to-red-600',
      level: 90,
    },
    {
      name: 'Firebase',
      icon: '🔥',
      color: 'from-yellow-500 to-orange-500',
      level: 82,
    },
    {
      name: 'Java',
      icon: '☕',
      color: 'from-red-600 to-orange-700',
      level: 80,
    },
    {
      name: 'Python',
      icon: '🐍',
      color: 'from-blue-600 to-yellow-500',
      level: 78,
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0a0e27] via-[#1a1e3f] to-[#0f1535] py-20"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#00ff00]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#ffff00]/5 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#0a0e27]/80 backdrop-blur-md border border-[#00ff00]/30 rounded-full">
            <Badge className="bg-[#00ff00] text-[#0a0e27] hover:bg-[#00ff00]/90 font-bold">
              FRESHER
            </Badge>
            <span className="text-white/80 text-sm">Ready to Learn & Grow</span>
          </div>

          <h2 className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00]">
            MY SKILLS
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00ff00] to-[#ffff00] rounded-full mx-auto" />
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/20 rounded-2xl p-6 hover:border-[#00ff00]/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,0,0.3)] hover:scale-105 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Skill Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>

              {/* Skill Name */}
              <h3 className="text-white font-semibold text-lg mb-3">{skill.name}</h3>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">Proficiency</span>
                  <span className="text-[#00ff00] font-semibold">{skill.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 group-hover:animate-pulse`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#00ff00]/0 via-[#00ff00]/5 to-[#00ff00]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Experience Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/30 rounded-2xl p-6 text-center hover:shadow-[0_0_40px_rgba(0,255,0,0.3)] transition-all duration-300">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00] mb-2">
              11+
            </div>
            <div className="text-white/70">Technologies</div>
          </div>
          <div className="bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/30 rounded-2xl p-6 text-center hover:shadow-[0_0_40px_rgba(0,255,0,0.3)] transition-all duration-300">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00] mb-2">
              20+
            </div>
            <div className="text-white/70">Projects Completed</div>
          </div>
          <div className="bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/30 rounded-2xl p-6 text-center hover:shadow-[0_0_40px_rgba(0,255,0,0.3)] transition-all duration-300">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00] mb-2">
              100%
            </div>
            <div className="text-white/70">Dedication</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
