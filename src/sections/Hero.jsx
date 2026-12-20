import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { lazy, Suspense, useEffect, useState } from 'react';
import { CanvasErrorBoundary } from '../components/CanvasErrorBoundary';
import HeroFallback from '../components/HeroFallback';
import { profile } from '../data/portfolioData';
import { useMediaQuery } from '../hooks/useMediaQuery';

const HeroScene = lazy(() => import('../three/HeroScene'));

export default function Hero() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const show3D = isDesktop && !reducedMotion;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col justify-center overflow-x-clip pt-28 pb-16 sm:pt-32 lg:pt-24 lg:pb-12"
    >
      {/* Background atmospheric layers */}
      <div className="bg-playground-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]" />
      <div className="ambient-orb-violet pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full opacity-75" />
      <div className="ambient-orb-cyan pointer-events-none absolute top-1/4 -right-24 h-[420px] w-[420px] rounded-full opacity-55" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:px-10">
        {/* Left Copy */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-4 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profile.availability}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-[0.14em] text-cyan-300/95 uppercase sm:text-sm"
          >
            {profile.positioning.split('|').map((segment, idx, arr) => (
              <span key={segment.trim()} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <span>{segment.trim()}</span>
                {idx < arr.length - 1 ? (
                  <span className="hidden text-white/30 sm:inline" aria-hidden="true">|</span>
                ) : null}
              </span>
            ))}
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl leading-[1.06] font-bold tracking-[-0.04em] text-white sm:text-6xl lg:text-[60px]"
          >
            {profile.heroHeadlineStart}{' '}
            <span className="gradient-text">{profile.heroHeadlineAccent}</span>
          </motion.h1>

          {/* Accessible rotating role strip (no aria-live spam) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-6 flex flex-wrap items-center gap-3 text-sm sm:text-base"
          >
            <span className="font-mono text-xs tracking-[0.14em] text-[#9ea3ba] uppercase">
              Role //
            </span>
            <span className="sr-only">
              Roles: {profile.roles.join(', ')}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex min-h-[32px] items-center rounded-lg border border-violet-400/30 bg-violet-500/12 px-3 py-1 font-mono text-xs font-medium text-violet-200 sm:text-sm"
            >
              <motion.span
                key={profile.roles[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32 }}
              >
                {profile.roles[roleIndex]}
              </motion.span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#b4b8cc] sm:text-[17px]"
          >
            {profile.heroIntro}
          </motion.p>

          {/* Primary, Secondary & Resume CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[50px] items-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-6 text-sm font-semibold text-white shadow-[0_14px_38px_-12px_rgba(124,58,237,0.75)] transition-shadow hover:shadow-[0_18px_46px_-10px_rgba(34,211,238,0.45)]"
            >
              <span>Explore My Projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-white/14 bg-white/[0.04] px-5 text-sm font-semibold text-[#f4f4f9] backdrop-blur-md transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10"
            >
              <span>Let&apos;s Connect</span>
            </motion.a>
            <motion.a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-violet-400/30 bg-violet-500/10 px-5 text-sm font-semibold text-violet-100 backdrop-blur-md transition-colors hover:border-violet-300/60 hover:bg-violet-500/20"
            >
              <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>
          </motion.div>

          {/* Social quick links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.58 }}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#c7cbdc] transition-all hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#c7cbdc] transition-all hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Ashutosh"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#c7cbdc] transition-all hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <span className="ml-2 hidden h-px w-10 bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="hidden font-mono text-xs text-[#9398af] sm:inline">
              {profile.university}
            </span>
          </motion.div>
        </div>

        {/* Right Interactive 3D Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-[280px] w-full items-center justify-center sm:h-[360px] lg:h-[500px]"
        >
          {show3D ? (
            <CanvasErrorBoundary fallback={<HeroFallback />}>
              <Suspense fallback={<HeroFallback />}>
                <HeroScene />
              </Suspense>
            </CanvasErrorBoundary>
          ) : (
            <HeroFallback compact />
          )}
        </motion.div>
      </div>

      {/* Animated scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="relative z-10 mx-auto mt-10 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs tracking-[0.16em] text-[#a6abc2] uppercase transition-colors hover:border-cyan-400/40 hover:text-white lg:mt-6"
      >
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
        </motion.span>
        <span>Scroll to explore</span>
      </motion.a>
    </section>
  );
}
