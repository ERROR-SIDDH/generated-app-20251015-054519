import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
interface OracleCardProps {
  word: string | null;
  isShuffling: boolean;
  animationKey: number;
  onShuffleComplete: () => void;
}
const CARD_COUNT = 5;
export function OracleCard({
  word,
  isShuffling,
  animationKey,
  onShuffleComplete,
}: OracleCardProps) {
  const shuffleTargets = React.useMemo(() => {
    return Array.from({ length: CARD_COUNT }).map(() => ({
      x: (Math.random() - 0.5) * 400,
      y: (Math.random() - 0.5) * 200,
      rotate: (Math.random() - 0.5) * 90,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animationKey]);
  return (
    <div className="relative h-64 w-48 flex items-center justify-center">
      <AnimatePresence>
        {isShuffling &&
          shuffleTargets.map((target, i) => (
            <motion.div
              key={`${animationKey}-${i}`}
              className="absolute h-64 w-48 bg-secondary rounded-2xl shadow-lg border border-border"
              initial={{
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
                opacity: 1,
              }}
              animate={{
                ...target,
                scale: 0.8,
                opacity: 0,
              }}
              transition={{
                duration: 0.8,
                ease: 'circOut',
                delay: i * 0.05,
              }}
              onAnimationComplete={() => {
                if (i === CARD_COUNT - 1) {
                  onShuffleComplete();
                }
              }}
            />
          ))}
      </AnimatePresence>
      <AnimatePresence>
        {word && !isShuffling && (
          <motion.div
            key={word}
            initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -50, scale: 0.8, rotateX: 90 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ perspective: 1000 }}
          >
            <Card className="h-64 w-48 bg-card/80 backdrop-blur-sm border-border shadow-2xl flex items-center justify-center rounded-2xl">
              <CardContent className="p-6 text-center">
                <p className="text-3xl font-bold text-primary-foreground font-sans">
                  {word}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
      {!word && !isShuffling && (
        <Card className="h-64 w-48 bg-secondary/50 border-dashed border-border flex items-center justify-center rounded-2xl">
          <CardContent className="p-4 text-center">
            <p className="text-muted-foreground">Click to reveal</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}