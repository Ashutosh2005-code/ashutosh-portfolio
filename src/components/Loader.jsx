import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader({ reducedMotion }) {
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setTimeout(() => setVisible(false), 680);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#05050a]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/35 bg-violet-500/10 shadow-[0_0_50px_rgba(139,92,246,0.3)]">
              <span className="font-mono text-xl font-semibold tracking-tight text-white">
                AA<span className="text-cyan-300">.</span>
              </span>
              <span className="absolute -inset-1 animate-ping rounded-2xl border border-cyan-400/20" />
            </div>
            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-violet-500 via-blue-400 to-cyan-300"
              />
            </div>
            <span className="font-mono text-xs tracking-[0.22em] text-[#9398af] uppercase">
              Loading Portfolio
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
