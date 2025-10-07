import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import bingoBuddyImage from "@/assets/bingo-buddy.png";

interface BingoBuddyProps {
  message?: string;
  animate?: boolean;
}

const BingoBuddy = ({ message = "Let's Clean the Planet Together!", animate = true }: BingoBuddyProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={isVisible ? { scale: 1, rotate: 0 } : {}}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative"
      >
        <motion.img
          src={bingoBuddyImage}
          alt="BingoBuddy the friendly recycling bin"
          className="w-48 h-48 object-contain drop-shadow-2xl"
          animate={animate ? { y: [0, -10, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 }}
        className="relative bg-white px-6 py-4 rounded-3xl shadow-lg max-w-md"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white rotate-45" />
        <p className="text-xl font-bold text-center bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          {message}
        </p>
      </motion.div>
    </div>
  );
};

export default BingoBuddy;
