import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAudioPlayer, setAudioModeAsync } from "expo-audio";

export type AudioCue = "scenario-complete" | "relationship-change";
export const SOUND_ENABLED_KEY = "TEENAGE_TRIALS_SOUND_ENABLED";

const SOURCES: Record<AudioCue, string> = {
  "scenario-complete": "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg",
  "relationship-change": "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg",
};

const players = new Map<AudioCue, ReturnType<typeof createAudioPlayer>>();
let audioModeReady: Promise<void> | null = null;

function ensureAudioMode() {
  audioModeReady ??= setAudioModeAsync({ playsInSilentMode: true }).catch(() => undefined);
  return audioModeReady;
}

export async function isSoundEnabled() {
  return (await AsyncStorage.getItem(SOUND_ENABLED_KEY)) !== "false";
}

export async function playAudioCue(cue: AudioCue, enabled?: boolean) {
  if (Platform.OS === "web") return;
  if (!(enabled ?? (await isSoundEnabled()))) return;

  try {
    await ensureAudioMode();
    let player = players.get(cue);
    if (!player) {
      player = createAudioPlayer({ uri: SOURCES[cue] });
      players.set(cue, player);
    }
    player.seekTo(0);
    player.play();
  } catch {
    // Audio is enhancement-only; never block the game loop when unavailable.
  }
}

export function releaseAudioCues() {
  for (const player of players.values()) player.remove();
  players.clear();
  audioModeReady = null;
}
