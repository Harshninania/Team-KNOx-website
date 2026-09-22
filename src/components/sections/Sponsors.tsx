import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

export const Sponsors: React.FC = () => {
  return (
    <section id="sponsors" className="py-24 bg-surface/50 border-b border-surface">
      <Container>
        <SectionHeading title="Our Sponsors" />
        <div className="text-center text-text-muted font-body text-base">
          <p>PLACEHOLDER: SPONSORS TIER GRID</p>
        </div>
      </Container>
    </section>
  );
};

export default Sponsors;
