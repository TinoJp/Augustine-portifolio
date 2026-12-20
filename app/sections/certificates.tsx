import { Award } from 'lucide-react';
import { SectionWrapper } from '@/components/section-wrapper';
import { SectionHeading } from '@/components/section-heading';
import { GlassCard } from '@/components/glass-card';

export function Certificates() {
  return (
    <SectionWrapper id="certificates" className="relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Certificates"
          subtitle="Verified credentials and completed courses"
        />

        <GlassCard className="flex flex-col items-center p-8 text-center">
          <div className="mb-4 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-4">
            <Award className="h-8 w-8 text-cyan-400" aria-hidden="true" />
          </div>
          <h3 className="font-semibold">No certificates published yet</h3>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            This section will list completed courses and certifications once their details and credentials are ready to share.
          </p>
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
