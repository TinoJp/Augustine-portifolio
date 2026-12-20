'use client';

import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/section-wrapper';
import { SectionHeading } from '@/components/section-heading';
import { GlassCard } from '@/components/glass-card';

interface SkillCategory {
  title: string;
  color: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  { title: 'Programming Languages', color: 'from-cyan-400 to-blue-500', skills: ['Java', 'C++', 'Python', 'JavaScript'] },
  { title: 'Backend Development', color: 'from-blue-400 to-indigo-500', skills: ['Spring Boot', 'REST APIs', 'JPA', 'Hibernate'] },
  { title: 'Databases', color: 'from-emerald-400 to-teal-500', skills: ['PostgreSQL', 'SQL', 'MySQL'] },
  { title: 'Web Technologies', color: 'from-orange-400 to-amber-500', skills: ['HTML', 'CSS', 'Next.js', 'TypeScript'] },
  { title: 'Cybersecurity', color: 'from-purple-400 to-pink-500', skills: ['Linux', 'Networking', 'Security Fundamentals', 'Digital Forensics Labs', 'OWASP Basics'] },
  { title: 'Development Tools', color: 'from-rose-400 to-red-500', skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Wireshark', 'Nmap'] },
];

export function Skills() {
  return (
    <SectionWrapper id="skills" className="relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <GlassCard glow="cyan" className="p-6 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`h-1 w-8 rounded-full bg-gradient-to-r ${category.color}`} />
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  <ul className="list-disc list-inside">
                    {category.skills.map((skill) => (
                      <li key={skill} className="text-sm">{skill}</li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
