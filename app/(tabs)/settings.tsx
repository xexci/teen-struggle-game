import { ScrollView, Text, View, Alert } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { HapticPressable } from "@/components/haptic-pressable";
import { useGame } from "@/lib/game-provider";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { scheduleDailyScenarioReminder } from "@/lib/notifications";
import { SOUND_ENABLED_KEY } from "@/lib/audio-feedback";

export default function SettingsScreen() {
  const router = useRouter();
  const { state, resetGame } = useGame();
  const colorScheme = useColorScheme();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    void (async () => {
      const [sound, notifications] = await Promise.all([
        AsyncStorage.getItem(SOUND_ENABLED_KEY),
        AsyncStorage.getItem("TEENAGE_TRIALS_NOTIFICATIONS_ENABLED"),
      ]);
      if (sound !== null) setSoundEnabled(sound !== "false");
      if (notifications !== null) setNotificationsEnabled(notifications !== "false");
      await scheduleDailyScenarioReminder(notifications !== "false");
    })();
  }, []);

  const handleResetGame = () => {
    Alert.alert(
      "Reset Game",
      "Are you sure you want to reset your progress? This cannot be undone.",
      [
        {
          text: "Cancel",
          onPress: () => {},
          style: "cancel",
        },
        {
          text: "Reset",
          onPress: async () => {
            await resetGame();
            router.push("/");
          },
          style: "destructive",
        },
      ]
    );
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-6 pb-8">
          {/* Header */}
          <View className="gap-2">
            <HapticPressable onPress={() => router.back()}>
              <Text className="text-base font-semibold text-primary">← Back</Text>
            </HapticPressable>
            <Text className="text-3xl font-bold text-foreground">
              Settings
            </Text>
            <Text className="text-sm text-muted">
              Customize your game experience
            </Text>
          </View>

          {/* Audio Settings */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              Audio
            </Text>
            <HapticPressable
              onPress={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                void AsyncStorage.setItem(SOUND_ENABLED_KEY, String(next));
              }}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View className="bg-surface rounded-xl p-4 border border-border flex-row items-center justify-between">
                <View>
                  <Text className="text-base font-semibold text-foreground">
                    Sound Effects
                  </Text>
                  <Text className="text-xs text-muted mt-1">
                    Button taps and notifications
                  </Text>
                </View>
                <Text className="text-2xl">
                  {soundEnabled ? "🔊" : "🔇"}
                </Text>
              </View>
            </HapticPressable>
          </View>

          {/* Notification Settings */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              Notifications
            </Text>
            <HapticPressable
              onPress={() => {
                const next = !notificationsEnabled;
                setNotificationsEnabled(next);
                void AsyncStorage.setItem("TEENAGE_TRIALS_NOTIFICATIONS_ENABLED", String(next));
                void scheduleDailyScenarioReminder(next);
              }}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View className="bg-surface rounded-xl p-4 border border-border flex-row items-center justify-between">
                <View>
                  <Text className="text-base font-semibold text-foreground">
                    Daily Reminders
                  </Text>
                  <Text className="text-xs text-muted mt-1">
                    Get notified about new situations
                  </Text>
                </View>
                <Text className="text-2xl">
                  {notificationsEnabled ? "🔔" : "🔕"}
                </Text>
              </View>
            </HapticPressable>
          </View>

          {/* Display Settings */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              Display
            </Text>
            <View className="bg-surface rounded-xl p-4 border border-border">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-base font-semibold text-foreground">
                    Theme
                  </Text>
                  <Text className="text-xs text-muted mt-1">
                    {colorScheme === "dark" ? "Dark Mode" : "Light Mode"}
                  </Text>
                </View>
                <Text className="text-2xl">
                  {colorScheme === "dark" ? "🌙" : "☀️"}
                </Text>
              </View>
            </View>
          </View>

          {/* Game Info */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              Game Information
            </Text>
            <View className="bg-surface rounded-xl p-4 border border-border gap-3">
              <View className="flex-row items-center justify-between pb-3 border-b border-border">
                <Text className="text-sm text-muted">Version</Text>
                <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
              </View>
              <View className="flex-row items-center justify-between pb-3 border-b border-border">
                <Text className="text-sm text-muted">Days Played</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {state.player.dayCount}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Total Playtime</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {Math.floor(state.player.totalPlayTime / 60)}h{" "}
                  {state.player.totalPlayTime % 60}m
                </Text>
              </View>
            </View>
          </View>

          {/* Data Management */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              Data Management
            </Text>
            <HapticPressable
              onPress={handleResetGame}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View className="bg-error/10 rounded-xl p-4 border border-error">
                <Text className="text-base font-semibold text-error">
                  🔄 Reset Game Progress
                </Text>
                <Text className="text-xs text-error/80 mt-2">
                  Start over from the beginning. This cannot be undone.
                </Text>
              </View>
            </HapticPressable>
          </View>

          {/* Credits */}
          <View className="bg-surface rounded-xl p-4 border border-border gap-2">
            <Text className="text-sm font-bold text-foreground">
              About Teenage Trials
            </Text>
            <Text className="text-xs text-muted leading-relaxed">
              A game about navigating the real challenges of teenage life. Built
              with care to explore authentic family dynamics and personal growth.
            </Text>
            <Text className="text-xs text-muted mt-2">
              Made by Manus AI • 2026
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
