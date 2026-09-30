import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { CONTACT_INFO } from '../../data/content';

export const JoinUs: React.FC = () => {
  return (
    <section id="recruit" className="py-24 bg-surface/50 relative overflow-hidden">
      <Container>
        <SectionHeading title="Join Team KNOx" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Recruitment Info Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-[#111111]/90 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <span className="text-sm font-heading font-extrabold text-orange-500 uppercase tracking-wider block mb-2">
                RECRUITMENT & CONTACT
              </span>
              <h3 className="text-3xl font-black font-heading text-white uppercase tracking-tight mb-4">
                Be Part of the Legacy
              </h3>
              <p className="text-neutral-300 font-body text-base leading-relaxed mb-6">
                Whether you are passionate about CAD design, FEA simulation, dynamic testing, electrical telemetry, or sponsorship management, Team KNOx welcomes dedicated minds every season.
              </p>

              <div className="space-y-4 pt-4 border-t border-neutral-800 text-sm sm:text-base font-body font-medium">
                <div className="flex items-start gap-3 text-neutral-300">
                  <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.address}</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-orange-500 font-bold">{CONTACT_INFO.email}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-800">
              <span className="text-sm font-heading font-bold text-neutral-400 block mb-2 uppercase tracking-wider">Official Handles</span>
              <div className="flex gap-2">
                {['IG', 'LI', 'YT', 'FB'].map((platform) => (
                  <motion.a
                    key={platform}
                    whileHover={{ scale: 1.1, backgroundColor: '#FF5500', color: '#FFFFFF' }}
                    href="#"
                    className="bg-neutral-900 border border-neutral-800 text-neutral-300 px-3.5 py-2 rounded-lg text-sm font-heading font-bold transition-colors"
                  >
                    {platform}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#111111]/90 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl"
          >
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <h4 className="text-xl font-heading font-black text-white uppercase mb-2">
                Send Us a Message
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">YOUR NAME</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body"
                  />
                </div>
                <div>
                  <label className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">INTERESTED DEPARTMENT</label>
                <select className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body cursor-pointer">
                  <option>Select Subsystem or Team Interest...</option>
                  <option>Steering & Suspension</option>
                  <option>Powertrain & Drivetrain</option>
                  <option>CAE & Structural Simulation</option>
                  <option>Braking Systems</option>
                  <option>Electrical & Telemetry</option>
                  <option>Marketing & Sponsorship</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">MESSAGE</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your background or inquiry..."
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 bg-orange-600 hover:bg-orange-500 text-white font-heading font-bold text-base uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                <span>Submit Inquiry</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default JoinUs;
