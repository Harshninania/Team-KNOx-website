import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Shield, ChevronDown, ChevronUp } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import BrandText from '../ui/BrandText';
import TeamMemberCard from '../ui/TeamMemberCard';
import { TEAM_MEMBERS, DEPARTMENTS, sortTeamMembers } from '../../data/content';

const INITIAL_VISIBLE_COUNT = 6;

export const Team: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAll, setShowAll] = useState<boolean>(false);

  const categories = ['All', 'Core Leads', 'Subsystem Leads', 'Executive Committee', 'Engineers'];

  const filteredMembers = useMemo(() => {
    const filtered = TEAM_MEMBERS.filter((member) => {
      const matchesCategory =
        selectedCategory === 'All' || member.category === selectedCategory;
      const matchesDepartment =
        selectedDepartment === 'All' || member.department === selectedDepartment;
      const matchesSearch =
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.department.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesDepartment && matchesSearch;
    });

    return sortTeamMembers(filtered, selectedCategory);
  }, [selectedCategory, selectedDepartment, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;
  const hasMore = !isSearching && filteredMembers.length > INITIAL_VISIBLE_COUNT;
  const visibleMembers =
    showAll || isSearching
      ? filteredMembers
      : filteredMembers.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section id="team" className="py-24 bg-transparent border-b border-neutral-200/40 relative overflow-hidden">
      <Container>
        <SectionHeading title="Meet Team KNOx" theme="light" />

        {/* Filter Controls Bar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-12 bg-white/90 p-4 sm:p-5 rounded-2xl border border-neutral-200 backdrop-blur-md shadow-xl">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm sm:text-base font-body font-bold whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                    : 'text-neutral-800 hover:text-neutral-950 hover:bg-neutral-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Department Dropdown */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full xl:w-auto shrink-0">
            {/* Search Input */}
            <div className="relative flex-1 xl:w-60">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search member or role..."
                className="w-full bg-white border border-neutral-300 focus:border-orange-600 text-neutral-900 text-sm sm:text-base font-medium pl-11 pr-4 py-2.5 rounded-xl outline-none transition-colors font-body shadow-sm"
              />
            </div>

            {/* Department Select */}
            <div className="relative">
              <select
                value={selectedDepartment}
                onChange={(e) => {
                  setSelectedDepartment(e.target.value);
                  setShowAll(false);
                }}
                className="w-full sm:w-auto bg-white border border-neutral-300 focus:border-orange-600 text-neutral-900 text-sm sm:text-base px-4 py-2.5 rounded-xl outline-none cursor-pointer font-body transition-colors appearance-none pr-10 shadow-sm font-bold"
              >
                <option value="All">All Departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
              <Filter className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Member Cards Grid */}
        <AnimatePresence mode="popLayout">
          {visibleMembers.length > 0 ? (
            <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {visibleMembers.map((member, index) => (
                <TeamMemberCard key={member.id} member={member} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white/80 rounded-2xl border border-neutral-200 shadow-sm"
            >
              <p className="text-neutral-700 font-body text-lg font-medium">
                No team members found matching your search criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedDepartment('All');
                  setSearchQuery('');
                }}
                className="mt-4 text-base font-body text-orange-600 hover:underline uppercase tracking-wider font-bold"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show All / Show Less Toggle */}
        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-neutral-900 hover:bg-orange-600 text-white border border-neutral-800 hover:border-orange-500 font-heading font-bold text-sm uppercase tracking-widest rounded-full transition-all duration-200 shadow-lg"
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Show All {filteredMembers.length} Members</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Leadership Banner */}
        <div className="mt-16 bg-[#111111] text-white border border-neutral-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-orange-600/20 border border-orange-600/40 flex items-center justify-center text-orange-500 shrink-0">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white font-heading">
                Driven by passion, forged in the workshop.
              </h4>
              <p className="text-base text-neutral-300 font-body mt-1">
                Our multidisciplinary team spends thousands of hours designing, machining, and testing every single year.
              </p>
            </div>
          </div>
          <a
            href="#recruit"
            className="shrink-0 px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-body font-bold text-base uppercase tracking-widest rounded-xl transition-all shadow-md shadow-orange-600/30 hover:scale-105"
          >
            <BrandText text="Join Team KNOx" />
          </a>
        </div>
      </Container>
    </section>
  );
};

export default Team;
