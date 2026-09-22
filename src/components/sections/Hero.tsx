import React from 'react';
import Container from '../ui/Container';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-24 bg-surface/30 grid-lines relative">
      <Container className="flex flex-col items-center justify-center text-center">
        <div className="border border-accent/30 bg-accent/5 px-4 py-1.5 uppercase text-accent tracking-widest text-sm font-semibold mb-6">
          BAJA SAE INDIA ALL-TERRAIN VEHICLE TEAM
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-text-primary mb-4 leading-none">
          TEAM KNOx
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mb-8 font-body">
          Rugged Engineering. Off-Road Dominance. Building high-performance All-Terrain Vehicles from the ground up.
        </p>
      </Container>
    </section>
  );
};

export default Hero;
