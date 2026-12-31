import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, FileText } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import BrandText from '../ui/BrandText';
import { SPONSORS, type Sponsor } from '../../data/content';

const SponsorCard: React.FC<{ sponsor: Sponsor }> = ({ sponsor }) => (
  <div className="shrink-0 w-64 sm:w-80 bg-[#111111]/90 backdrop-blur-md border border-neutral-800 hover:border-orange-500/70 rounded-2xl p-5 shadow-xl transition-all duration-300 group select-none flex flex-col justify-between">
    <div className="w-full h-36 sm:h-44 rounded-xl bg-white flex items-center justify-center p-5 overflow-hidden shadow-inner">
      <img
        src={sponsor.logoUrl}
        alt={`${sponsor.name} logo`}
        width={280}
        height={140}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <div className="mt-4 text-center">
      <p className="text-lg sm:text-xl font-heading font-black text-white group-hover:text-orange-400 uppercase tracking-wider transition-colors">
        {sponsor.name}
      </p>
      {sponsor.partnerRole && (
        <p className="mt-1.5 text-sm sm:text-base font-heading font-extrabold text-orange-400 uppercase tracking-wide">
          {sponsor.partnerRole}
        </p>
      )}
    </div>
  </div>
);

export const Sponsors: React.FC = () => {
  // Duplicate the sponsor list twice per half so even wide screens stay filled seamlessly
  const halfTrack = [...SPONSORS, ...SPONSORS];

  return (
    <section id="sponsors" className="py-24 bg-surface/50 border-b border-neutral-800/60 relative overflow-hidden">
      <Container>
        <SectionHeading title="Our Official Sponsors" />
      </Container>

      {/* Full-width Horizontal Sponsor Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="sponsor-marquee-wrapper sponsor-marquee-mask w-full overflow-hidden py-4"
      >
        <div className="sponsor-marquee-track">
          {/* First half */}
          <div className="flex items-stretch gap-6 pr-6">
            {halfTrack.map((sponsor, idx) => (
              <SponsorCard key={`a-${sponsor.name}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
          {/* Identical second half for seamless -50% loop */}
          <div className="flex items-stretch gap-6 pr-6" aria-hidden="true">
            {halfTrack.map((sponsor, idx) => (
              <SponsorCard key={`b-${sponsor.name}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
        </div>
      </motion.div>

      <Container>
        {/* Sponsor CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 bg-neutral-900/90 border border-neutral-800 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-600/40 flex items-center justify-center text-orange-500 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-heading">
                <BrandText text="Partner With Team KNOx" />
              </h4>
              <p className="text-xs text-neutral-400 font-body mt-0.5">
                Support top student engineers and showcase your brand on national motorsport tracks.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href="/Team%20KNOx%20Sponsorship.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full transition-all"
            >
              <FileText className="w-4 h-4 text-orange-500" />
              <span>View Brochure</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href="#recruit"
              className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-lg shadow-orange-600/30"
            >
              Become a Sponsor
            </motion.a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Sponsors;
