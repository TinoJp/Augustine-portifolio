import { BookOpen } from 'lucide-react';
import { SectionWrapper } from '@/components/section-wrapper';
import { SectionHeading } from '@/components/section-heading';
import { GlassCard } from '@/components/glass-card';

export function Blog() {
  return (
    <SectionWrapper id="blog" className="relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Blog"
          subtitle="Notes and technical articles"
        />

        <GlassCard className="flex flex-col items-center p-8 text-center">
          <div className="mb-4 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-4">
            <BookOpen className="h-8 w-8 text-cyan-400" aria-hidden="true" />
          </div>
          <h3 className="font-semibold">Articles coming soon</h3>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            I’m preparing practical notes on backend development and cybersecurity. Published articles will appear here with working links.
          </p>
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
