import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import BrandText from '../ui/BrandText';

export const Alumni: React.FC = () => {
  return (
    <section
      id="alumni"
      className="py-24 bg-[#0d0d0f]/95 border-b border-neutral-800/70 relative overflow-hidden"
    >
      <Container>
        <SectionHeading title="Our Alumni" className="mb-5" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto text-base sm:text-lg text-neutral-300 font-body leading-relaxed mb-10"
        >
          <BrandText text="Built in the workshop, driven for life — the engineers and leaders who forged Team KNOx since 2009." />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto bg-neutral-900/90 border border-neutral-800 hover:border-orange-500/50 transition-colors p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-2xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-600/40 flex items-center justify-center text-orange-500 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg sm:text-xl font-bold text-white font-heading">
                <BrandText text="Explore the Team KNOx Alumni Network" />
              </h4>
              <p className="text-sm text-neutral-400 font-body mt-0.5">
                Browse batches, connect on LinkedIn, and see the people behind our legacy.
              </p>
            </div>
          </div>

          <Link
            to="/alumni"
            className="shrink-0 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-lg shadow-orange-600/30 inline-flex items-center gap-2"
          >
            <span>View Alumni</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
};

export default Alumni;
