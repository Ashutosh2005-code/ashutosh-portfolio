import { motion } from 'framer-motion';
import { RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category))],
    []
  );
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCat = activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.category,
        project.status,
        project.description,
        ...project.features,
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const resetFilters = () => {
    setActiveCategory('All');
    setQuery('');
  };

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="ambient-orb-violet pointer-events-none absolute top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-40" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Practical frontend &"
          accent="React projects."
          description="Recruiter-ready breakdowns of my deployed web projects—covering purpose, verified features, implementation notes, and source links."
        />

        {/* Filter & Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`relative min-h-[44px] rounded-xl px-4 text-xs font-semibold tracking-wide transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-white/10 bg-white/[0.03] text-[#a8adc4] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 shadow-[0_8px_24px_-8px_rgba(99,102,241,0.8)]"
                    />
                  ) : null}
                  {category}
                </button>
              );
            })}
          </div>

          <label className="relative block w-full sm:w-72">
            <span className="sr-only">Search projects by title, description, or technology</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9398af]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects or tech..."
              autoComplete="off"
              className="min-h-[44px] w-full rounded-xl border border-white/12 bg-white/[0.04] pr-4 pl-10 text-base text-white placeholder-[#9398af] backdrop-blur-md transition-colors focus:border-cyan-400/60 sm:text-sm"
            />
          </label>
        </motion.div>

        {/* Project Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center"
          >
            <Search className="h-9 w-9 text-violet-300/80" aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              No matching projects found
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#a8adc4]">
              Try a different keyword or reset the active category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-5 text-sm font-semibold text-violet-200 transition-colors hover:bg-violet-500/25"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
