import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, BarChart3, Hammer } from "lucide-react";

const navItems = [
  { path: "/junkyard", label: "Junk Yard", icon: Trash2 },
  { path: "/levels", label: "Levels", icon: BarChart3 },
  { path: "/eco-engineers", label: "Eco Engineers", icon: Hammer },
];

const NavigationFooter = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-4 border-primary/30 px-4 py-3 shadow-2xl">
      <div className="max-w-4xl mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all ${
                  isActive
                    ? "bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-semibold">{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default NavigationFooter;
