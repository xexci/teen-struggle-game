import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GameState,
  createInitialGameState,
  updateRelationship,
  updatePlayerMood,
  updateStress,
  recordChoice,
  Mood,
  FamilyMember,
  Scenario,
  Choice,
} from "./game-state";
import { applyDailyReset, isNewDay } from "./daily-system";
import { checkNewAchievements } from "./achievements";
import { syncCriticalStressNotification } from "./notifications";

interface GameContextType {
  state: GameState;
  updateMood: (mood: Mood) => Promise<void>;
  updateStressLevel: (change: number) => Promise<void>;
  makeChoice: (
    scenario: Scenario,
    choice: Choice,
    familyMember: FamilyMember
  ) => Promise<void>;
  updateFamilyRelationship: (
    member: FamilyMember,
    change: number
  ) => Promise<void>;
  resetGame: () => Promise<void>;
  saveGame: () => Promise<void>;
  loadGame: () => Promise<void>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const STORAGE_KEY = "TEENAGE_TRIALS_GAME_STATE";

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(createInitialGameState());
  const [isLoading, setIsLoading] = useState(true);

  // Load game state on mount
  useEffect(() => {
    loadGameState();
  }, []);

  // Auto-save on state changes
  useEffect(() => {
    if (!isLoading) {
      saveGameState();
      void AsyncStorage.getItem("TEENAGE_TRIALS_NOTIFICATIONS_ENABLED").then((value) =>
        syncCriticalStressNotification(state.player.stress, value !== "false"),
      );
    }
  }, [state, isLoading]);

  const loadGameState = async () => {
    try {
      const savedState = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedState) {
        let state = JSON.parse(savedState);
        if (isNewDay(state.player.lastPlayDate)) {
          state = applyDailyReset(state);
        }
        setState(state);
      } else {
        setState(createInitialGameState());
      }
    } catch (error) {
      console.error("Failed to load game state:", error);
      setState(createInitialGameState());
    } finally {
      setIsLoading(false);
    }
  };

  const saveGameState = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save game state:", error);
    }
  };

  const updateMood = async (mood: Mood) => {
    setState((prev) => updatePlayerMood(prev, mood));
  };

  const updateStressLevel = async (change: number) => {
    setState((prev) => updateStress(prev, change));
  };

  const makeChoice = async (
    scenario: Scenario,
    choice: Choice,
    familyMember: FamilyMember
  ) => {
    setState((prev) => {
      let newState = recordChoice(prev, scenario.id, choice.id);

      // Apply relationship change
      newState = updateRelationship(
        newState,
        familyMember,
        choice.consequences.relationshipChange
      );

      // Apply mood change
      newState = updatePlayerMood(newState, choice.consequences.moodChange);

      // Apply stress change
      newState = updateStress(newState, choice.consequences.stressChange);

      // Update story progress
      if (choice.consequences.storyProgress) {
        newState = {
          ...newState,
          player: {
            ...newState.player,
            storyProgress: Math.min(
              100,
              newState.player.storyProgress +
                choice.consequences.storyProgress
            ),
          },
        };
      }

      // Update family member mood
      newState = {
        ...newState,
        family: {
          ...newState.family,
          [familyMember]: {
            ...newState.family[familyMember],
            mood: choice.consequences.moodChange,
            lastInteraction: Date.now(),
            dialoguesSeen: [
              ...newState.family[familyMember].dialoguesSeen,
              scenario.id,
            ],
          },
        },
      };

      // Check for new achievements
      const newAchievements = checkNewAchievements(
        newState,
        newState.player.achievements
      );
      if (newAchievements.length > 0) {
        newState = {
          ...newState,
          player: {
            ...newState.player,
            achievements: [
              ...newState.player.achievements,
              ...newAchievements,
            ],
          },
        };
      }

      return newState;
    });
  };

  const updateFamilyRelationship = async (
    member: FamilyMember,
    change: number
  ) => {
    setState((prev) => updateRelationship(prev, member, change));
  };

  const resetGame = async () => {
    setState(createInitialGameState());
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  const saveGame = async () => {
    await saveGameState();
  };

  const loadGame = async () => {
    await loadGameState();
  };

  const value: GameContextType = {
    state,
    updateMood,
    updateStressLevel,
    makeChoice,
    updateFamilyRelationship,
    resetGame,
    saveGame,
    loadGame,
  };

  return (
    <GameContext.Provider value={value}>
      {!isLoading && children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within GameProvider");
  }
  return context;
}
