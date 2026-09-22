import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

export const Stats: React.FC = () => {
  return (
    <section id="stats" className="py-24 bg-surface/50 border-b border-surface">
      <Container>
        <SectionHeading title="Stats & Achievements" />
        <div className="text-center text-text-muted font-body text-base">
          <p>PLACEHOLDER: STATS COUNTERS & ACHIEVEMENTS</p>
        </div>
      </Container>
    </section>
  );
};

export default Stats;
