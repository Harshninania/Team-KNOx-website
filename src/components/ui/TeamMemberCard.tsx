import React from 'react';
import { motion } from 'framer-motion';
import { Mail, User } from 'lucide-react';
import type { TeamMember } from '../../data/content';

interface TeamMemberCardProps {
  member: TeamMember;
  index: number;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, index }) => {
  // Generate initials for avatar fallback
  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group bg-[#111111]/95 backdrop-blur-md border border-neutral-800 hover:border-red-600/70 rounded-2xl p-4 transition-all duration-300 flex flex-row items-center gap-4 shadow-xl hover:shadow-red-600/15 overflow-hidden"
    >
      {/* Left Column: Compact Vertical Photo Container */}
      <div className="relative w-24 sm:w-28 md:w-32 aspect-[3/4] shrink-0 rounded-xl overflow-hidden bg-[#18181B] border border-neutral-800 group-hover:border-red-600/50 transition-colors shadow-inner flex items-center justify-center">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-neutral-800 to-neutral-900 flex flex-col items-center justify-center text-neutral-400 p-2 text-center group-hover:from-neutral-800 group-hover:to-red-950/40 transition-colors">
            <User className="w-7 h-7 mb-1 opacity-50 text-red-600 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-mono font-bold tracking-wider text-red-600">
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Right Column: Member Details */}
      <div className="flex flex-col justify-between py-1 flex-1 min-w-0">
        <div>
          {/* Full Name in Bold Uppercase */}
          <h4 className="text-base sm:text-lg font-black font-heading text-white tracking-wide uppercase leading-tight group-hover:text-red-500 transition-colors break-words">
            {member.name}
          </h4>

          {/* Role in Racing Red Accent */}
          <p className="text-red-500 font-bold text-xs sm:text-sm font-mono tracking-wide mt-1.5 leading-snug">
            {member.role}
          </p>

          {/* Department / Branch */}
          <p className="text-neutral-300 text-xs sm:text-sm font-body mt-1 leading-snug">
            {member.branch || member.department}
          </p>

          {/* Academic Year */}
          {member.academicYear && (
            <p className="text-neutral-400 text-xs font-body mt-0.5 font-mono">
              {member.academicYear}
            </p>
          )}
        </div>

        {/* Social Icons (LinkedIn & Mail) */}
        <div className="flex items-center gap-3 mt-3 pt-1">
          {member.linkedin && (
            <motion.a
              whileHover={{ scale: 1.2, color: '#EF4444' }}
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 transition-colors p-1 -ml-1"
              aria-label={`${member.name} LinkedIn`}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </motion.a>
          )}
          {member.email && (
            <motion.a
              whileHover={{ scale: 1.2, color: '#EF4444' }}
              href={`mailto:${member.email}`}
              className="text-neutral-400 transition-colors p-1"
              aria-label={`Email ${member.name}`}
            >
              <Mail className="w-4 h-4" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TeamMemberCard;
