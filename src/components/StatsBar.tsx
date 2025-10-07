import { motion } from "framer-motion";
import { Coins, Trophy, Heart } from "lucide-react";

interface StatsBarProps {
  coins: number;
  goldBars: number;
  lives: number;
  maxLives?: number;
}

const StatsBar = ({ coins, goldBars, lives, maxLives = 5 }: StatsBarProps) => {
  return (
    <div className="flex items-center justify-between gap-4 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg">
      {/* Gold Bars */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-2 bg-gradient-to-br from-accent to-orange px-4 py-2 rounded-xl"
      >
        <Trophy className="w-5 h-5 text-accent-foreground" />
        <span className="font-bold text-accent-foreground">{goldBars}</span>
      </motion.div>

      {/* Coins */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-2 bg-gradient-to-br from-primary to-secondary px-4 py-2 rounded-xl"
      >
        <Coins className="w-5 h-5 text-primary-foreground" />
        <span className="font-bold text-primary-foreground">{coins}</span>
      </motion.div>

      {/* Lives */}
      <div className="flex items-center gap-1">
        {Array.from({ length: maxLives }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Heart
              className={`w-6 h-6 ${
                i < lives
                  ? "fill-pink text-pink"
                  : "fill-muted text-muted"
              }`}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;
