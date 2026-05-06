# Teenage Trials: Home Sweet Home?

A mobile game exploring the authentic challenges of teenage life through interactive narrative and relationship mechanics.

## Overview

**Teenage Trials** is an addictive, narrative-driven simulation game that explores the real struggles teenagers face with their parents. Players navigate daily family dynamics, make meaningful choices, manage their emotional state, and gradually unlock deeper family stories. The game combines the strategic depth of Township with the narrative richness of Gossip Harbor, all wrapped in a beautiful, iOS-native interface.

## Game Concept

The game authentically represents teenage life: homework pressure, social anxiety, family expectations, communication breakdowns, and the journey toward understanding. Players don't "win"—they experience, learn, and grow through meaningful choices that have real consequences.

## Core Features

### Game Systems

- **Relationship Tracking**: Each family member has a relationship meter (0-100%) that changes based on player choices
- **Mood System**: Track your emotional state (happy, stressed, anxious, calm, sad, angry) with visual indicators
- **Stress Management**: Manage stress levels through wellness activities and healthy choices
- **Story Progression**: Unlock new scenarios and dialogue as relationships deepen
- **Achievement System**: 30+ achievements tracking milestones and accomplishments
- **Daily Reset**: New scenarios appear each day, encouraging consistent play
- **Persistent State**: Game automatically saves to device storage

### Gameplay Mechanics

**Scenarios & Choices**: Each day presents 2-3 situations to resolve. Players choose from 3-4 response options with different tones:
- **Honest**: Direct, truthful communication
- **Empathetic**: Understanding and supportive responses
- **Sarcastic**: Witty but potentially risky responses
- **Avoidant**: Dodging the issue (often backfires)

**Consequences**: Every choice affects:
- Relationship with the family member (-10 to +10)
- Player mood (changes emotional state)
- Stress level (-20 to +10)
- Story progress (0-5 points)

**Wellness Activities**: Reduce stress and improve mood through activities like:
- Meditation, exercise, music, journaling, games, calling friends, reading, art, cooking, yoga, and more
- Activities unlock as you progress through the game
- Each activity has specific stress reduction and mood effects

### Screens

1. **Home Screen** — Daily hub showing family status, mood, stress, and quick actions
2. **Scenarios Screen** — Today's situations with preview of available choices
3. **Family Room** — Interactive family members with relationship tracking
4. **Stats Screen** — Progress tracking, relationships, achievements, and story completion
5. **Settings Screen** — Audio, notifications, theme, and data management

## Game Flow

### Daily Loop

1. Open the app → Daily reset triggers if it's a new day
2. View Home Screen with family status and today's situations
3. Select a situation to resolve
4. Make a choice from available options
5. See immediate consequences (relationship change, mood/stress impact)
6. Return to home and repeat with other situations
7. Manage stress with wellness activities
8. Track progress through stats screen

### Progression

- **Day 1-7**: Introduction to core mechanics, basic scenarios
- **Day 8-30**: Unlock new wellness activities and scenarios
- **Day 30+**: Unlock advanced scenarios and story arcs
- **Ongoing**: Unlock achievements, deepen relationships, complete story

## Content

### Scenarios (9 Initial)

**Mom Scenarios:**
- Homework Pressure — Academic expectations
- Late Night Plans — Curfew and trust
- Family Dinner Time — Connection and presence

**Dad Scenarios:**
- Sports Talk — Shared interests
- Money Talk — Responsibility and independence

**Sibling Scenarios:**
- Room Invasion — Boundaries and sharing
- Homework Help — Support and connection

**General Scenarios:**
- Social Anxiety — Peer pressure and support
- Family Conflict — Communication and resolution

### Achievements (30+)

**Relationship Achievements:**
- Mom's Friend (50% relationship)
- Mom's Confidant (100% relationship)
- Dad's Buddy (50% relationship)
- Dad's Right Hand (100% relationship)
- Sibling Bond (50% relationship)

**Communication Achievements:**
- Truth Teller (5 honest choices)
- Empath (5 empathetic choices)

**Stress Management:**
- Zen Master (stress < 20%)
- Stress Buster (reduce stress by 30)

**Gameplay Milestones:**
- One Week In (7 days)
- One Month Strong (30 days)
- Decision Maker (10 choices)
- Master Navigator (50 choices)

**Story Progress:**
- Story Unfolding (25% complete)
- Halfway There (50% complete)
- Story Complete (100% complete)

**Special Achievements:**
- Perfect Day (100% with all family members)
- Scenario Master (see all scenarios)

## Design Philosophy

### Addictive Loop

The game employs several mechanics to encourage daily engagement:

1. **Daily Reset**: New scenarios appear each day at 6 AM
2. **Relationship Progression**: Slow, meaningful changes reward consistent play
3. **Unlockable Content**: New dialogue, activities, and achievements unlock over time
4. **Emotional Resonance**: Stories reflect real teenage experiences
5. **Meaningful Consequences**: Visible, impactful outcomes from player decisions
6. **Streak System**: Subtle tracking of consecutive days played
7. **Story Arcs**: Multi-day narrative arcs that resolve over time

### Responsive Design

- **Portrait Orientation**: Optimized for 9:16 aspect ratio (standard mobile)
- **One-Handed Usage**: Critical buttons positioned in bottom 40% of screen
- **Safe Area**: Content respects notch and home indicator
- **Touch Targets**: Minimum 44pt tap areas for all interactive elements
- **Dark Mode**: Full support with automatic color switching

### Color Palette

| Element | Color | Purpose |
|---------|-------|---------|
| Primary Accent | Warm Teal (#0a7ea4) | Buttons, highlights |
| Background | Soft White/Dark Navy | Main screen background |
| Surface | Light Gray/Dark Gray | Cards, panels |
| Success | Warm Green (#22C55E) | Positive outcomes |
| Warning | Amber (#F59E0B) | Stress indicators |
| Error | Warm Red (#EF4444) | Negative outcomes |

## Technical Stack

- **Framework**: React Native with Expo SDK 54
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **State Management**: React Context + AsyncStorage
- **Language**: TypeScript
- **Animations**: React Native Reanimated (subtle, performant)
- **Platforms**: iOS, Android, Web

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run on iOS
pnpm ios

# Run on Android
pnpm android

# Run on Web
pnpm dev:metro
```

### Project Structure

```
app/
  (tabs)/
    index.tsx          ← Home Screen
    scenarios.tsx      ← Situations Screen
    family.tsx         ← Family Room
    stats.tsx          ← Progress & Stats
    settings.tsx       ← Settings
  scenario-detail.tsx  ← Choice Screen
lib/
  game-state.ts        ← Core game types and state helpers
  game-provider.tsx    ← Game context and state management
  scenarios.ts         ← Scenario database
  achievements.ts      ← Achievement system
  daily-system.ts      ← Daily reset and progression
  wellness.ts          ← Wellness activities
components/
  screen-container.tsx ← SafeArea wrapper
assets/images/
  icon.png             ← App icon
  splash-icon.png      ← Splash screen
```

## Game Data

### Game State Structure

```typescript
{
  player: {
    mood: "calm" | "happy" | "stressed" | "anxious" | "sad" | "angry",
    stress: 0-100,
    dayCount: number,
    lastPlayDate: "YYYY-MM-DD",
    totalPlayTime: number (minutes),
    achievements: string[],
    roomItems: string[],
    storyProgress: 0-100,
    choicesMade: Array<{ scenarioId, choiceId, timestamp }>
  },
  family: {
    mom: { name, relationship: 0-100, mood, lastInteraction, dialoguesSeen },
    dad: { name, relationship: 0-100, mood, lastInteraction, dialoguesSeen },
    sibling: { name, relationship: 0-100, mood, lastInteraction, dialoguesSeen }
  }
}
```

### Persistence

- Game state is automatically saved to AsyncStorage on every change
- Daily reset logic applies when app is opened on a new day
- All data is stored locally on device (no cloud sync by default)

## Narrative Themes

The game explores authentic teenage experiences:

- **Academic Pressure**: Balancing homework, grades, and parental expectations
- **Social Anxiety**: Navigating friendships, social events, and peer pressure
- **Communication Breakdown**: Misunderstandings between teens and parents
- **Identity Formation**: Discovering interests, values, and independence
- **Emotional Regulation**: Learning to manage stress, anxiety, and frustration
- **Family Bonds**: Deepening understanding and connection with family members
- **Growth**: Realizing that conflict can lead to stronger relationships

## Future Enhancements

- Room customization with collectible furniture and decor
- Journal/reflection feature for deeper storytelling
- Multiplayer comparison of relationship stats
- Story arcs with branching narratives
- Character customization
- More scenarios and dialogue branches
- Localization to multiple languages
- Accessibility features (screen reader support, high contrast mode)

## Credits

**Teenage Trials: Home Sweet Home?** was created by Manus AI in 2026.

The game is inspired by the authentic experiences of teenagers navigating family dynamics, with design influences from Township (strategic depth) and Gossip Harbor (narrative richness).

## Support

For issues, feedback, or suggestions, please visit the support page or contact the development team.

---

**Play Teenage Trials and discover that understanding comes through conversation, one choice at a time.**
