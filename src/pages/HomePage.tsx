import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { OracleCard } from '@/components/OracleCard';
import { TECH_WORDS } from '@/lib/tech-words';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, RotateCcw } from 'lucide-react';
const LOGO_URL = 'https://vitchennai.hosting.acm.org/genAI/wp-content/uploads/2025/10/acm_logo_latest_transparant-removebg-preview-edited-1.png.webp';
export function HomePage() {
  const [currentWord, setCurrentWord] = useState<string | null>(null);
  const [isShuffling, setIsShuffling] = useState<boolean>(false);
  const [animationKey, setAnimationKey] = useState<number>(0);
  const handleShuffleComplete = useCallback(() => {
    setCurrentWord((prevWord) => {
      let newWord;
      do {
        newWord = TECH_WORDS[Math.floor(Math.random() * TECH_WORDS.length)];
      } while (newWord === prevWord && TECH_WORDS.length > 1);
      return newWord;
    });
    setIsShuffling(false);
  }, []);
  const handleReveal = () => {
    if (isShuffling) return;
    setIsShuffling(true);
    setCurrentWord(null);
    setAnimationKey((prev) => prev + 1);
  };
  const handleReset = () => {
    if (isShuffling) return;
    setCurrentWord(null);
  };
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden relative text-white">
      <div className="absolute inset-0 bg-black/50 z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="py-8 md:py-10 lg:py-12 flex flex-col items-center justify-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center space-y-4"
          >
            <img src={LOGO_URL} alt="Dumshal Arts Logo" className="w-40 h-32 object-contain mx-auto mb-4" />
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display tracking-wider [text-shadow:0_4px_20px_rgba(59,130,246,0.4)]">
              Dumshal Arts
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
              Unveil the language of tomorrow. Click the button to reveal a random word from the world of technology.
            </p>
          </motion.div>
          <OracleCard
            word={currentWord}
            isShuffling={isShuffling}
            animationKey={animationKey}
            onShuffleComplete={handleShuffleComplete}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Button
              onClick={handleReveal}
              disabled={isShuffling}
              size="lg"
              className="btn-gradient px-10 py-6 text-lg font-semibold rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 ease-in-out transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Wand2 className="mr-3 h-6 w-6" />
              {currentWord ? 'Reveal Another' : 'Reveal a Word'}
            </Button>
            <AnimatePresence>
              {currentWord && !isShuffling && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, ease: 'backOut' }}
                >
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    size="lg"
                    className="px-8 py-6 text-lg font-semibold rounded-full bg-transparent border-slate-500 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <RotateCcw className="mr-3 h-5 w-5" />
                    Reset
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      <footer className="absolute bottom-4 text-center text-sm text-slate-500 z-10">
        <p>Built with ❤️ at Cloudflare</p>
      </footer>
    </div>
  );
}