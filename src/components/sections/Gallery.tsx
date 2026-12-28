import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Play, Image as ImageIcon } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { GALLERY_ITEMS } from '../../data/content';

export const Gallery: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'game':
        return Gamepad2;
      case 'video':
        return Play;
      default:
        return ImageIcon;
    }
  };

  return (
    <section id="gallery" className="py-24 bg-background border-b border-neutral-800/60 relative overflow-hidden">
      <Container>
        <SectionHeading title="Gallery & Media" theme="light" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => {
            const IconComp = getIcon(item.type);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-[#111111]/90 backdrop-blur-md border border-neutral-800 hover:border-orange-500/60 rounded-3xl p-6 shadow-2xl flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden mb-5 flex items-center justify-center group-hover:border-orange-500/40 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block mb-1">
                    {item.type.toUpperCase()}
                  </span>
                  <h4 className="text-xl font-heading font-black text-white group-hover:text-orange-500 transition-colors mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-400 font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <motion.button
                  whileHover={{ x: 4 }}
                  className="mt-6 flex items-center gap-2 text-xs font-mono font-bold text-orange-500 uppercase tracking-widest group-hover:underline"
                >
                  <span>EXPLORE CONTENT</span>
                  <span>→</span>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
