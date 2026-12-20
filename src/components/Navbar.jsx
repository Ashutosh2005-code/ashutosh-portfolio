import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navLinks, profile } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (event) => {
      if (menuOpen && navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'pt-3' : 'pt-4 sm:pt-5'
      }`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8 lg:px-10">
        <nav
          aria-label="Primary navigation"
          className={`flex h-16 items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border border-white/12 bg-[#070811]/82 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl'
              : 'border border-white/[0.06] bg-[#070811]/45 backdrop-blur-md'
          }`}
        >
          <a
            href="#home"
            aria-label={`${profile.name} home`}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/35 bg-gradient-to-br from-violet-500/25 via-blue-500/15 to-cyan-400/20 font-mono text-xs font-semibold text-white transition-transform duration-300 group-hover:rotate-6">
              {profile.brandMark}
            </span>
            <span className="font-mono text-sm font-semibold tracking-tight text-[#f4f4f9]">
              <span className="text-violet-400">&lt;</span>
              {profile.firstName}
              <span className="text-cyan-300"> /&gt;</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-[#a6abc2] hover:text-white'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-violet-400/35 bg-gradient-to-r from-violet-500/20 via-blue-500/15 to-cyan-400/15"
                    />
                  ) : null}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden min-h-[38px] items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 text-xs font-semibold tracking-wide text-cyan-200 transition-all hover:border-cyan-300/60 hover:bg-cyan-400/18 sm:inline-flex"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#f4f4f9] transition-colors hover:border-violet-400/45 hover:bg-violet-500/15 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 overflow-hidden rounded-2xl border border-white/12 bg-[#090a15]/96 p-3 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-violet-400/35 bg-gradient-to-r from-violet-500/20 to-cyan-400/10 text-white'
                          : 'border border-transparent text-[#b4b8cc] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                      ) : null}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
