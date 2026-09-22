import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-background border-b border-surface">
      <Container>
        <SectionHeading title="Gallery & Media" />
        <div className="text-center text-text-muted font-body text-base">
          <p>PLACEHOLDER: GALLERY, GAME & REEL EMBEDS</p>
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
