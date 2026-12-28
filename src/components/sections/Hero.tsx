import React from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center overflow-hidden bg-black text-white select-none"
    >
      {/* ───────────── BACKGROUND IMAGE LAYERS ───────────── */}

      {/* Image 1 — Ken Burns zoom + crossfade */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/main landing/main_hero_image.webp"
          alt=""
          width={1920}
          height={1440}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center animate-hero-bg-1"
          draggable={false}
        />
      </div>

      {/* Image 2 — Counter-phased Ken Burns */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/main landing/car2.webp"
          alt=""
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center animate-hero-bg-2"
          draggable={false}
        />
      </div>

      {/* ───────────── OVERLAYS ───────────── */}

      {/* Directional left-to-right gradient — heavy on text side, clear on vehicle side */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.15) 68%, rgba(0,0,0,0.08) 100%)',
        }}
      />

      {/* Subtle warm radial glow around vehicle area — draws eye without being obvious */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at 70% 55%, rgba(255,85,0,0.06) 0%, transparent 55%)',
        }}
      />

      {/* Top vignette for navbar readability */}
      <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-black/60 to-transparent z-[1]" />

      {/* Bottom vignette — blends hero into next section */}
      <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-[1]" />

      {/* ───────────── CONTENT ───────────── */}

      <div className="relative z-10 w-full flex flex-col justify-center h-full px-6 sm:px-12 md:px-[8vw] lg:px-[9vw]">
        <div className="max-w-2xl">

          {/* ── Racing Accent Stripe ── */}
          <div
            className="hero-stripe h-[3px] bg-orange-500 rounded-full mb-7 hero-text-reveal"
            style={{ animationDelay: '0.1s' }}
          />

          {/* ── Eyebrow ── */}
          <p
            className="hero-text-reveal text-orange-400 font-heading font-extrabold uppercase tracking-[0.22em] text-[11px] sm:text-[13px] md:text-[14px] mb-5 flex items-center gap-2.5"
            style={{ animationDelay: '0.25s' }}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-orange-500" />
            OFFICIAL OFF-ROAD RACING TEAM OF IIT ROORKEE
          </p>

          {/* ── Main Headline ── */}
          <h1
            className="text-[36px] sm:text-[52px] md:text-[64px] lg:text-[76px] font-black font-display text-white leading-[0.98] tracking-[-0.02em] mb-7 drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
          >
            Where the{' '}
            <span className="font-handwriting not-italic text-orange-500 text-[48px] sm:text-[66px] md:text-[80px] lg:text-[92px] inline-block -rotate-2 mx-1 tracking-normal normal-case leading-none drop-shadow-[0_2px_20px_rgba(255,85,0,0.4)]">
              road
            </span>{' '}
            ends,
            <br />
            our{' '}
            <span className="text-orange-500">drive</span>{' '}
            begins.
          </h1>

          {/* ── Sub-tagline ── */}
          <p
            className="hero-text-reveal text-[18px] sm:text-[22px] md:text-[26px] text-neutral-200 font-body font-medium tracking-wide leading-relaxed max-w-lg"
            style={{ animationDelay: '0.6s' }}
          >
            No shortcuts. No pavement. Pure off-road grit.
          </p>

          {/* ── CTA Row ── */}
          <div
            className="hero-text-reveal flex flex-wrap items-center gap-4 mt-10"
            style={{ animationDelay: '0.8s' }}
          >
            <a
              href="#garage"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-orange-600 hover:bg-orange-500 text-white font-heading font-extrabold text-sm uppercase tracking-widest rounded-lg transition-all duration-200 shadow-lg shadow-orange-600/25 hover:shadow-orange-500/40 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Explore the Garage
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/20 hover:border-orange-500/50 font-heading font-bold text-sm uppercase tracking-widest rounded-lg backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* ───────────── SCROLL INDICATOR ───────────── */}

      <a
        href="#about"
        className="hero-text-reveal absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        style={{ animationDelay: '1.2s' }}
      >
        <span className="text-[10px] sm:text-[11px] font-heading font-bold text-neutral-400 uppercase tracking-[0.3em]">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-orange-500 hero-scroll-bounce" />
      </a>

      {/* ───────────── BOTTOM RACING STRIPE ───────────── */}

      <div className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50 z-10" />
    </section>
  );
};

export default Hero;
