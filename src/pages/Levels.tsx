import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Lock, Trophy } from "lucide-react";
import StatsBar from "@/components/StatsBar";
import NavigationFooter from "@/components/NavigationFooter";
import { Button } from "@/components/ui/button";
import { getLevelProgress, isLevelUnlocked } from "@/utils/levelProgress";

const Levels = () => {
  const navigate = useNavigate();
  const [coins] = useState(() => {
    const saved = localStorage.getItem("bingoCoins");
    return saved ? parseInt(saved) : 30;
  });
  const [goldBars] = useState(0);
  const [lives] = useState(5);
  const [progress, setProgress] = useState(getLevelProgress());

  useEffect(() => {
    setProgress(getLevelProgress());
  }, []);

  const levelCategories = [
    {
      title: "Beginner",
      color: "from-primary to-secondary",
      levels: Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        stars: progress.stars[i + 1] || 0,
        locked: !isLevelUnlocked(i + 1),
      })),
    },
    {
      title: "Intermediate",
      color: "from-secondary to-accent",
      levels: Array.from({ length: 10 }, (_, i) => ({
        id: i + 11,
        stars: progress.stars[i + 11] || 0,
        locked: !isLevelUnlocked(i + 11),
      })),
    },
    {
      title: "Advanced",
      color: "from-accent to-orange",
      levels: Array.from({ length: 10 }, (_, i) => ({
        id: i + 21,
        stars: progress.stars[i + 21] || 0,
        locked: !isLevelUnlocked(i + 21),
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/10 to-secondary/20 pb-24">
      <header className="p-4">
        <StatsBar coins={coins} goldBars={goldBars} lives={lives} />
      </header>

      <main className="px-4 py-8 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black text-center mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
        >
          Choose Your Level
        </motion.h1>

        <div className="space-y-12">
          {levelCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: catIndex * 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-2xl font-bold text-foreground">
                  {category.title}
                </h2>
                <Trophy className={`w-6 h-6 text-accent`} />
              </div>

              <div className="grid grid-cols-5 gap-3">
                {category.levels.map((level, index) => (
                  <motion.div
                    key={level.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: catIndex * 0.2 + index * 0.05 }}
                    whileHover={!level.locked ? { scale: 1.1, rotate: 5 } : {}}
                    whileTap={!level.locked ? { scale: 0.95 } : {}}
                  >
                    <Button
                      onClick={() => {
                        if (!level.locked) {
                          const levelType = category.title.toLowerCase();
                          navigate(`/game?level=${levelType}&id=${level.id}`);
                        }
                      }}
                      disabled={level.locked}
                      className={`w-full aspect-square rounded-2xl ${
                        level.locked
                          ? "bg-muted text-muted-foreground"
                          : `bg-gradient-to-br ${category.color} text-white font-black shadow-lg hover:shadow-2xl`
                      } relative`}
                    >
                      {level.locked ? (
                        <Lock className="w-8 h-8" />
                      ) : (
                        <>
                          <span className="text-2xl">{level.id}</span>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                            {Array.from({ length: 3 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < level.stars
                                    ? "fill-accent text-accent"
                                    : "fill-muted text-muted"
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <NavigationFooter />
    </div>
  );
};

export default Levels;
