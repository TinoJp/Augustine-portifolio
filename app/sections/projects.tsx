'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, Utensils, Users, Building2, Shield } from 'lucide-react';
import { SectionWrapper } from '@/components/section-wrapper';
import { SectionHeading } from '@/components/section-heading';
import { GlassCard } from '@/components/glass-card';
import { Button } from '@/components/ui/button';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  category: 'Production Project' | 'Personal Project' | 'Learning Project';
  githubUrl?: string;
  demoUrl?: string;
  icon: React.ElementType;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: 'Icashop',
    description: 'My production e-commerce project at icashop.co.tz, built to support an online shopping workflow.',
    technologies: ['Web Development', 'E-commerce'],
    category: 'Production Project',
    icon: Building2,
    featured: true,
  },
  {
    title: 'Online Food Ordering System',
    description: 'A learning project exploring authentication, menu management, and order processing with a Java backend.',
    technologies: ['Java', 'Spring Boot', 'MySQL', 'REST API', 'HTML', 'CSS'],
    category: 'Learning Project',
    icon: Utensils,
  },
  {
    title: 'Student Management System',
    description: 'A C++ console application for learning record management, file persistence, and data validation.',
    technologies: ['C++', 'OOP', 'File I/O', 'Data Structures'],
    category: 'Learning Project',
    icon: Users,
  },
  {
    title: 'Business Directory System',
    description: 'An academic and experimental web directory for exploring search, filtering, and basic administration.',
    technologies: ['JavaScript', 'PHP', 'MySQL', 'HTML', 'CSS', 'XAMPP'],
    category: 'Learning Project',
    icon: Building2,
  },
  {
    title: 'Cybersecurity Lab Exercises',
    description: 'Hands-on learning exercises focused on network scanning, basic vulnerability assessment, and digital forensics.',
    technologies: ['Linux', 'Wireshark', 'Nmap', 'Python'],
    category: 'Learning Project',
    icon: Shield,
  },
  {
    title: 'Developer Portfolio',
    description: 'A personal portfolio built to present my engineering education, backend work, learning projects, and contact information.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    category: 'Personal Project',
    githubUrl: 'https://github.com/TinoJp/Augustine-portifolio',
    icon: Code2,
  },
];

export function Projects() {
  return (
    <SectionWrapper id="projects" className="relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Projects"
          subtitle="Showcasing my technical capabilities through real-world applications"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard
                glow={project.featured ? 'cyan' : 'none'}
                className={`h-full flex flex-col ${project.featured ? 'ring-1 ring-cyan-500/30' : ''}`}
              >
                {/* Image placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-t-2xl overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIgZmlsbD0icmdiYSgzNCwgMjExLCAyMzgsIDAuMSkiLz48L3N2Zz4=')] opacity-50" />
                  <div className="relative z-10 p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20">
                    <project.icon className="w-10 h-10 text-cyan-400" />
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-xs font-semibold text-white">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Category */}
                  <div className="text-xs font-medium uppercase tracking-wide text-cyan-500 mb-4">
                    {project.category}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 rounded-lg border-cyan-500/30 hover:bg-cyan-500/10"
                        asChild
                      >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </a>
                      </Button>
                    )}
                    {project.demoUrl && (
                      <Button
                        size="sm"
                        className="flex-1 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
                        asChild
                      >
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
