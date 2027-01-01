import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Building2, Briefcase, Filter, Mail, Search } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import BrandText from '../components/ui/BrandText';
import { ALUMNI_FEED_URL, CONTACT_INFO, type AlumniMember } from '../data/content';
import { ALUMNI_DIRECTORY } from '../data/alumniData';

function normalizePhotoUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/) || trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (trimmed.includes('drive.google.com') && idMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${idMatch[1]}=w600`;
  }
  return trimmed;
}

function parseGvizResponse(rawText: string): AlumniMember[] {
  const trimmed = rawText.trim();
  if (trimmed.startsWith('[')) {
    const parsed = JSON.parse(trimmed);
    return Array.isArray(parsed)
      ? parsed.filter((item) => item && item.name && item.batch)
      : [];
  }

  const start = trimmed.indexOf('{');
  const end = trimmed.lastIndexOf('}');
  if (start === -1 || end === -1) return [];

  const json = JSON.parse(trimmed.slice(start, end + 1));
  const cols: Array<{ label?: string }> = json?.table?.cols || [];
  const rows: Array<{ c?: Array<{ v?: unknown; f?: string } | null> }> = json?.table?.rows || [];

  const findCol = (keywords: string[]) =>
    cols.findIndex((col) => {
      const label = String(col?.label || '').toLowerCase();
      return keywords.some((k) => label.includes(k));
    });

  const nameIdx = findCol(['name']);
  const batchIdx = findCol(['batch', 'year']);
  const orgIdx = findCol(['organization', 'company', 'org']);
  const desigIdx = findCol(['designation', 'role', 'position', 'title']);
  const emailIdx = findCol(['email']);
  const linkedinIdx = findCol(['linkedin']);
  const photoIdx = findCol(['photo', 'image']);
  const approvedIdx = findCol(['approved']);

  const cellText = (row: { c?: Array<{ v?: unknown; f?: string } | null> }, idx: number) => {
    if (idx < 0) return '';
    const cell = row?.c?.[idx];
    if (!cell) return '';
    if (cell.f !== undefined && cell.f !== null) return String(cell.f).trim();
    if (cell.v !== undefined && cell.v !== null) return String(cell.v).trim();
    return '';
  };

  return rows
    .filter((row) => {
      const name = cellText(row, nameIdx);
      if (!name) return false;
      if (approvedIdx !== -1) {
        return cellText(row, approvedIdx).toLowerCase() === 'true';
      }
      return true;
    })
    .map((row, idx) => ({
      id: `remote-${idx + 1}`,
      name: cellText(row, nameIdx),
      batch: cellText(row, batchIdx),
      organization: cellText(row, orgIdx) || undefined,
      designation: cellText(row, desigIdx) || undefined,
      email: cellText(row, emailIdx) || undefined,
      linkedin: cellText(row, linkedinIdx) || undefined,
      image: cellText(row, photoIdx) || undefined,
    }));
}

const AlumniCard: React.FC<{ alum: AlumniMember; index: number }> = ({ alum, index }) => {
  const [imgError, setImgError] = useState(false);
  const photoUrl = normalizePhotoUrl(alum.image);
  const initials = alum.name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const linkedinHref = alum.linkedin
    ? alum.linkedin.startsWith('http')
      ? alum.linkedin
      : `https://${alum.linkedin}`
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.25) }}
      whileHover={{ y: -5 }}
      className="bg-[#141416] border border-neutral-800 hover:border-orange-500/60 rounded-2xl p-4 sm:p-5 shadow-xl transition-all flex items-center gap-4 group"
    >
      {/* Left: Tall 3:4 Portrait Photo */}
      <div className="relative w-20 sm:w-24 aspect-[3/4] shrink-0 rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 group-hover:border-orange-500/50 flex items-center justify-center transition-colors">
        {photoUrl && !imgError ? (
          <img
            src={photoUrl}
            alt={alum.name}
            width={240}
            height={320}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-base sm:text-lg font-heading font-black text-orange-500 tracking-wider">
            {initials || 'TK'}
          </span>
        )}
      </div>

      {/* Right: Batch, Name, Designation, Organization & Links */}
      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div>
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">
            Batch {alum.batch}
          </span>

          <h3 className="text-lg sm:text-xl font-heading font-black text-white group-hover:text-orange-400 transition-colors mt-0.5 leading-snug break-words">
            {alum.name}
          </h3>

          {alum.designation && (
            <p className="text-xs sm:text-sm text-neutral-200 font-body font-medium mt-1 flex items-start gap-1.5 leading-snug">
              <Briefcase className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
              <span>{alum.designation}</span>
            </p>
          )}

          {alum.organization && (
            <p className="text-xs text-neutral-400 font-body mt-0.5 flex items-start gap-1.5 leading-snug">
              <Building2 className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
              <span>{alum.organization}</span>
            </p>
          )}
        </div>

        {(linkedinHref || alum.email) && (
          <div className="flex items-center gap-3 mt-3">
            {linkedinHref && (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${alum.name} LinkedIn`}
                className="text-neutral-400 hover:text-orange-500 transition-colors p-1 -ml-1"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            )}
            {alum.email && (
              <a
                href={`mailto:${alum.email}`}
                aria-label={`Email ${alum.name}`}
                className="text-neutral-400 hover:text-orange-500 transition-colors p-1"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const AlumniPage: React.FC = () => {
  const [remoteAlumni, setRemoteAlumni] = useState<AlumniMember[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('All');

  const feedUrl = (import.meta.env.VITE_ALUMNI_FEED_URL as string | undefined) || ALUMNI_FEED_URL;

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'Alumni | Team KNOx — IIT Roorkee BAJA SAE Team';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    if (!feedUrl) return;
    let cancelled = false;

    fetch(feedUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Failed to load alumni'))))
      .then((rawText) => {
        if (cancelled) return;
        setRemoteAlumni(parseGvizResponse(rawText));
      })
      .catch(() => {
        // Keep static directory on network error
      });

    return () => {
      cancelled = true;
    };
  }, [feedUrl]);

  // Merge Google Sheet responses with static 2011–2023 directory (deduplicating by name + batch)
  const alumniList = useMemo(() => {
    const merged = [...ALUMNI_DIRECTORY];
    const seen = new Set(
      merged.map((a) => `${a.name.trim().toLowerCase()}|${a.batch.trim()}`)
    );

    for (const remote of remoteAlumni) {
      const key = `${remote.name.trim().toLowerCase()}|${remote.batch.trim()}`;
      if (!seen.has(key)) {
        seen.add(key);
        merged.unshift(remote);
      } else {
        // Update matching entry if remote sheet has photo/email/org updates
        const idx = merged.findIndex(
          (a) => `${a.name.trim().toLowerCase()}|${a.batch.trim()}` === key
        );
        if (idx !== -1) {
          merged[idx] = {
            ...merged[idx],
            image: remote.image || merged[idx].image,
            email: remote.email || merged[idx].email,
            organization: remote.organization || merged[idx].organization,
            designation: remote.designation || merged[idx].designation,
            linkedin: remote.linkedin || merged[idx].linkedin,
          };
        }
      }
    }

    return merged.sort((a, b) => Number(b.batch) - Number(a.batch));
  }, [remoteAlumni]);

  const batches = useMemo(() => {
    const unique = Array.from(new Set(alumniList.map((a) => a.batch).filter(Boolean)));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, [alumniList]);

  const filteredAlumni = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return alumniList.filter((alum) => {
      const matchesBatch = selectedBatch === 'All' || alum.batch === selectedBatch;
      const matchesSearch =
        !q ||
        alum.name.toLowerCase().includes(q) ||
        alum.batch.toLowerCase().includes(q) ||
        (alum.organization || '').toLowerCase().includes(q) ||
        (alum.designation || '').toLowerCase().includes(q);
      return matchesBatch && matchesSearch;
    });
  }, [alumniList, selectedBatch, searchQuery]);

  return (
    <main className="min-h-screen bg-[#0d0d0f] pt-28 pb-24">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-mono font-bold text-orange-500 hover:text-orange-400 uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest bg-neutral-900 border border-neutral-800 px-3.5 py-1.5 rounded-full">
            {filteredAlumni.length} Alumni {selectedBatch !== 'All' ? `· Batch ${selectedBatch}` : '· 2011 – 2023'}
          </span>
        </div>

        <SectionHeading title="Our Alumni" className="mb-5" />

        <p className="text-center max-w-2xl mx-auto text-base sm:text-lg text-neutral-300 font-body leading-relaxed mb-10">
          <BrandText text="Built in the workshop, driven for life — the engineers and leaders who forged Team KNOx since 2009." />
        </p>

        {/* Search & Batch Filter Pills */}
        <div className="bg-[#141416] p-4 sm:p-5 rounded-2xl border border-neutral-800 mb-10 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, company, designation, or batch..."
              className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-sm sm:text-base pl-10 pr-4 py-2.5 rounded-xl outline-none transition-colors font-body"
            />
          </div>

          {/* Mobile: Compact Batch Dropdown */}
          <div className="relative sm:hidden">
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              aria-label="Filter by batch"
              className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-sm font-mono font-bold uppercase tracking-wider px-4 py-2.5 pr-10 rounded-xl outline-none cursor-pointer appearance-none"
            >
              <option value="All">All Batches ({alumniList.length})</option>
              {batches.map((batch) => (
                <option key={batch} value={batch}>
                  Batch {batch}
                </option>
              ))}
            </select>
            <Filter className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
          </div>

          {/* Desktop/Tablet: Batch Filter Pills */}
          <div className="hidden sm:flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedBatch('All')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                selectedBatch === 'All'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25'
                  : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
              }`}
            >
              All ({alumniList.length})
            </button>
            {batches.map((batch) => (
              <button
                key={batch}
                type="button"
                onClick={() => setSelectedBatch(batch)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                  selectedBatch === batch
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25'
                    : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
                }`}
              >
                {batch}
              </button>
            ))}
          </div>
        </div>

        {/* Alumni Grid */}
        {filteredAlumni.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {filteredAlumni.map((alum, idx) => (
              <AlumniCard key={alum.id || `${alum.name}-${idx}`} alum={alum} index={idx} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#141416] border border-neutral-800 rounded-2xl mb-14">
            <p className="text-neutral-400 font-body text-base">
              No alumni found matching your filter.
            </p>
          </div>
        )}

        {/* Reconnect CTA */}
        <div className="bg-neutral-900/90 border border-neutral-800 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h4 className="text-lg sm:text-xl font-bold text-white font-heading">
              <BrandText text="Are You a Team KNOx Alumnus?" />
            </h4>
            <p className="text-sm text-neutral-400 font-body mt-1">
              Reconnect with the current squad, mentor a subsystem, or share your journey with us.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={CONTACT_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full transition-colors"
            >
              Connect on LinkedIn
            </a>
            <Link
              to="/#recruit"
              className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-lg shadow-orange-600/30"
            >
              Reach Out
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
};

export default AlumniPage;
