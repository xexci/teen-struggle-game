import { Achievement, GameState } from "./game-state";

/**
 * Achievement System
 * Tracks player accomplishments and unlocks rewards
 */

export const ACHIEVEMENTS: Record<string, Achievement> = {
  // Relationship achievements
  "relationship-mom-50": {
    id: "relationship-mom-50",
    title: "Mom's Friend",
    description: "Reach 50% relationship with Mom",
    icon: "👩",
    condition: (state) => state.family.mom.relationship >= 50,
  },
  "relationship-mom-100": {
    id: "relationship-mom-100",
    title: "Mom's Confidant",
    description: "Reach 100% relationship with Mom",
    icon: "💕",
    condition: (state) => state.family.mom.relationship >= 100,
  },
  "relationship-dad-50": {
    id: "relationship-dad-50",
    title: "Dad's Buddy",
    description: "Reach 50% relationship with Dad",
    icon: "👨",
    condition: (state) => state.family.dad.relationship >= 50,
  },
  "relationship-dad-100": {
    id: "relationship-dad-100",
    title: "Dad's Right Hand",
    description: "Reach 100% relationship with Dad",
    icon: "🤝",
    condition: (state) => state.family.dad.relationship >= 100,
  },
  "relationship-sibling-50": {
    id: "relationship-sibling-50",
    title: "Sibling Bond",
    description: "Reach 50% relationship with Sibling",
    icon: "👦",
    condition: (state) => state.family.sibling.relationship >= 50,
  },

  // Communication achievements
  "honest-choices-5": {
    id: "honest-choices-5",
    title: "Truth Teller",
    description: "Make 5 honest choices",
    icon: "💬",
    condition: (state) =>
      state.player.choicesMade.filter((c) => c.choiceId.includes("honest"))
        .length >= 5,
  },
  "empathetic-choices-5": {
    id: "empathetic-choices-5",
    title: "Empath",
    description: "Make 5 empathetic choices",
    icon: "🤝",
    condition: (state) =>
      state.player.choicesMade.filter((c) =>
        c.choiceId.includes("empathetic")
      ).length >= 5,
  },

  // Stress management
  "low-stress": {
    id: "low-stress",
    title: "Zen Master",
    description: "Keep stress below 20%",
    icon: "🧘",
    condition: (state) => state.player.stress < 20,
  },
  "stress-relief": {
    id: "stress-relief",
    title: "Stress Buster",
    description: "Reduce stress by 30 points in one session",
    icon: "😌",
    condition: (state) => state.player.stress < 40,
  },

  // Gameplay milestones
  "first-week": {
    id: "first-week",
    title: "One Week In",
    description: "Play for 7 days",
    icon: "📅",
    condition: (state) => state.player.dayCount >= 7,
  },
  "first-month": {
    id: "first-month",
    title: "One Month Strong",
    description: "Play for 30 days",
    icon: "🎉",
    condition: (state) => state.player.dayCount >= 30,
  },
  "choices-10": {
    id: "choices-10",
    title: "Decision Maker",
    description: "Make 10 choices",
    icon: "🎯",
    condition: (state) => state.player.choicesMade.length >= 10,
  },
  "choices-50": {
    id: "choices-50",
    title: "Master Navigator",
    description: "Make 50 choices",
    icon: "🧭",
    condition: (state) => state.player.choicesMade.length >= 50,
  },

  // Story progress
  "story-25": {
    id: "story-25",
    title: "Story Unfolding",
    description: "Complete 25% of the story",
    icon: "📖",
    condition: (state) => state.player.storyProgress >= 25,
  },
  "story-50": {
    id: "story-50",
    title: "Halfway There",
    description: "Complete 50% of the story",
    icon: "📚",
    condition: (state) => state.player.storyProgress >= 50,
  },
  "story-100": {
    id: "story-100",
    title: "Story Complete",
    description: "Complete 100% of the story",
    icon: "🏆",
    condition: (state) => state.player.storyProgress >= 100,
  },

  // Mood achievements
  "happy-mood": {
    id: "happy-mood",
    title: "Joyful",
    description: "Reach happy mood",
    icon: "😊",
    condition: (state) => state.player.mood === "happy",
  },
  "calm-mood": {
    id: "calm-mood",
    title: "Peaceful",
    description: "Reach calm mood",
    icon: "😌",
    condition: (state) => state.player.mood === "calm",
  },

  // Special achievements
  "perfect-day": {
    id: "perfect-day",
    title: "Perfect Day",
    description: "Reach 100% with all family members",
    icon: "⭐",
    condition: (state) =>
      state.family.mom.relationship === 100 &&
      state.family.dad.relationship === 100 &&
      state.family.sibling.relationship === 100,
  },
  "all-scenarios": {
    id: "all-scenarios",
    title: "Scenario Master",
    description: "See all available scenarios",
    icon: "🎭",
    condition: (state) => state.player.choicesMade.length >= 20,
  },
};

/**
 * Check and unlock new achievements
 */
export function checkNewAchievements(
  state: GameState,
  previousAchievements: string[]
): string[] {
  const newAchievements: string[] = [];

  Object.values(ACHIEVEMENTS).forEach((achievement) => {
    const isUnlocked = previousAchievements.includes(achievement.id);
    const meetsCondition = achievement.condition(state);

    if (!isUnlocked && meetsCondition) {
      newAchievements.push(achievement.id);
    }
  });

  return newAchievements;
}

/**
 * Get achievement by ID
 */
export function getAchievement(id: string): Achievement | undefined {
  return ACHIEVEMENTS[id];
}

/**
 * Get all achievements
 */
export function getAllAchievements(): Achievement[] {
  return Object.values(ACHIEVEMENTS);
}

/**
 * Get achievement progress
 */
export function getAchievementProgress(
  state: GameState,
  achievementId: string
): number {
  const achievement = ACHIEVEMENTS[achievementId];
  if (!achievement) return 0;

  // Simple check: 0% if not met, 100% if met
  return achievement.condition(state) ? 100 : 0;
}
