import { Scenario } from "./game-state";

/**
 * Game Scenario Database
 * Contains all scenarios, dialogues, and choices for the game
 */

export const SCENARIOS: Record<string, Scenario> = {
  // Mom scenarios
  "mom-homework-1": {
    id: "mom-homework-1",
    title: "Homework Pressure",
    description: "Mom asks about your grades and upcoming exams.",
    familyMember: "mom",
    tags: ["homework", "academic", "communication"],
    storyArc: "academic-pressure",
    choices: [
      {
        id: "mom-homework-1-honest",
        text: "Tell her you're struggling with math and need help",
        tone: "honest",
        consequences: {
          relationshipChange: 8,
          moodChange: "calm",
          stressChange: -15,
          storyProgress: 2,
        },
      },
      {
        id: "mom-homework-1-avoidant",
        text: "Say everything is fine and change the subject",
        tone: "avoidant",
        consequences: {
          relationshipChange: -5,
          moodChange: "anxious",
          stressChange: 10,
        },
      },
      {
        id: "mom-homework-1-sarcastic",
        text: "Roll your eyes and say 'I know, I know'",
        tone: "sarcastic",
        consequences: {
          relationshipChange: -8,
          moodChange: "angry",
          stressChange: 5,
        },
      },
    ],
  },

  "mom-curfew-1": {
    id: "mom-curfew-1",
    title: "Late Night Plans",
    description: "Mom is concerned about your late-night plans with friends.",
    familyMember: "mom",
    tags: ["curfew", "social", "trust"],
    storyArc: "independence",
    choices: [
      {
        id: "mom-curfew-1-honest",
        text: "Explain your plans in detail and suggest a reasonable time",
        tone: "honest",
        consequences: {
          relationshipChange: 10,
          moodChange: "happy",
          stressChange: -20,
          storyProgress: 2,
        },
      },
      {
        id: "mom-curfew-1-empathetic",
        text: "Acknowledge her concerns and promise to stay safe",
        tone: "empathetic",
        consequences: {
          relationshipChange: 7,
          moodChange: "calm",
          stressChange: -10,
        },
      },
      {
        id: "mom-curfew-1-sarcastic",
        text: "Complain that she never lets you do anything",
        tone: "sarcastic",
        consequences: {
          relationshipChange: -12,
          moodChange: "angry",
          stressChange: 15,
        },
      },
    ],
  },

  "mom-dinner-1": {
    id: "mom-dinner-1",
    title: "Family Dinner Time",
    description: "Mom wants you to join the family for dinner instead of staying in your room.",
    familyMember: "mom",
    tags: ["family", "communication", "connection"],
    storyArc: "family-bonds",
    choices: [
      {
        id: "mom-dinner-1-honest",
        text: "Join her and ask about her day",
        tone: "honest",
        consequences: {
          relationshipChange: 12,
          moodChange: "happy",
          stressChange: -5,
          storyProgress: 3,
        },
      },
      {
        id: "mom-dinner-1-avoidant",
        text: "Say you're not hungry and stay in your room",
        tone: "avoidant",
        consequences: {
          relationshipChange: -8,
          moodChange: "sad",
          stressChange: 8,
        },
      },
      {
        id: "mom-dinner-1-empathetic",
        text: "Join for a bit, then excuse yourself politely",
        tone: "empathetic",
        consequences: {
          relationshipChange: 5,
          moodChange: "calm",
          stressChange: 0,
        },
      },
    ],
  },

  // Dad scenarios
  "dad-sports-1": {
    id: "dad-sports-1",
    title: "Sports Talk",
    description: "Dad wants to talk about sports or outdoor activities.",
    familyMember: "dad",
    tags: ["interests", "bonding", "communication"],
    storyArc: "father-connection",
    choices: [
      {
        id: "dad-sports-1-honest",
        text: "Share your genuine interests, even if different from his",
        tone: "honest",
        consequences: {
          relationshipChange: 9,
          moodChange: "happy",
          stressChange: -8,
          storyProgress: 2,
        },
      },
      {
        id: "dad-sports-1-empathetic",
        text: "Listen to him talk about his interests",
        tone: "empathetic",
        consequences: {
          relationshipChange: 8,
          moodChange: "calm",
          stressChange: 0,
          storyProgress: 1,
        },
      },
      {
        id: "dad-sports-1-avoidant",
        text: "Pretend to listen while scrolling your phone",
        tone: "avoidant",
        consequences: {
          relationshipChange: -10,
          moodChange: "anxious",
          stressChange: 5,
        },
      },
    ],
  },

  "dad-money-1": {
    id: "dad-money-1",
    title: "Money Talk",
    description: "Dad is concerned about your spending habits.",
    familyMember: "dad",
    tags: ["responsibility", "money", "independence"],
    storyArc: "growing-up",
    choices: [
      {
        id: "dad-money-1-honest",
        text: "Admit you've been spending too much and ask for advice",
        tone: "honest",
        consequences: {
          relationshipChange: 11,
          moodChange: "calm",
          stressChange: -12,
          storyProgress: 2,
        },
      },
      {
        id: "dad-money-1-defensive",
        text: "Argue that it's your money to spend",
        tone: "sarcastic",
        consequences: {
          relationshipChange: -9,
          moodChange: "angry",
          stressChange: 10,
        },
      },
      {
        id: "dad-money-1-empathetic",
        text: "Listen to his concerns and promise to be more careful",
        tone: "empathetic",
        consequences: {
          relationshipChange: 7,
          moodChange: "calm",
          stressChange: -5,
        },
      },
    ],
  },

  // Sibling scenarios
  "sibling-room-1": {
    id: "sibling-room-1",
    title: "Room Invasion",
    description: "Your sibling wants to borrow something from your room.",
    familyMember: "sibling",
    tags: ["boundaries", "sharing", "sibling"],
    storyArc: "sibling-bond",
    choices: [
      {
        id: "sibling-room-1-honest",
        text: "Let them borrow it and ask them to take care of it",
        tone: "honest",
        consequences: {
          relationshipChange: 10,
          moodChange: "happy",
          stressChange: -3,
          storyProgress: 1,
        },
      },
      {
        id: "sibling-room-1-sarcastic",
        text: "Complain loudly and refuse",
        tone: "sarcastic",
        consequences: {
          relationshipChange: -8,
          moodChange: "angry",
          stressChange: 5,
        },
      },
      {
        id: "sibling-room-1-empathetic",
        text: "Lend it but set clear expectations about when to return it",
        tone: "empathetic",
        consequences: {
          relationshipChange: 8,
          moodChange: "calm",
          stressChange: 0,
        },
      },
    ],
  },

  "sibling-help-1": {
    id: "sibling-help-1",
    title: "Homework Help",
    description: "Your sibling asks for help with their homework.",
    familyMember: "sibling",
    tags: ["support", "learning", "sibling"],
    storyArc: "sibling-bond",
    choices: [
      {
        id: "sibling-help-1-honest",
        text: "Help them work through it together",
        tone: "honest",
        consequences: {
          relationshipChange: 12,
          moodChange: "happy",
          stressChange: 2,
          storyProgress: 2,
        },
      },
      {
        id: "sibling-help-1-avoidant",
        text: "Say you're too busy and walk away",
        tone: "avoidant",
        consequences: {
          relationshipChange: -6,
          moodChange: "sad",
          stressChange: 3,
        },
      },
      {
        id: "sibling-help-1-empathetic",
        text: "Help for a bit, then suggest they ask a teacher",
        tone: "empathetic",
        consequences: {
          relationshipChange: 7,
          moodChange: "calm",
          stressChange: 0,
        },
      },
    ],
  },

  // General scenarios
  "social-anxiety-1": {
    id: "social-anxiety-1",
    title: "Social Pressure",
    description: "You're feeling anxious about an upcoming social event.",
    familyMember: "mom",
    tags: ["social", "anxiety", "support"],
    storyArc: "social-growth",
    choices: [
      {
        id: "social-anxiety-1-honest",
        text: "Tell your parents you're nervous and need support",
        tone: "honest",
        consequences: {
          relationshipChange: 10,
          moodChange: "calm",
          stressChange: -25,
          storyProgress: 2,
        },
      },
      {
        id: "social-anxiety-1-avoidant",
        text: "Keep it to yourself and worry alone",
        tone: "avoidant",
        consequences: {
          relationshipChange: -3,
          moodChange: "anxious",
          stressChange: 20,
        },
      },
      {
        id: "social-anxiety-1-empathetic",
        text: "Ask for advice on how to handle the situation",
        tone: "empathetic",
        consequences: {
          relationshipChange: 8,
          moodChange: "calm",
          stressChange: -15,
        },
      },
    ],
  },

  "conflict-resolution-1": {
    id: "conflict-resolution-1",
    title: "Family Conflict",
    description: "There's tension between you and your parents over a disagreement.",
    familyMember: "dad",
    tags: ["conflict", "communication", "resolution"],
    storyArc: "understanding",
    choices: [
      {
        id: "conflict-resolution-1-honest",
        text: "Calmly explain your perspective and listen to theirs",
        tone: "honest",
        consequences: {
          relationshipChange: 15,
          moodChange: "calm",
          stressChange: -30,
          storyProgress: 5,
        },
      },
      {
        id: "conflict-resolution-1-defensive",
        text: "Argue back and refuse to compromise",
        tone: "sarcastic",
        consequences: {
          relationshipChange: -15,
          moodChange: "angry",
          stressChange: 25,
        },
      },
      {
        id: "conflict-resolution-1-avoidant",
        text: "Avoid the conversation and hope it blows over",
        tone: "avoidant",
        consequences: {
          relationshipChange: -8,
          moodChange: "anxious",
          stressChange: 15,
        },
      },
    ],
  },
};

// Get random scenarios for the day
export function getDailyScenarios(count: number = 3): Scenario[] {
  const scenarioIds = Object.keys(SCENARIOS);
  const selected: Scenario[] = [];

  for (let i = 0; i < count && scenarioIds.length > 0; i++) {
    const randomIndex = Math.floor(Math.random() * scenarioIds.length);
    const id = scenarioIds[randomIndex];
    selected.push(SCENARIOS[id]);
    scenarioIds.splice(randomIndex, 1);
  }

  return selected;
}

// Get scenarios filtered by family member
export function getScenariosByMember(member: string): Scenario[] {
  return Object.values(SCENARIOS).filter((s) => s.familyMember === member);
}

// Get scenarios by tag
export function getScenariosByTag(tag: string): Scenario[] {
  return Object.values(SCENARIOS).filter((s) => s.tags.includes(tag));
}
