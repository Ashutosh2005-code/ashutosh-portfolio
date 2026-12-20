import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, Layers } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { useState } from 'react';

function ProjectPreview({ project }) {
  if (project.preview === 'ecommerce') {
    return (
      <div className="flex h-full flex-col bg-[#eeece5] px-5 pt-2.5 text-[#22241d]">
        <div className="flex items-center justify-between border-b border-black/10 pb-2 text-[9px] tracking-[0.1em]">
          <span className="font-display font-bold tracking-[0.14em]">FORM &amp; FIELD</span>
          <span className="hidden font-mono text-[8px] text-[#55574d] sm:inline">
            NEW · OBJECTS · JOURNAL
          </span>
          <span className="font-mono text-[8px] text-[#45473e]">BAG (0)</span>
        </div>
        <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] items-center gap-4 py-3">
          <div>
            <p className="font-mono text-[8px] tracking-[0.16em] text-[#66685e]">
              MADE FOR EVERYDAY
            </p>
            <p className="mt-1.5 font-display text-xl leading-[1.02] font-bold tracking-[-0.04em] sm:text-2xl">
              Find your
              <br />
              new favorite.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 border-b border-[#34362f] pb-0.5 font-mono text-[8px] tracking-[0.08em] text-[#34362f]">
              EXPLORE COLLECTION ↗
            </span>
          </div>
          <div className="relative flex h-full min-h-[112px] items-end justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#d9cab2] to-[#baa588] p-2">
            <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-[#d69f69] opacity-90" />
            <span className="relative mb-3 h-14 w-9 rounded-[42%_42%_48%_48%] bg-gradient-to-r from-[#676157] via-[#a79c87] to-[#5e5950] shadow-md">
              <span className="absolute -top-2 left-1/2 h-3 w-3.5 -translate-x-1/2 rounded-t bg-[#7d7466]" />
            </span>
            <span className="absolute bottom-2 left-2.5 font-mono text-[7px] tracking-[0.12em] text-white/90">
              CERAMIC / 01
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.preview === 'portfolio') {
    return (
      <div className="flex h-full flex-col bg-gradient-to-br from-[#090a16] via-[#101228] to-[#0a1324] px-5 pt-2.5 text-white">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px]">
          <span className="font-mono font-semibold text-white">
            AA<span className="text-cyan-300">.</span>
          </span>
          <span className="font-mono text-[8px] tracking-[0.14em] text-[#a7acc4]">
            WORK · SKILLS · CONTACT
          </span>
        </div>
        <div className="grid flex-1 grid-cols-[1.2fr_0.8fr] items-center gap-3 py-3">
          <div>
            <p className="font-mono text-[8px] tracking-[0.16em] text-cyan-300">
              ASHUTOSH ACHARYA
            </p>
            <p className="mt-1.5 font-display text-lg leading-[1.05] font-bold tracking-[-0.04em] sm:text-xl">
              React &amp; Frontend
              <br />
              <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                Portfolio.
              </span>
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1 font-mono text-[8px] text-[#c7cbdc]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              REACT · VITE · TAILWIND
            </span>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="h-20 w-20 animate-orbit rounded-full border border-violet-400/40 p-2 sm:h-24 sm:w-24">
              <div className="flex h-full w-full items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-br from-violet-500/35 via-blue-500/20 to-cyan-400/30 shadow-[0_0_28px_rgba(34,211,238,0.28)]">
                <span className="font-display text-xl font-bold text-white">A</span>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 pb-0">
          <div className="h-5 rounded-t bg-gradient-to-r from-violet-500/35 to-blue-500/20" />
          <div className="h-5 rounded-t bg-gradient-to-r from-blue-500/30 to-cyan-400/25" />
          <div className="h-5 rounded-t bg-gradient-to-r from-cyan-400/25 to-violet-500/25" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0e1022] to-[#080912] p-6 text-center">
      <Layers className="h-8 w-8 text-violet-300" />
      <p className="font-display text-sm font-semibold text-white">{project.title}</p>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group glass-panel relative flex flex-col overflow-hidden rounded-3xl transition-colors duration-300 hover:border-violet-400/45"
    >
      {/* Dynamic spotlight following cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spot.active
            ? `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(139, 92, 246, 0.14), rgba(34, 211, 238, 0.05) 40%, transparent 72%)`
            : 'none',
        }}
        aria-hidden="true"
      />

      {/* Preview Frame */}
      <div className="relative h-56 overflow-hidden border-b border-white/[0.08] bg-[#0a0b15] px-4 pt-4 sm:h-60 sm:px-5 sm:pt-5">
        <div className="ambient-orb-violet pointer-events-none absolute -top-12 right-0 h-40 w-40 opacity-60" />
        <div className="relative flex h-full flex-col overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-[#121320] shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:translate-y-0 group-hover:scale-[1.015] translate-y-1.5">
          <div className="flex h-7 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#18192a] px-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-300/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="truncate px-2 font-mono text-[10px] text-[#a1a6bc]">
              {project.title}
            </span>
            <span className="font-mono text-[10px] text-cyan-300/80">{project.number}</span>
          </div>
          <div className="min-h-0 flex-1">
            <ProjectPreview project={project} />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="relative flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-[0.14em] text-cyan-300 uppercase">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-white">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#b4b8cc] sm:text-[15px]">
          {project.description}
        </p>

        {project.purpose ? (
          <p className="mt-3 text-xs leading-relaxed text-[#a8adc4] sm:text-[13px]">
            <strong className="font-semibold text-white/90">Purpose:</strong>{' '}
            {project.purpose}
          </p>
        ) : null}

        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-xs leading-relaxed text-[#a8adc4]"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {project.implementation ? (
          <p className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 text-xs leading-relaxed text-[#b4b8cc]">
            <strong className="font-semibold text-cyan-200">My Implementation:</strong>{' '}
            {project.implementation}
          </p>
        ) : null}

        {project.deploymentNote ? (
          <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-[#9ea3ba]">
            Note: {project.deploymentNote}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-violet-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live Demo: ${project.title}`}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-4 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(99,102,241,0.7)] transition-all hover:brightness-110"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository: ${project.title}`}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-4 text-sm font-semibold text-[#eceef7] transition-all hover:border-cyan-400/45 hover:bg-cyan-400/10"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
