import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolioData';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative border-t border-white/[0.08] bg-[#040408]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-5 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <a
                href="#home"
                aria-label={`${profile.name} home`}
                className="inline-flex items-center gap-2.5 font-mono text-sm font-semibold text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15 text-xs">
                  {profile.brandMark}
                </span>
                <span>
                  <span className="text-violet-400">&lt;</span>
                  {profile.name}
                  <span className="text-cyan-300"> /&gt;</span>
                </span>
              </a>
              <p className="mt-3 max-w-md text-sm text-[#9ea3ba]">
                {profile.footerTagline}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#c7cbdc] transition-all hover:border-violet-400/45 hover:bg-violet-500/15 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#c7cbdc] transition-all hover:border-cyan-400/45 hover:bg-cyan-500/15 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#c7cbdc] transition-all hover:border-blue-400/45 hover:bg-blue-500/15 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-[#9398af]">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-2 gap-y-1 sm:gap-x-5">
              {navLinks.slice(1).map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-2 text-xs text-[#a2a7bd] transition-colors hover:text-white sm:min-h-0 sm:px-0 sm:py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#0e1020]/90 text-white shadow-[0_14px_35px_-12px_rgba(0,0,0,0.85)] backdrop-blur-lg transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
