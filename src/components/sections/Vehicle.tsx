import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

export const Vehicle: React.FC = () => {
  return (
    <section id="vehicle" className="py-24 bg-background border-b border-surface">
      <Container>
        <SectionHeading title="The Vehicle" />
        <div className="text-center text-text-muted font-body text-base">
          <p>PLACEHOLDER: VEHICLE SPECS & FEATURES</p>
        </div>
      </Container>
    </section>
  );
};

export default Vehicle;
