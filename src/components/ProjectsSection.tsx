import { ExternalLink, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'College Predictor System',
      duration: 'July 2024 – June 2025',
      description: 'Developed a web-based College Predictor System designed to assist students in identifying suitable engineering colleges based on CET and JEE entrance scores. The platform analyzes historical cutoff data, user preferences (branch, location, reservation category), and eligibility criteria to suggest the most relevant college options. The system helps students make informed admission decisions with accuracy and ease.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
      tags: ['Python', 'MySQL', 'Flask/Django', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Score-based prediction using CET and JEE marks',
        'Filters for category, preferred branch, and region',
        'Integrated historical cutoff database for accurate results',
        'Clean, responsive UI',
        'Generates a ranked college list for users'
      ],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with cart, payment integration, and admin dashboard.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&q=80',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Real-time analytics dashboard for social media metrics with beautiful data visualizations.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
      tags: ['React', 'Firebase', 'Chart.js'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with drag-and-drop functionality and team features.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
      tags: ['React', 'Express', 'PostgreSQL'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Weather Forecast App',
      description: 'Beautiful weather application with location-based forecasts and interactive maps.',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&q=80',
      tags: ['React', 'API Integration', 'Tailwind'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Portfolio CMS',
      description: 'Content management system for portfolio websites with drag-and-drop page builder.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80',
      tags: ['React', 'Node.js', 'MongoDB'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Fitness Tracker',
      description: 'Track workouts, nutrition, and progress with personalized fitness recommendations.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
      tags: ['React', 'Firebase', 'Chart.js'],
      liveUrl: '#',
      githubUrl: '#',
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0f1535] via-[#0a0e27] to-[#1a1e3f] py-20"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-20 w-96 h-96 bg-[#00ff00]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-20 w-96 h-96 bg-[#ffff00]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-[#ffff00]">
            MY PROJECTS
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00ff00] to-[#ffff00] rounded-full mx-auto" />
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Showcasing my best work and creative solutions
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-[#0a0e27]/60 backdrop-blur-md border border-[#00ff00]/20 rounded-2xl overflow-hidden hover:border-[#00ff00]/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,0,0.3)] hover:scale-105 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-[#0a0e27]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Hover Overlay with Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    className="p-3 bg-[#00ff00] text-[#0a0e27] rounded-full hover:bg-[#00ff00]/90 transition-all hover:scale-110 shadow-[0_0_20px_rgba(0,255,0,0.5)]"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="p-3 bg-white text-[#0a0e27] rounded-full hover:bg-white/90 transition-all hover:scale-110 shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00ff00] transition-colors">
                    {project.title}
                  </h3>
                  {project.duration && (
                    <p className="text-[#ffff00] text-xs font-semibold mt-1">
                      {project.duration}
                    </p>
                  )}
                </div>
                <p className="text-white/70 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features (if available) */}
                {project.features && (
                  <div className="space-y-2">
                    <p className="text-white/90 text-xs font-semibold">Key Features:</p>
                    <ul className="text-white/60 text-xs space-y-1 list-disc list-inside">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-[#00ff00]/10 text-[#00ff00] border-[#00ff00]/30 hover:bg-[#00ff00]/20 text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#00ff00]/0 via-[#00ff00]/5 to-[#00ff00]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-[#00ff00] to-[#ffff00] text-[#0a0e27] font-bold rounded-lg hover:shadow-[0_0_30px_rgba(0,255,0,0.6)] transition-all duration-300 hover:scale-105">
            VIEW ALL PROJECTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
