import { ScrollView, Text, View, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { HapticPressable } from "@/components/haptic-pressable";
import { useGame } from "@/lib/game-provider";
import { SCENARIOS } from "@/lib/scenarios";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

const MOOD_EMOJI: Record<string, string> = {
  happy: "😊",
  stressed: "😰",
  anxious: "😟",
  calm: "😌",
  sad: "😢",
  angry: "😠",
};

const MOOD_COLOR: Record<string, string> = {
  happy: "text-green-500",
  stressed: "text-orange-500",
  anxious: "text-red-500",
  calm: "text-blue-500",
  sad: "text-purple-500",
  angry: "text-red-600",
};

export default function HomeScreen() {
  const router = useRouter();
  const { state } = useGame();
  const colors = useColors();

  const stressColor =
    state.player.stress > 70
      ? "bg-error"
      : state.player.stress > 40
        ? "bg-warning"
        : "bg-success";

  return (
    <ScreenContainer className="p-4">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-6 pb-8">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Teenage Trials
            </Text>
            <Text className="text-sm text-muted">
              Day {state.player.dayCount} • {state.player.storyProgress}% Story Progress
            </Text>
          </View>

          {/* Player Mood & Stress */}
          <View className="bg-surface rounded-2xl p-4 gap-3 border border-border">
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-semibold text-foreground">
                Your Mood
              </Text>
              <Text className="text-3xl">
                {MOOD_EMOJI[state.player.mood]}
              </Text>
            </View>
            <Text className="text-sm text-muted capitalize">
              {state.player.mood}
            </Text>

            {/* Stress Bar */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-xs font-medium text-muted">Stress Level</Text>
                <Text className="text-xs text-muted">{state.player.stress}%</Text>
              </View>
              <View className="h-2 bg-border rounded-full overflow-hidden">
                <View
                  className={cn(stressColor, "h-full")}
                  style={{ width: `${state.player.stress}%` }}
                />
              </View>
            </View>
          </View>

          {/* Family Status */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">
              Family Status
            </Text>
            {Object.entries(state.family).map(([key, member]) => (
              <HapticPressable
                key={key}
                onPress={() => router.push("/family")}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <View className="bg-surface rounded-xl p-3 border border-border flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">
                      {member.name}
                    </Text>
                    <Text className="text-xs text-muted">
                      {MOOD_EMOJI[member.mood]} {member.mood}
                    </Text>
                  </View>
                  <View className="items-end gap-1">
                    <Text className="text-sm font-semibold text-primary">
                      {member.relationship}%
                    </Text>
                    <View className="h-1 w-12 bg-border rounded-full overflow-hidden">
                      <View
                        className="bg-primary h-full"
                        style={{
                          width: `${member.relationship}%`,
                        }}
                      />
                    </View>
                  </View>
                </View>
              </HapticPressable>
            ))}
          </View>

          {/* Quick Actions */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">
              What would you like to do?
            </Text>
            <View className="gap-2">
              <HapticPressable
                onPress={() => router.push("/scenarios")}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.8 : 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
              >
                <View className="bg-primary rounded-xl p-4">
                  <Text className="text-base font-semibold text-background">
                    📋 Today's Situations
                  </Text>
                </View>
              </HapticPressable>

              <HapticPressable
                onPress={() => router.push("/family")}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.8 : 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
              >
                <View className="bg-surface border border-border rounded-xl p-4">
                  <Text className="text-base font-semibold text-foreground">
                    👨‍👩‍👧 Family Room
                  </Text>
                </View>
              </HapticPressable>

              <HapticPressable
                onPress={() => router.push("/stats")}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.8 : 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
              >
                <View className="bg-surface border border-border rounded-xl p-4">
                  <Text className="text-base font-semibold text-foreground">
                    📊 Progress
                  </Text>
                </View>
              </HapticPressable>

              <HapticPressable
                onPress={() => router.push("/settings")}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.8 : 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
              >
                <View className="bg-surface border border-border rounded-xl p-4">
                  <Text className="text-base font-semibold text-foreground">
                    ⚙️ Settings
                  </Text>
                </View>
              </HapticPressable>
            </View>
          </View>

          {/* Story Tip */}
          <View className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <Text className="text-xs font-semibold text-blue-900 mb-1">
              💡 Tip
            </Text>
            <Text className="text-xs text-blue-800 leading-relaxed">
              Your choices matter. Different responses lead to different outcomes
              and relationship changes. Be honest, empathetic, or sarcastic—each
              has consequences.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
