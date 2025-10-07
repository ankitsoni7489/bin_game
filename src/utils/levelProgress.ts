export interface LevelProgress {
  completedLevels: number[];
  stars: { [key: number]: number };
}

export const getLevelProgress = (): LevelProgress => {
  const saved = localStorage.getItem("bingoLevelProgress");
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    completedLevels: [],
    stars: {},
  };
};

export const saveLevelProgress = (progress: LevelProgress) => {
  localStorage.setItem("bingoLevelProgress", JSON.stringify(progress));
};

export const completeLevelWithStars = (levelId: number, stars: number) => {
  const progress = getLevelProgress();
  
  if (!progress.completedLevels.includes(levelId)) {
    progress.completedLevels.push(levelId);
  }
  
  // Update stars if better than before
  if (!progress.stars[levelId] || progress.stars[levelId] < stars) {
    progress.stars[levelId] = stars;
  }
  
  saveLevelProgress(progress);
};

export const isLevelUnlocked = (levelId: number): boolean => {
  const progress = getLevelProgress();
  
  // Level 1 is always unlocked
  if (levelId === 1) return true;
  
  // Beginner levels (1-10)
  if (levelId <= 10) {
    return progress.completedLevels.includes(levelId - 1);
  }
  
  // Intermediate levels (11-20) - unlock when all beginner levels complete
  if (levelId <= 20) {
    const beginnerComplete = Array.from({ length: 10 }, (_, i) => i + 1)
      .every(id => progress.completedLevels.includes(id));
    
    if (!beginnerComplete) return false;
    
    // First intermediate level unlocked when beginner complete
    if (levelId === 11) return true;
    
    // Other intermediate levels unlock sequentially
    return progress.completedLevels.includes(levelId - 1);
  }
  
  // Advanced levels (21-30) - unlock when all intermediate levels complete
  if (levelId <= 30) {
    const intermediateComplete = Array.from({ length: 10 }, (_, i) => i + 11)
      .every(id => progress.completedLevels.includes(id));
    
    if (!intermediateComplete) return false;
    
    // First advanced level unlocked when intermediate complete
    if (levelId === 21) return true;
    
    // Other advanced levels unlock sequentially
    return progress.completedLevels.includes(levelId - 1);
  }
  
  return false;
};
