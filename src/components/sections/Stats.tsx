import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Wrench, Award } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { STATS, ACHIEVEMENTS } from '../../data/content';

export const Stats: React.FC = () => {
  const statIcons = [Wrench, Users, Trophy, Award];

  return (
    <section id="stats" className="py-24 bg-surface/50 border-b border-neutral-800/60 relative overflow-hidden">
      <Container>
        <SectionHeading title="Stats & Achievements" />

        {/* 4 Key Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat, idx) => {
            const IconComponent = statIcons[idx % statIcons.length];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-[#111111]/90 backdrop-blur-md border border-neutral-800 hover:border-red-600/60 p-6 rounded-2xl shadow-xl transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 rounded-bl-full pointer-events-none group-hover:bg-red-600/10 transition-colors" />
                <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-600/30 flex items-center justify-center text-red-500 mb-4 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex items-baseline gap-1 mb-1 font-heading">
                  <span className="text-4xl sm:text-5xl font-black text-white group-hover:text-red-500 transition-colors">
                    {stat.value}
                  </span>
                  <span className="text-2xl font-bold text-red-600">{stat.suffix}</span>
                </div>
                <p className="text-sm font-mono text-neutral-400 font-medium tracking-wide uppercase">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Achievements Timeline Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="bg-[#111111]/90 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 shadow-2xl"
        >
          <h3 className="text-xl font-heading font-black text-white uppercase tracking-wider mb-6 border-l-4 border-red-600 pl-3">
            Key Competition Milestones
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
                whileHover={{ y: -4 }}
                className="bg-neutral-900/90 p-5 rounded-2xl border border-neutral-800 hover:border-red-600/40 transition-colors"
              >
                <span className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest block mb-1">
                  SEASON {item.year}
                </span>
                <h4 className="text-lg font-heading font-bold text-white mb-2">
                  {item.result}
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-body">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Stats;
