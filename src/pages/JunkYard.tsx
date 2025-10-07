import { motion } from "framer-motion";
import { Recycle, Trash2, Battery, Lightbulb } from "lucide-react";
import StatsBar from "@/components/StatsBar";
import NavigationFooter from "@/components/NavigationFooter";
import { Card } from "@/components/ui/card";

const trashCategories = [
  {
    name: "Plastic",
    icon: Recycle,
    color: "from-primary to-secondary",
    collected: 15,
    total: 50,
    items: ["Bottles", "Bags", "Containers"],
  },
  {
    name: "Paper",
    icon: Trash2,
    color: "from-secondary to-accent",
    collected: 12,
    total: 50,
    items: ["Newspaper", "Cardboard", "Magazines"],
  },
  {
    name: "Metal",
    icon: Battery,
    color: "from-accent to-orange",
    collected: 8,
    total: 50,
    items: ["Cans", "Foil", "Wires"],
  },
  {
    name: "Glass",
    icon: Lightbulb,
    color: "from-orange to-pink",
    collected: 5,
    total: 50,
    items: ["Bottles", "Jars", "Windows"],
  },
];

const JunkYard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-accent/10 pb-24">
      <header className="p-4">
        <StatsBar coins={30} goldBars={0} lives={5} />
      </header>

      <main className="px-4 py-8 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black text-center mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
        >
          🗑️ Junk Yard Collection 🗑️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-lg font-semibold text-muted-foreground mb-8"
        >
          See what you've collected and unlock upgrades!
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trashCategories.map((category, index) => {
            const Icon = category.icon;
            const progress = (category.collected / category.total) * 100;

            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl border-4 border-primary/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`p-4 rounded-2xl bg-gradient-to-br ${category.color}`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {category.collected}/{category.total} items
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-4 bg-muted rounded-full overflow-hidden mb-4">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full bg-gradient-to-r ${category.color}`}
                    />
                  </div>

                  {/* Items List */}
                  <div className="space-y-2">
                    {category.items.map((item, i) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                        className="flex items-center gap-2 text-sm font-medium text-foreground/80"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </main>

      <NavigationFooter />
    </div>
  );
};

export default JunkYard;
