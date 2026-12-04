import { Code2, GraduationCap, BriefcaseBusiness } from 'lucide-react';
import { SectionWrapper } from '@/components/section-wrapper';
import { SectionHeading } from '@/components/section-heading';

const highlights = [
  {
    icon: Code2,
    title: 'Featured projects',
    detail: 'IcaShop and ThreatWatch',
  },
  {
    icon: GraduationCap,
    title: 'Computer Engineering',
    detail: 'BEng student at DIT',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Industrial practical training',
    detail: 'DIT Computer Center · Aug–Oct 2026',
  },
];

export function Achievements() {
  return (
    <SectionWrapper id="achievements" className="relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Highlights"
          subtitle="A few milestones from my studies and project work"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(({ icon: Icon, title, detail }) => (
            <article
              key={title}
              className="glass rounded-2xl p-6 flex items-start gap-4"
            >
              <div className="rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-3">
                <Icon className="h-6 w-6 text-cyan-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
