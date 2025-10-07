import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, X, CheckCircle, Award, ArrowLeft } from "lucide-react";
import StatsBar from "@/components/StatsBar";
import BingoBuddy from "@/components/BingoBuddy";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { completeLevelWithStars } from "@/utils/levelProgress";

const bins = [
  { id: "plastic", name: "Plastic", color: "from-primary to-secondary", emoji: "♻️" },
  { id: "paper", name: "Paper", color: "from-secondary to-accent", emoji: "📄" },
  { id: "metal", name: "Metal", color: "from-accent to-orange", emoji: "🔧" },
  { id: "glass", name: "Glass", color: "from-orange to-pink", emoji: "🍾" },
];

const allTrashItems = [
  // Plastic items
  { id: 1, name: "Plastic Bottle", type: "plastic", emoji: "🍼" },
  { id: 2, name: "Plastic Bag", type: "plastic", emoji: "🛍️" },
  { id: 3, name: "Plastic Cup", type: "plastic", emoji: "🥤" },
  { id: 4, name: "Plastic Toy", type: "plastic", emoji: "🧸" },
  { id: 5, name: "Plastic Container", type: "plastic", emoji: "📦" },
  { id: 6, name: "Plastic Straw", type: "plastic", emoji: "🥤" },
  { id: 7, name: "Shampoo Bottle", type: "plastic", emoji: "🧴" },
  
  // Paper items
  { id: 8, name: "Newspaper", type: "paper", emoji: "📰" },
  { id: 9, name: "Cardboard Box", type: "paper", emoji: "📦" },
  { id: 10, name: "Paper Bag", type: "paper", emoji: "🛍️" },
  { id: 11, name: "Magazine", type: "paper", emoji: "📖" },
  { id: 12, name: "Notebook", type: "paper", emoji: "📓" },
  { id: 13, name: "Paper Cup", type: "paper", emoji: "☕" },
  { id: 14, name: "Gift Wrap", type: "paper", emoji: "🎁" },
  
  // Metal items
  { id: 15, name: "Soda Can", type: "metal", emoji: "🥫" },
  { id: 16, name: "Tin Can", type: "metal", emoji: "🥫" },
  { id: 17, name: "Aluminum Foil", type: "metal", emoji: "🍽️" },
  { id: 18, name: "Metal Spoon", type: "metal", emoji: "🥄" },
  { id: 19, name: "Metal Lid", type: "metal", emoji: "🔘" },
  { id: 20, name: "Bottle Cap", type: "metal", emoji: "🔩" },
  { id: 21, name: "Metal Wire", type: "metal", emoji: "🔧" },
  
  // Glass items
  { id: 22, name: "Glass Jar", type: "glass", emoji: "🫙" },
  { id: 23, name: "Glass Bottle", type: "glass", emoji: "🍾" },
  { id: 24, name: "Glass Cup", type: "glass", emoji: "🥃" },
  { id: 25, name: "Glass Bowl", type: "glass", emoji: "🥣" },
  { id: 26, name: "Perfume Bottle", type: "glass", emoji: "💐" },
  { id: 27, name: "Mirror", type: "glass", emoji: "🪞" },
  { id: 28, name: "Light Bulb", type: "glass", emoji: "💡" },
];

const getItemsForLevel = (level: string) => {
  const shuffled = [...allTrashItems].sort(() => Math.random() - 0.5);
  
  switch(level) {
    case "beginner":
      return shuffled.slice(0, 5); // 5 items
    case "intermediate":
      return shuffled.slice(0, 15); // 15 items
    case "advanced":
      return shuffled.slice(0, 25); // 25 items
    default:
      return shuffled.slice(0, 5);
  }
};

const Game = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const level = searchParams.get("level") || "beginner";
  const levelId = parseInt(searchParams.get("id") || "1");
  const { toast } = useToast();
  
  // Load saved progress from localStorage
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem("bingoCoins");
    return saved ? parseInt(saved) : 30;
  });
  const [lives, setLives] = useState(5);
  const [score, setScore] = useState(0);
  const [currentItems, setCurrentItems] = useState(() => getItemsForLevel(level));
  const [showCelebration, setShowCelebration] = useState(false);
  const [buddyMessage, setBuddyMessage] = useState("Drag items to the correct bin!");
  const [timer, setTimer] = useState(() => {
    // Beginner: 60s, Intermediate: 90s, Advanced: 120s
    if (level === "advanced") return 120;
    if (level === "intermediate") return 90;
    return 60;
  });

  // Save coins whenever they change
  useEffect(() => {
    localStorage.setItem("bingoCoins", coins.toString());
  }, [coins]);

  useEffect(() => {
    if (timer > 0 && currentItems.length > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      handleGameOver();
    }
  }, [timer, currentItems]);

  const handleDrop = (itemId: number, binType: string) => {
    const item = currentItems.find((i) => i.id === itemId);
    if (!item) return;

    if (item.type === binType) {
      // Correct!
      setScore((s) => s + 10);
      setCoins((c) => c + 2);
      setCurrentItems((items) => items.filter((i) => i.id !== itemId));
      setBuddyMessage("🎉 Perfect! You're an eco hero!");
      
      toast({
        title: "Correct! +10 points",
        description: `Great job sorting ${item.name}!`,
      });

      if (currentItems.length === 1) {
        handleLevelComplete();
      }
    } else {
      // Wrong!
      const newLives = Math.max(0, lives - 1);
      setLives(newLives);
      setBuddyMessage("Oops! Try again, you can do it!");
      
      toast({
        variant: "destructive",
        title: "Wrong bin!",
        description: `${item.name} goes in the ${item.type} bin.`,
      });

      if (newLives === 0) {
        handleGameOver();
      }
    }
  };

  const handleLevelComplete = () => {
    setShowCelebration(true);
    setCoins((c) => c + 10);
    setBuddyMessage("🌟 Level Complete! You're amazing!");
    
    // Calculate stars based on performance (lives remaining)
    const starsEarned = lives >= 4 ? 3 : lives >= 2 ? 2 : 1;
    completeLevelWithStars(levelId, starsEarned);
    
    setTimeout(() => {
      navigate("/levels");
    }, 3000);
  };

  const handleGameOver = () => {
    toast({
      title: "Game Over!",
      description: "Don't worry, try again!",
    });
    setTimeout(() => navigate("/levels"), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/20 to-secondary/20 pb-8">
      <header className="p-4">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="outline"
            onClick={() => navigate("/levels")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="text-2xl font-black text-accent">
            ⏱️ {timer}s
          </div>
        </div>
        <StatsBar coins={coins} goldBars={0} lives={lives} />
      </header>

      <div className="px-4 max-w-6xl mx-auto">
        {/* BingoBuddy Message */}
        <motion.div
          key={buddyMessage}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-6"
        >
          <BingoBuddy message={buddyMessage} animate={false} />
        </motion.div>

        {/* Score */}
        <motion.div
          className="text-center mb-6"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
        >
          <p className="text-3xl font-black text-foreground">
            Score: <span className="text-accent">{score}</span>
          </p>
        </motion.div>

        {/* Trash Items */}
        <div className="mb-8 min-h-[150px]">
          <h3 className="text-xl font-bold text-center mb-4 text-foreground">
            Items to Sort
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {currentItems.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div
                  draggable
                  className="bg-white p-4 rounded-2xl shadow-lg text-center min-w-[100px] cursor-grab active:cursor-grabbing"
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", item.id.toString());
                  }}
                >
                  <div className="text-4xl mb-2">{item.emoji}</div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bins */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {bins.map((bin) => (
            <motion.div
              key={bin.id}
              whileHover={{ scale: 1.05 }}
              className={`bg-gradient-to-br ${bin.color} p-6 rounded-3xl shadow-xl cursor-pointer`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const itemId = parseInt(e.dataTransfer.getData("text"));
                handleDrop(itemId, bin.id);
              }}
            >
              <div className="text-center">
                <div className="text-5xl mb-3">{bin.emoji}</div>
                <Trash2 className="w-8 h-8 mx-auto mb-2 text-white" />
                <p className="font-bold text-white text-lg">{bin.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Celebration Modal */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="bg-white p-12 rounded-3xl shadow-2xl text-center"
            >
              <Award className="w-20 h-20 text-accent mx-auto mb-4 animate-bounce-in" />
              <h2 className="text-4xl font-black text-foreground mb-4">
                Level Complete! 🎉
              </h2>
              <p className="text-xl font-semibold text-muted-foreground">
                +10 Coins Earned!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Game;
