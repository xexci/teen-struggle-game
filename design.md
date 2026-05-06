# Teenage Trials: Home Sweet Home? - Design Document

## Game Concept

**Teenage Trials** is an addictive, narrative-driven simulation game that explores the authentic challenges teenagers face with their parents. Players navigate daily family dynamics, make choices that impact relationships, manage their emotional state, and gradually unlock deeper family stories. The game combines the strategic depth of Township with the narrative richness of Gossip Harbor, all wrapped in a beautiful, iOS-native interface.

### Core Theme

The game authentically represents teenage life: homework pressure, social anxiety, family expectations, communication breakdowns, and the journey toward understanding. Players don't "win"—they experience, learn, and grow through meaningful choices.

---

## Screen List

1. **Splash Screen** — App launch with animated logo
2. **Home Screen** — Main hub showing family status, daily events, and quick actions
3. **Family Room** — Interactive family members with relationship status and dialogue trees
4. **Situation Cards** — Daily scenarios/conflicts to resolve
5. **Dialogue/Choice Screen** — Branching conversations with parents
6. **Mood/Emotional State** — Personal emotional meter and wellness tracking
7. **Room Customization** — Personalize bedroom space
8. **Progress/Stats** — Relationship tracking, story progression, achievements
9. **Settings** — Audio, notifications, theme, reset game
10. **Tutorial/Onboarding** — First-time player guidance

---

## Primary Content and Functionality

### Home Screen
- **Family Status Cards**: Quick view of each family member's mood/relationship level (visual indicators: hearts, emoji faces, color gradients)
- **Daily Event Queue**: 2-3 situations/scenarios that appear each day (refreshes at 6 AM)
- **Emotional Meter**: Player's current mood (happy, stressed, anxious, calm) with visual bar
- **Action Buttons**: "Talk to Mom," "Talk to Dad," "Do Homework," "Chill Out," "Room"
- **Time Display**: In-game time (morning, afternoon, evening) with day counter
- **Notification Badge**: Shows pending conversations or urgent situations

### Family Room
- **3D-style Family Members**: Stylized character avatars (mom, dad, sibling if applicable)
- **Interaction Zones**: Tap character to initiate conversation
- **Mood Indicators**: Visual cues (speech bubbles, color auras) showing current emotional state
- **Relationship Bars**: Hidden but tracked (unlocked in stats view)
- **Background**: Cozy living room with interactive elements (TV, furniture, family photos)

### Situation Cards
- **Card Layout**: Beautiful card-based UI showing daily scenarios
- **Scenario Title & Description**: "Mom wants to discuss your grades" or "Dad is upset about curfew"
- **Choice Buttons**: 2-3 response options with brief descriptions
- **Consequence Preview**: Subtle hint of outcome (emoji, tone indicator)
- **Swipe to Dismiss**: Skip scenarios (limited skips per day)

### Dialogue/Choice Screen
- **Character Portrait**: Large, expressive character image
- **Dialogue Text**: Branching conversation with natural language
- **Choice Options**: 3-4 response buttons with tone indicators (honest, sarcastic, avoidant, empathetic)
- **Relationship Impact**: Small visual feedback after choice (heart gain/loss, mood change)
- **Continue/Next**: Progress through dialogue tree

### Emotional State Screen
- **Mood Wheel**: Visual representation of current emotional state
- **Wellness Activities**: Quick actions to improve mood (meditate, call friend, listen to music, play game)
- **Stress Tracker**: Visual bar showing cumulative stress
- **Coping Strategies**: Unlockable activities that reduce stress
- **Journal Entries**: Optional reflection prompts

### Room Customization
- **Bedroom View**: Top-down or isometric view of player's room
- **Furniture/Decor Items**: Collectible items to decorate (posters, plants, lights, bed styles)
- **Color Themes**: Customize wall color, floor, lighting
- **Personal Touches**: Add photos, quotes, achievements to walls
- **Mood Reflection**: Room aesthetic changes based on player's emotional state

### Progress/Stats Screen
- **Relationship Meters**: Individual bars for each family member (0-100%)
- **Story Progress**: Chapter/arc completion percentage
- **Achievements**: Unlocked milestones and badges
- **Timeline**: Visual representation of key story moments
- **Dialogue Choices Made**: Retrospective view of major decisions

### Settings
- **Audio Controls**: Master volume, music, SFX toggles
- **Notifications**: Daily reminder toggle, scenario alerts
- **Theme**: Light/dark mode, color accent options
- **Data**: Reset progress, export story choices
- **About**: Version, credits, support link

---

## Key User Flows

### Flow 1: Daily Scenario Resolution
1. Player opens app → sees Home Screen
2. Taps "View Today's Situations" → Situation Cards appear
3. Reads scenario card → taps one of 3 choice options
4. Dialogue screen plays out → relationship impact shown
5. Returns to Home Screen with updated family status

### Flow 2: Family Conversation
1. Player taps "Talk to Mom" on Home Screen
2. Family Room loads → taps Mom character
3. Dialogue tree opens with 3-4 conversation starters
4. Player selects dialogue option → branching conversation unfolds
5. Conversation ends → emotional state and relationship updated
6. Returns to Family Room or Home Screen

### Flow 3: Mood Management
1. Player notices high stress on Home Screen
2. Taps Emotional State → Mood Wheel appears
3. Selects wellness activity (e.g., "Meditate")
4. Mini-activity plays (animation, calming music)
5. Stress reduces, mood improves
6. Returns to Home Screen

### Flow 4: Room Customization
1. Player taps "Room" on Home Screen
2. Bedroom view loads with current decor
3. Taps furniture/decor items to open shop
4. Collects items through gameplay or achievements
5. Places items in room → visual update
6. Returns to Home Screen

### Flow 5: Progress Tracking
1. Player taps Stats icon on Home Screen
2. Relationship meters, achievements, story progress visible
3. Swipes through tabs to see detailed breakdown
4. Taps on specific relationships to see dialogue history
5. Returns to Home Screen

---

## Color Choices

The color palette reflects a warm, approachable aesthetic inspired by modern iOS apps while maintaining visual hierarchy and emotional resonance.

| Element | Color | Hex | Purpose |
|---------|-------|-----|---------|
| **Primary Accent** | Warm Teal | #0a7ea4 | Buttons, highlights, interactive elements |
| **Background** | Soft White | #ffffff (light) / #151718 (dark) | Main screen background |
| **Surface** | Light Gray | #f5f5f5 (light) / #1e2022 (dark) | Cards, panels, elevated surfaces |
| **Foreground Text** | Deep Navy | #11181C (light) / #ECEDEE (dark) | Primary text |
| **Muted Text** | Slate Gray | #687076 (light) / #9BA1A6 (dark) | Secondary text, descriptions |
| **Border** | Light Border | #E5E7EB (light) / #334155 (dark) | Dividers, card borders |
| **Success/Happy** | Warm Green | #22C55E (light) / #4ADE80 (dark) | Positive outcomes, relationship gains |
| **Warning/Stressed** | Amber | #F59E0B (light) / #FBBF24 (dark) | Stress indicators, warnings |
| **Error/Conflict** | Warm Red | #EF4444 (light) / #F87171 (dark) | Negative outcomes, conflict |
| **Calm/Peaceful** | Soft Blue | #3B82F6 (light) / #60A5FA (dark) | Meditation, wellness activities |
| **Character: Mom** | Warm Rose | #EC4899 | Mom character indicator |
| **Character: Dad** | Deep Blue | #1E40AF | Dad character indicator |
| **Character: Sibling** | Vibrant Purple | #7C3AED | Sibling character indicator |

### Typography
- **Headings**: System font (SF Pro Display) at 24-32px, bold weight
- **Body Text**: System font (SF Pro Text) at 16-18px, regular weight
- **Small Text**: System font at 12-14px, regular weight
- **Buttons**: System font at 16px, semibold weight

---

## Addictive Loop Design

The game employs several mechanics to encourage daily engagement:

1. **Daily Reset**: New scenarios appear each day at 6 AM, encouraging return visits
2. **Relationship Progression**: Slow, meaningful relationship changes reward consistent play
3. **Unlockable Content**: New dialogue branches, room items, and achievements unlock as relationships deepen
4. **Emotional Resonance**: Stories reflect real teenage experiences, creating emotional investment
5. **Choice Consequences**: Visible, meaningful outcomes from player decisions
6. **Streak System**: Subtle tracking of consecutive days played (optional notification)
7. **Room Customization**: Collectible items provide long-term progression goal
8. **Story Arcs**: Multi-day narrative arcs that resolve over time, creating narrative tension

---

## Responsive Design Principles

- **Portrait Orientation**: All screens optimized for 9:16 aspect ratio (standard mobile)
- **One-Handed Usage**: Critical buttons positioned in bottom 40% of screen
- **Safe Area**: Content respects notch and home indicator
- **Touch Targets**: Minimum 44pt tap areas for all interactive elements
- **Scrollable Content**: Long lists/text use ScrollView with smooth scrolling
- **Adaptive Layouts**: Text sizes and spacing scale with system font size settings
- **Dark Mode**: Full support with automatic color switching via theme provider

---

## Narrative Themes

The game explores authentic teenage experiences:

- **Academic Pressure**: Balancing homework, grades, and parental expectations
- **Social Anxiety**: Navigating friendships, social events, and peer pressure
- **Communication Breakdown**: Misunderstandings between teens and parents
- **Identity Formation**: Discovering interests, values, and independence
- **Emotional Regulation**: Learning to manage stress, anxiety, and frustration
- **Family Bonds**: Deepening understanding and connection with family members
- **Growth**: Realizing that conflict can lead to stronger relationships

---

## Technical Considerations

- **State Management**: React Context for game state, AsyncStorage for persistence
- **Animations**: Subtle transitions using React Native Reanimated (no jarring effects)
- **Performance**: Lazy-load character images, optimize card rendering with FlatList
- **Accessibility**: Support for screen readers, high contrast mode, adjustable text size
- **Offline**: Full game playable offline with local data storage
- **Cross-Platform**: Consistent experience on iOS, Android, and web

