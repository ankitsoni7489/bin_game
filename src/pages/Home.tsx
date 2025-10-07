import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import BingoBuddy from "@/components/BingoBuddy";
import StatsBar from "@/components/StatsBar";
import NavigationFooter from "@/components/NavigationFooter";
import parkBackground from "@/assets/park-background.png";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [coins] = useState(0);
  const [goldBars] = useState(0);
  const [lives] = useState(5);

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: `url(${parkBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header with Stats */}
        <header className="p-4">
          <StatsBar coins={coins} goldBars={goldBars} lives={lives} />
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            <div>
              <motion.h1
                className="text-5xl md:text-6xl font-black mb-4"
                style={{
                  background: "var(--gradient-rainbow)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Bingo Bin
              </motion.h1>
              <p className="text-2xl font-bold text-foreground/80">
                The Eco Recycling Adventure
              </p>
            </div>

            <BingoBuddy />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                size="lg"
                onClick={() => navigate("/levels")}
                className="text-2xl px-12 py-8 rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground font-black shadow-2xl hover:shadow-[0_0_50px_hsl(var(--primary)/0.8)] transition-all duration-300 group"
              >
                <Sparkles className="w-8 h-8 mr-3 group-hover:animate-spin-slow" />
                Sort & Play
                <Sparkles className="w-8 h-8 ml-3 group-hover:animate-spin-slow" />
              </Button>
            </motion.div>

            <motion.p
              className="text-lg font-semibold text-foreground/70"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌍 Let's save our planet together! 🌱
            </motion.p>
          </motion.div>
        </main>

        {/* Navigation Footer */}
        <NavigationFooter />
      </div>
    </div>
  );
};

export default Home;
