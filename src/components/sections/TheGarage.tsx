import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Image as ImageIcon, Trophy } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { GARAGE_VEHICLES, GARAGE_RESULTS } from '../../data/content';

export const TheGarage: React.FC = () => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    GARAGE_VEHICLES.find((v) => v.id === 'adreno-knight')?.id || GARAGE_VEHICLES[0].id
  );

  const selectedVehicle = GARAGE_VEHICLES.find((v) => v.id === selectedVehicleId) || GARAGE_VEHICLES[0];

  // Helper function to split number and unit from spec strings (e.g. "151 kg" -> { num: "151", unit: "kg" })
  const parseValUnit = (str: string) => {
    if (!str) return { num: 'N/A', unit: '' };
    const match = str.match(/^([\d.]+)\s*(.*)$/);
    if (match) {
      return { num: match[1], unit: match[2] };
    }
    return { num: str, unit: '' };
  };

  return (
    <section id="garage" className="py-24 bg-[#F8F9FA] border-b border-slate-200/60 relative overflow-hidden">
      {/* Background Grid Pattern & Subtle Watermark */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14rem] md:text-[20rem] font-black font-heading text-slate-200/35 select-none pointer-events-none whitespace-nowrap tracking-tighter">
        THE GARAGE
      </div>

      <Container className="relative z-10">
        <SectionHeading title="THE GARAGE" theme="light" />

        {/* Vehicle Generation Tabs */}
        <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
          {GARAGE_VEHICLES.map((vehicle) => {
            const isActive = vehicle.id === selectedVehicleId;
            return (
              <button
                key={vehicle.id}
                onClick={() => setSelectedVehicleId(vehicle.id)}
                className={`relative px-6 py-3 rounded-full text-sm sm:text-base font-body font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-orange-600 text-white border border-orange-600 shadow-md shadow-orange-600/20 scale-105'
                    : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-50 border border-slate-200/90 shadow-xs'
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${isActive ? 'bg-white' : 'bg-orange-500'}`} />
                <span>{vehicle.name} <span className={isActive ? 'text-white/80' : 'text-slate-400'}>({vehicle.year})</span></span>
              </button>
            );
          })}
        </div>

        {/* Main Garage Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedVehicle.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left Column (7 cols): Main Vehicle Specs Card */}
            <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl shadow-slate-200/40">
              {/* Corner Metadata Marks */}
              <div className="flex flex-wrap justify-between items-center gap-2 text-xs sm:text-sm font-heading font-bold mb-4 text-slate-400">
                <span className="tracking-wider">+ SPEC_CAD_V2</span>
                <span className="flex items-center gap-1.5 text-emerald-600 font-bold tracking-wider">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  SYS_REV_{selectedVehicle.year}
                </span>
              </div>

              <div>
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-4 mb-2">
                  <div>
                    <span className="text-sm sm:text-base font-heading font-extrabold tracking-wider text-orange-600 uppercase block mb-1">
                      {selectedVehicle.year} GENERATION
                    </span>
                    <h3 className="text-3xl sm:text-5xl font-black font-heading text-slate-900 tracking-tight uppercase">
                      {selectedVehicle.name}
                    </h3>
                  </div>

                  <span className="self-start shrink-0 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600">
                    {selectedVehicle.type}
                  </span>
                </div>

                {/* Tagline Quote */}
                <p className="text-slate-600 text-base sm:text-lg font-serif italic mb-6">
                  "{selectedVehicle.tagline}"
                </p>

                {/* Vehicle CAD/Image Box */}
                <div className="relative aspect-[16/9] w-full rounded-2xl bg-black border border-slate-900 overflow-hidden flex items-center justify-center p-4 shadow-inner mb-6">
                  {/* Camera Frame Top Left Overlay Tag */}
                  <div className="absolute top-3 left-4 text-sm font-heading font-bold text-orange-500/90 tracking-wider z-20 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-orange-500" />
                    CAM_01 // CHASSIS_FRAME_LOCK
                  </div>

                  {/* Chassis Specs Bottom Right Overlay Tag */}
                  <div className="absolute bottom-3 right-4 text-sm font-heading font-bold text-slate-300 bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg z-20">
                    ROLL_CAGE: CHROMOLY 4130
                  </div>

                  {/* Vehicle Image */}
                  <img
                    src={selectedVehicle.imagePlaceholder}
                    alt={selectedVehicle.name}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 w-full h-full object-contain rounded-xl filter drop-shadow-2xl"
                    onError={(e) => {
                      const target = e.target as HTMLElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />

                  {/* Image Fallback */}
                  <div className="hidden relative z-10 flex-col items-center justify-center text-center p-6">
                    <div className="w-12 h-12 rounded-full bg-slate-900 border border-orange-600/40 flex items-center justify-center text-orange-500 mb-2">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-heading text-white font-bold uppercase tracking-wider">
                      {selectedVehicle.name} CAD render
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Spec Cards Strip */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50/90 p-3.5 rounded-2xl border border-slate-100 text-center">
                  <span className="text-sm font-heading uppercase tracking-wider text-slate-600 block mb-1 font-bold">
                    TOP SPEED
                  </span>
                  <div className="flex items-baseline justify-center">
                    <span className="text-2xl sm:text-3xl font-black font-heading text-orange-600">
                      {parseValUnit(selectedVehicle.topSpeed || 'N/A').num}
                    </span>
                    <span className="text-sm font-body text-slate-500 ml-1 font-semibold">
                      {parseValUnit(selectedVehicle.topSpeed || 'N/A').unit || 'kmph'}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50/90 p-3.5 rounded-2xl border border-slate-100 text-center">
                  <span className="text-sm font-heading uppercase tracking-wider text-slate-600 block mb-1 font-bold">
                    DRIVETRAIN
                  </span>
                  <div className="flex items-baseline justify-center">
                    <span className="text-2xl sm:text-3xl font-black font-heading text-slate-900">
                      {parseValUnit(selectedVehicle.drivetrain || '2 WD').num}
                    </span>
                    <span className="text-sm font-body text-slate-500 ml-1 font-semibold">
                      {parseValUnit(selectedVehicle.drivetrain || '2 WD').unit || 'WD'}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50/90 p-3.5 rounded-2xl border border-slate-100 text-center">
                  <span className="text-sm font-heading uppercase tracking-wider text-slate-600 block mb-1 font-bold">
                    DRY WEIGHT
                  </span>
                  <div className="flex items-baseline justify-center">
                    <span className="text-2xl sm:text-3xl font-black font-heading text-slate-900">
                      {parseValUnit(selectedVehicle.mass || 'NA').num}
                    </span>
                    {parseValUnit(selectedVehicle.mass || 'NA').unit && (
                      <span className="text-sm font-body text-slate-500 ml-1 font-semibold">
                        {parseValUnit(selectedVehicle.mass || 'NA').unit}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Technical Specs Sheet & Highlights */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              
              {/* Technical Specifications Sheet */}
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/40">
                <h4 className="text-sm sm:text-base font-heading font-extrabold uppercase tracking-wider text-orange-600 mb-5 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-orange-600" />
                  <span>TECHNICAL SPECIFICATIONS SHEET</span>
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  {selectedVehicle.specs.map((spec, idx) => {
                    const { num, unit } = parseValUnit(spec.value);
                    const isOrangeAccent = spec.label.toLowerCase().includes('top speed') || spec.label.toLowerCase().includes('ground clearance');

                    return (
                      <div
                        key={idx}
                        className="bg-slate-50/90 p-3.5 rounded-2xl border border-slate-100 flex flex-col justify-between"
                      >
                        <span className="text-sm font-heading text-slate-600 uppercase tracking-wider block mb-1 font-bold">
                          {spec.label}
                        </span>
                        <div className="flex items-baseline">
                          <span className={`text-xl sm:text-2xl font-black font-heading ${isOrangeAccent ? 'text-orange-600' : 'text-slate-900'}`}>
                            {num}
                          </span>
                          {unit && (
                            <span className="text-sm font-body text-slate-500 ml-1 font-semibold">
                              {unit}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Key Innovations & Highlights */}
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/40 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm sm:text-base font-heading font-extrabold uppercase tracking-wider text-orange-600 mb-5 flex items-center gap-2">
                    <span className="text-orange-600 text-base font-black">☆</span>
                    <span>KEY INNOVATIONS & HIGHLIGHTS</span>
                  </h4>

                  <ul className="space-y-3.5">
                    {selectedVehicle.innovations.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-medium">
                        <span className="text-orange-600 font-bold font-mono text-base shrink-0 mt-0.5">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-sm font-heading font-bold text-slate-700">
                  <span>BAJA SAE INDIA</span>
                  <span className="text-xs sm:text-sm font-heading font-bold text-orange-600 bg-orange-50 border border-orange-200/80 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-600" />
                    Tested in Indore
                  </span>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* BAJA SAE Competition Results */}
        <div className="mt-14">
          <div className="flex items-center justify-center gap-2.5 mb-8">
            <Trophy className="w-5 h-5 text-orange-600" />
            <h3 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase tracking-wider">
              BAJA SAE Track &amp; Static Results
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GARAGE_RESULTS.map((seasonBlock) => (
              <div
                key={seasonBlock.season}
                className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-xl shadow-slate-200/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-heading font-extrabold uppercase tracking-wider text-orange-600 block">
                        {seasonBlock.season}
                      </span>
                      <h4 className="text-2xl font-heading font-black text-slate-900 uppercase tracking-tight mt-0.5">
                        {seasonBlock.vehicle}
                      </h4>
                    </div>
                    <span className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200/80 flex items-center justify-center text-orange-600 shrink-0">
                      <Trophy className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {seasonBlock.results.map((item) => (
                      <div
                        key={`${seasonBlock.season}-${item.event}`}
                        className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border ${
                          item.highlight
                            ? 'bg-orange-50/80 border-orange-200/80'
                            : 'bg-slate-50/90 border-slate-100'
                        }`}
                      >
                        <span
                          className={`text-sm font-heading font-bold uppercase tracking-wide ${
                            item.highlight ? 'text-slate-900' : 'text-slate-700'
                          }`}
                        >
                          {item.event}
                        </span>
                        <span
                          className={`text-base font-heading font-black ${
                            item.highlight ? 'text-orange-600' : 'text-slate-900'
                          }`}
                        >
                          {item.rank}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TheGarage;
