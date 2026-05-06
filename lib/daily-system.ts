import { GameState, Mood } from "./game-state";
import { getDailyScenarios } from "./scenarios";

/**
 * Daily System
 * Handles daily resets, progression, and time-based mechanics
 */

const DAILY_SCENARIOS_COUNT = 3;
const MOOD_DECAY_RATE = 0.1; // Mood worsens by 10% per day without interaction
const STRESS_INCREASE_RATE = 5; // Stress increases by 5 per day

/**
 * Check if it's a new day
 */
export function isNewDay(lastPlayDate: string): boolean {
  const today = new Date().toISOString().split("T")[0];
  return lastPlayDate !== today;
}

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Apply daily reset logic
 */
export function applyDailyReset(state: GameState): GameState {
  const today = getTodayDate();

  if (!isNewDay(state.player.lastPlayDate)) {
    return state; // Not a new day, no reset needed
  }

  let newState = { ...state };

  // Increment day count
  newState = {
    ...newState,
    player: {
      ...newState.player,
      dayCount: newState.player.dayCount + 1,
      lastPlayDate: today,
    },
  };

  // Apply natural mood decay (relationships worsen without interaction)
  Object.keys(newState.family).forEach((member) => {
    const familyMember = newState.family[member as keyof typeof newState.family];
    const daysSinceInteraction = Math.floor(
      (Date.now() - familyMember.lastInteraction) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceInteraction > 0) {
      const relationshipDecay = Math.min(
        5,
        daysSinceInteraction * MOOD_DECAY_RATE
      );
      newState = {
        ...newState,
        family: {
          ...newState.family,
          [member]: {
            ...familyMember,
            relationship: Math.max(0, familyMember.relationship - relationshipDecay),
          },
        },
      };
    }
  });

  // Increase stress naturally over time
  newState = {
    ...newState,
    player: {
      ...newState.player,
      stress: Math.min(100, newState.player.stress + STRESS_INCREASE_RATE),
    },
  };

  // Randomize family member moods
  Object.keys(newState.family).forEach((member) => {
    const moods: Mood[] = ["happy", "calm", "stressed", "anxious"];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    newState = {
      ...newState,
      family: {
        ...newState.family,
        [member]: {
          ...newState.family[member as keyof typeof newState.family],
          mood: randomMood,
        },
      },
    };
  });

  return newState;
}

/**
 * Get daily scenarios (refreshes each day)
 */
export function getDailyScenariosForToday(): string[] {
  // In a real app, this would be seeded by the date to ensure consistency
  // For now, we'll just return random scenarios
  const scenarios = getDailyScenarios(DAILY_SCENARIOS_COUNT);
  return scenarios.map((s) => s.id);
}

/**
 * Calculate streak (consecutive days played)
 */
export function calculateStreak(
  dayCount: number,
  lastPlayDate: string
): number {
  const today = getTodayDate();
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  // Streak is broken if last play date is not today or yesterday
  if (lastPlayDate !== today && lastPlayDate !== yesterday) {
    return 0;
  }

  // Streak continues if played today or yesterday
  return dayCount;
}

/**
 * Calculate play time (in minutes)
 */
export function updatePlayTime(
  currentPlayTime: number,
  sessionStartTime: number
): number {
  const sessionDuration = Math.floor((Date.now() - sessionStartTime) / 60000);
  return currentPlayTime + sessionDuration;
}

/**
 * Get daily bonus rewards based on streak
 */
export function getDailyBonusRewards(streak: number): {
  relationshipBonus: number;
  stressReduction: number;
  storyProgress: number;
} {
  const baseBonus = 2;
  const streakMultiplier = Math.min(1.5, 1 + streak * 0.1); // Max 1.5x at 5+ day streak

  return {
    relationshipBonus: Math.floor(baseBonus * streakMultiplier),
    stressReduction: Math.floor(5 * streakMultiplier),
    storyProgress: Math.floor(1 * streakMultiplier),
  };
}

/**
 * Apply time-based mood changes
 */
export function applyTimedMoodChanges(state: GameState): GameState {
  // In a full implementation, this would check time of day
  // and adjust mood based on real-world time (e.g., morning boost, evening fatigue)

  let newState = { ...state };

  // Example: Stress naturally decreases during evening hours
  const hour = new Date().getHours();
  if (hour >= 20 || hour <= 6) {
    // Evening/night time
    newState = {
      ...newState,
      player: {
        ...newState.player,
        stress: Math.max(0, newState.player.stress - 5),
      },
    };
  }

  return newState;
}

/**
 * Check if player should receive a notification
 */
export function shouldNotifyPlayer(state: GameState): {
  shouldNotify: boolean;
  message: string;
} {
  // Notify if stress is very high
  if (state.player.stress > 80) {
    return {
      shouldNotify: true,
      message: "Your stress is very high. Try some wellness activities!",
    };
  }

  // Notify if a family member's relationship is very low
  const lowestRelationship = Math.min(
    state.family.mom.relationship,
    state.family.dad.relationship,
    state.family.sibling.relationship
  );

  if (lowestRelationship < 30) {
    return {
      shouldNotify: true,
      message: "A family member is upset. Try talking to them!",
    };
  }

  // Notify if new scenarios are available
  if (state.player.choicesMade.length % 5 === 0 && state.player.choicesMade.length > 0) {
    return {
      shouldNotify: true,
      message: "New situations are available!",
    };
  }

  return {
    shouldNotify: false,
    message: "",
  };
}
