import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { TEAM_INFO } from '../../data/content';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-transparent border-b border-neutral-800/40 relative overflow-hidden">
      <Container>
        <SectionHeading title="About Team KNOx" />
        <div className="max-w-4xl mx-auto bg-[#111111]/90 backdrop-blur-md border border-neutral-800 p-8 md:p-12 rounded-2xl shadow-2xl space-y-6 text-neutral-300 font-body leading-relaxed text-base md:text-lg">
          <p className="text-white font-bold text-lg md:text-xl border-l-4 border-red-600 pl-4 py-1">
            "{TEAM_INFO.mission}"
          </p>
          {TEAM_INFO.aboutStory.map((paragraph, idx) => (
            <p key={idx} className="text-neutral-300">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default About;
