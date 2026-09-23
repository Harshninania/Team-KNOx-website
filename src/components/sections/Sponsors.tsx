import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ExternalLink } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

export const Sponsors: React.FC = () => {
  const sponsorsData = [
    { name: 'Briggs & Stratton', tier: 'Title Sponsor', category: 'Powertrain Partner' },
    { name: 'ANSYS Software', tier: 'Gold Sponsor', category: 'CAE & Simulation' },
    { name: 'SolidWorks Dassault', tier: 'Gold Sponsor', category: 'CAD & 3D Modeling' },
    { name: 'Fox Factory Shocks', tier: 'Silver Sponsor', category: 'Suspension Systems' },
    { name: 'Lotus Engineering', tier: 'Silver Sponsor', category: 'Kinematics Software' },
    { name: 'BAJA SAE India', tier: 'Associate Sponsor', category: 'Official League' },
  ];

  return (
    <section id="sponsors" className="py-24 bg-surface/50 border-b border-neutral-800/60 relative overflow-hidden">
      <Container>
        <SectionHeading title="Our Official Sponsors" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sponsorsData.map((sponsor, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#111111]/90 backdrop-blur-md border border-neutral-800 hover:border-orange-500/60 p-6 rounded-2xl shadow-xl transition-all group relative"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/30">
                  {sponsor.tier}
                </span>
                <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-orange-500 transition-colors" />
              </div>

              <h4 className="text-xl font-heading font-black text-white group-hover:text-orange-500 transition-colors mb-1">
                {sponsor.name}
              </h4>
              <p className="text-xs font-mono text-neutral-400">
                {sponsor.category}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Sponsor CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 bg-neutral-900/90 border border-neutral-800 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-600/40 flex items-center justify-center text-orange-500 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-heading">Partner With Team KNOx</h4>
              <p className="text-xs text-neutral-400 font-body mt-0.5">
                Support top student engineers and showcase your brand on national motorsport tracks.
              </p>
            </div>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            href="#recruit"
            className="shrink-0 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-lg shadow-orange-600/30"
          >
            Become a Sponsor
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
};

export default Sponsors;
