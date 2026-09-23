import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { VEHICLE_DETAILS } from '../../data/content';

export const Vehicle: React.FC = () => {
  return (
    <section id="vehicle" className="py-24 bg-background border-b border-neutral-800/60 relative overflow-hidden">
      <Container>
        <SectionHeading title="Flagship Vehicle Overview" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Info Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#111111]/90 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <span className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest block mb-2">
                FLAGSHIP ATV ARCHITECTURE
              </span>
              <h3 className="text-4xl font-black font-heading text-white uppercase tracking-tight mb-3">
                {VEHICLE_DETAILS.name}
              </h3>
              <p className="text-neutral-300 font-body text-base italic border-l-4 border-red-600 pl-3 mb-6">
                "{VEHICLE_DETAILS.tagline}"
              </p>

              <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-red-500" />
                <span>Engineered Innovations</span>
              </h4>

              <ul className="space-y-3">
                {VEHICLE_DETAILS.features.map((feat, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex items-start gap-2.5 text-sm text-neutral-300 font-body leading-relaxed"
                  >
                    <Zap className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Specs Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#111111]/90 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl"
          >
            <h4 className="text-sm font-mono font-bold text-red-500 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-red-500" />
              <span>Core Vehicle Parameters</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VEHICLE_DETAILS.specs.map((spec, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4, borderColor: 'rgba(220, 38, 38, 0.5)' }}
                  className="bg-neutral-900/90 p-4 rounded-2xl border border-neutral-800 transition-colors"
                >
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1">
                    {spec.label}
                  </span>
                  <span className="text-sm font-bold font-mono text-white leading-snug block">
                    {spec.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Vehicle;
