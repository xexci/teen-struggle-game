import { Mood } from "./game-state";

/**
 * Wellness Activities System
 * Provides stress relief and mood improvement mechanics
 */

export interface WellnessActivity {
  id: string;
  name: string;
  description: string;
  icon: string;
  duration: number; // in seconds
  effects: {
    stressReduction: number; // 0-50
    moodChange: Mood;
    relationshipBonus?: number; // for family activities
  };
  unlockCondition?: (dayCount: number) => boolean;
  cooldown?: number; // in minutes
}

export const WELLNESS_ACTIVITIES: Record<string, WellnessActivity> = {
  meditate: {
    id: "meditate",
    name: "Meditate",
    description: "Take 10 minutes to meditate and find peace",
    icon: "🧘",
    duration: 10,
    effects: {
      stressReduction: 30,
      moodChange: "calm",
    },
  },

  exercise: {
    id: "exercise",
    name: "Exercise",
    description: "Go for a run or workout to clear your mind",
    icon: "🏃",
    duration: 20,
    effects: {
      stressReduction: 25,
      moodChange: "happy",
    },
  },

  music: {
    id: "music",
    name: "Listen to Music",
    description: "Put on your favorite playlist and relax",
    icon: "🎵",
    duration: 15,
    effects: {
      stressReduction: 20,
      moodChange: "happy",
    },
  },

  journal: {
    id: "journal",
    name: "Journal",
    description: "Write down your thoughts and feelings",
    icon: "📔",
    duration: 10,
    effects: {
      stressReduction: 15,
      moodChange: "calm",
    },
  },

  game: {
    id: "game",
    name: "Play a Game",
    description: "Take a break with a fun game",
    icon: "🎮",
    duration: 15,
    effects: {
      stressReduction: 20,
      moodChange: "happy",
    },
  },

  call_friend: {
    id: "call_friend",
    name: "Call a Friend",
    description: "Reach out to a friend for support",
    icon: "📱",
    duration: 15,
    effects: {
      stressReduction: 25,
      moodChange: "happy",
    },
  },

  read: {
    id: "read",
    name: "Read",
    description: "Get lost in a good book",
    icon: "📚",
    duration: 20,
    effects: {
      stressReduction: 15,
      moodChange: "calm",
    },
  },

  art: {
    id: "art",
    name: "Create Art",
    description: "Draw, paint, or create something beautiful",
    icon: "🎨",
    duration: 20,
    effects: {
      stressReduction: 20,
      moodChange: "happy",
    },
    unlockCondition: (dayCount) => dayCount >= 3,
  },

  talk_parent: {
    id: "talk_parent",
    name: "Talk to a Parent",
    description: "Have a heart-to-heart conversation",
    icon: "💬",
    duration: 15,
    effects: {
      stressReduction: 35,
      moodChange: "calm",
      relationshipBonus: 10,
    },
    unlockCondition: (dayCount) => dayCount >= 2,
  },

  nature: {
    id: "nature",
    name: "Go Outside",
    description: "Spend time in nature and get fresh air",
    icon: "🌳",
    duration: 20,
    effects: {
      stressReduction: 25,
      moodChange: "calm",
    },
    unlockCondition: (dayCount) => dayCount >= 5,
  },

  cook: {
    id: "cook",
    name: "Cook",
    description: "Prepare a meal and enjoy the process",
    icon: "🍳",
    duration: 30,
    effects: {
      stressReduction: 20,
      moodChange: "happy",
    },
    unlockCondition: (dayCount) => dayCount >= 7,
  },

  yoga: {
    id: "yoga",
    name: "Yoga",
    description: "Practice gentle yoga for mind and body",
    icon: "🧘‍♀️",
    duration: 20,
    effects: {
      stressReduction: 30,
      moodChange: "calm",
    },
    unlockCondition: (dayCount) => dayCount >= 10,
  },
};

/**
 * Get available wellness activities
 */
export function getAvailableActivities(dayCount: number): WellnessActivity[] {
  return Object.values(WELLNESS_ACTIVITIES).filter((activity) => {
    if (!activity.unlockCondition) return true;
    return activity.unlockCondition(dayCount);
  });
}

/**
 * Get activity by ID
 */
export function getActivity(id: string): WellnessActivity | undefined {
  return WELLNESS_ACTIVITIES[id];
}

/**
 * Get all activities
 */
export function getAllActivities(): WellnessActivity[] {
  return Object.values(WELLNESS_ACTIVITIES);
}

/**
 * Calculate total stress reduction from multiple activities
 */
export function calculateTotalStressReduction(
  activities: string[]
): number {
  return activities.reduce((total, activityId) => {
    const activity = getActivity(activityId);
    return total + (activity?.effects.stressReduction || 0);
  }, 0);
}

/**
 * Get recommended activity based on current mood and stress
 */
export function getRecommendedActivity(
  currentMood: Mood,
  stressLevel: number,
  dayCount: number
): WellnessActivity | undefined {
  const available = getAvailableActivities(dayCount);

  if (stressLevel > 70) {
    // High stress: recommend high-impact activities
    return (
      available.find((a) => a.effects.stressReduction >= 30) ||
      available[0]
    );
  }

  if (currentMood === "anxious" || currentMood === "sad") {
    // Anxious/sad: recommend mood-boosting activities
    return (
      available.find((a) => a.effects.moodChange === "happy") ||
      available[0]
    );
  }

  // Default: recommend calming activities
  return (
    available.find((a) => a.effects.moodChange === "calm") ||
    available[0]
  );
}

/**
 * Track activity usage (for cooldown system)
 */
export interface ActivityUsage {
  activityId: string;
  lastUsed: number; // timestamp
  timesUsedToday: number;
}

/**
 * Check if activity is on cooldown
 */
export function isActivityOnCooldown(
  usage: ActivityUsage | undefined,
  activity: WellnessActivity
): boolean {
  if (!usage || !activity.cooldown) return false;

  const minutesSinceLastUse = (Date.now() - usage.lastUsed) / 60000;
  return minutesSinceLastUse < activity.cooldown;
}

/**
 * Get cooldown remaining in minutes
 */
export function getCooldownRemaining(
  usage: ActivityUsage | undefined,
  activity: WellnessActivity
): number {
  if (!usage || !activity.cooldown) return 0;

  const minutesSinceLastUse = (Date.now() - usage.lastUsed) / 60000;
  const remaining = activity.cooldown - minutesSinceLastUse;
  return Math.max(0, Math.ceil(remaining));
}
