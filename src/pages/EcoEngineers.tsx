import { motion } from "framer-motion";
import { Hammer, Star, Sparkles } from "lucide-react";
import StatsBar from "@/components/StatsBar";
import NavigationFooter from "@/components/NavigationFooter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const craftableItems = [
  {
    name: "Bottle Planter",
    materials: ["5 Plastic Bottles"],
    coins: 20,
    unlocked: true,
    image: "🪴",
  },
  {
    name: "Paper Butterfly",
    materials: ["10 Paper Sheets"],
    coins: 15,
    unlocked: true,
    image: "🦋",
  },
  {
    name: "Can Robot",
    materials: ["8 Metal Cans"],
    coins: 25,
    unlocked: false,
    image: "🤖",
  },
  {
    name: "Glass Wind Chime",
    materials: ["5 Glass Bottles"],
    coins: 30,
    unlocked: false,
    image: "🎐",
  },
  {
    name: "Eco Trophy",
    materials: ["Mix of All"],
    coins: 50,
    unlocked: false,
    image: "🏆",
  },
  {
    name: "Recycled Art",
    materials: ["Creative Mix"],
    coins: 40,
    unlocked: false,
    image: "🎨",
  },
];

const EcoEngineers = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent/10 to-orange/10 pb-24">
      <header className="p-4">
        <StatsBar coins={30} goldBars={0} lives={5} />
      </header>

      <main className="px-4 py-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Hammer className="w-10 h-10 text-accent" />
            <h1 className="text-4xl font-black bg-gradient-to-r from-accent via-orange to-pink bg-clip-text text-transparent">
              Eco Engineers Workshop
            </h1>
            <Sparkles className="w-10 h-10 text-orange" />
          </div>
          <p className="text-lg font-semibold text-muted-foreground">
            Craft amazing items from recycled materials!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {craftableItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={item.unlocked ? { scale: 1.05, rotate: 2 } : {}}
            >
              <Card
                className={`p-6 rounded-3xl border-4 shadow-xl ${
                  item.unlocked
                    ? "bg-white/90 backdrop-blur-sm border-accent/30"
                    : "bg-muted/50 border-muted/40"
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`text-6xl ${
                      item.unlocked ? "animate-float" : "grayscale opacity-50"
                    }`}
                  >
                    {item.image}
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        item.unlocked ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {item.name}
                    </h3>
                    <div className="space-y-1">
                      {item.materials.map((material, i) => (
                        <p
                          key={i}
                          className="text-sm font-medium text-muted-foreground flex items-center gap-1"
                        >
                          <Star className="w-3 h-3" />
                          {material}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  disabled={!item.unlocked}
                  className={`w-full rounded-2xl font-bold ${
                    item.unlocked
                      ? "bg-gradient-to-r from-accent to-orange text-white hover:shadow-lg"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {item.unlocked ? `Craft for ${item.coins} 💰` : "🔒 Locked"}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-6 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl text-center"
        >
          <p className="text-lg font-bold text-foreground mb-2">
            🌟 Unlock more crafts by collecting trash! 🌟
          </p>
          <p className="text-sm text-muted-foreground">
            Each craft earns you badges and helps save the planet!
          </p>
        </motion.div>
      </main>

      <NavigationFooter />
    </div>
  );
};

export default EcoEngineers;
