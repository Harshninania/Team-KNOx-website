import React from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { TEAM_INFO } from '../../data/content';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-transparent border-b border-neutral-800/40 relative overflow-hidden">
      <Container>
        <SectionHeading title="About Team KNOx" theme="light" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          whileHover={{ borderColor: 'rgba(255, 85, 0, 0.4)' }}
          className="max-w-4xl mx-auto bg-[#111111]/90 backdrop-blur-md border border-neutral-800 p-8 md:p-12 rounded-3xl shadow-2xl space-y-6 text-neutral-300 font-body leading-relaxed text-base md:text-lg transition-colors"
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white font-bold text-lg md:text-xl border-l-4 border-orange-500 pl-4 py-1"
          >
            "{TEAM_INFO.mission}"
          </motion.p>

          {TEAM_INFO.aboutStory.map((paragraph, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
              className="text-neutral-300"
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default About;
