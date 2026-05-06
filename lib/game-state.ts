/**
 * Game State Management
 * Handles all game data, relationships, and progression
 */

export type Mood = "happy" | "stressed" | "anxious" | "calm" | "sad" | "angry";
export type FamilyMember = "mom" | "dad" | "sibling";
export type ChoiceTone = "honest" | "sarcastic" | "avoidant" | "empathetic";

export interface FamilyMemberState {
  name: string;
  relationship: number; // 0-100
  mood: Mood;
  lastInteraction: number; // timestamp
  dialoguesSeen: string[]; // IDs of dialogues player has seen
}

export interface PlayerState {
  mood: Mood;
  stress: number; // 0-100
  dayCount: number;
  lastPlayDate: string; // YYYY-MM-DD
  totalPlayTime: number; // in minutes
  achievements: string[]; // IDs of unlocked achievements
  roomItems: string[]; // IDs of collected room items
  storyProgress: number; // 0-100, overall story completion
  choicesMade: Array<{
    scenarioId: string;
    choiceId: string;
    timestamp: number;
  }>;
}

export interface GameState {
  player: PlayerState;
  family: Record<FamilyMember, FamilyMemberState>;
  lastSyncTime: number;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  familyMember: FamilyMember;
  choices: Choice[];
  tags: string[]; // e.g., "homework", "curfew", "social", "communication"
  storyArc?: string; // e.g., "midterm-stress", "college-talk"
  minRelationship?: number; // relationship must be >= this to see scenario
  maxRelationship?: number; // relationship must be <= this to see scenario
}

export interface Choice {
  id: string;
  text: string;
  tone: ChoiceTone;
  consequences: {
    relationshipChange: number; // -10 to +10
    moodChange: Mood;
    stressChange: number; // -20 to +10
    storyProgress?: number; // 0-5
  };
  nextDialogue?: string; // ID of next dialogue to show
}

export interface Dialogue {
  id: string;
  familyMember: FamilyMember;
  text: string;
  characterEmotion: Mood;
  choices: Choice[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string; // emoji or icon name
  condition: (state: GameState) => boolean;
}

export interface RoomItem {
  id: string;
  name: string;
  category: "furniture" | "decor" | "color" | "theme";
  rarity: "common" | "uncommon" | "rare" | "legendary";
  unlockCondition?: (state: GameState) => boolean;
  visual: string; // emoji or asset reference
}

// Initial game state factory
export function createInitialGameState(): GameState {
  return {
    player: {
      mood: "calm",
      stress: 30,
      dayCount: 1,
      lastPlayDate: new Date().toISOString().split("T")[0],
      totalPlayTime: 0,
      achievements: [],
      roomItems: ["room-basic-bed", "room-basic-desk", "room-basic-light"],
      storyProgress: 0,
      choicesMade: [],
    },
    family: {
      mom: {
        name: "Mom",
        relationship: 60,
        mood: "calm",
        lastInteraction: 0,
        dialoguesSeen: [],
      },
      dad: {
        name: "Dad",
        relationship: 65,
        mood: "calm",
        lastInteraction: 0,
        dialoguesSeen: [],
      },
      sibling: {
        name: "Alex",
        relationship: 70,
        mood: "happy",
        lastInteraction: 0,
        dialoguesSeen: [],
      },
    },
    lastSyncTime: Date.now(),
  };
}

// Helper to update relationship
export function updateRelationship(
  state: GameState,
  member: FamilyMember,
  change: number
): GameState {
  const newRelationship = Math.max(
    0,
    Math.min(100, state.family[member].relationship + change)
  );
  return {
    ...state,
    family: {
      ...state.family,
      [member]: {
        ...state.family[member],
        relationship: newRelationship,
      },
    },
  };
}

// Helper to update player mood
export function updatePlayerMood(state: GameState, mood: Mood): GameState {
  return {
    ...state,
    player: {
      ...state.player,
      mood,
    },
  };
}

// Helper to update stress
export function updateStress(state: GameState, change: number): GameState {
  const newStress = Math.max(0, Math.min(100, state.player.stress + change));
  return {
    ...state,
    player: {
      ...state.player,
      stress: newStress,
    },
  };
}

// Helper to record choice
export function recordChoice(
  state: GameState,
  scenarioId: string,
  choiceId: string
): GameState {
  return {
    ...state,
    player: {
      ...state.player,
      choicesMade: [
        ...state.player.choicesMade,
        {
          scenarioId,
          choiceId,
          timestamp: Date.now(),
        },
      ],
    },
  };
}
