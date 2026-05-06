import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useGame } from "@/lib/game-provider";

const MOOD_EMOJI: Record<string, string> = {
  happy: "😊",
  stressed: "😰",
  anxious: "😟",
  calm: "😌",
  sad: "😢",
  angry: "😠",
};

export default function StatsScreen() {
  const router = useRouter();
  const { state } = useGame();

  const totalChoices = state.player.choicesMade.length;
  const totalConversations = Object.values(state.family).reduce(
    (sum, member) => sum + member.dialoguesSeen.length,
    0
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-6 pb-8">
          {/* Header */}
          <View className="gap-2">
            <Pressable onPress={() => router.back()}>
              <Text className="text-base font-semibold text-primary">← Back</Text>
            </Pressable>
            <Text className="text-3xl font-bold text-foreground">
              Progress & Stats
            </Text>
            <Text className="text-sm text-muted">
              Track your journey
            </Text>
          </View>

          {/* Overall Progress */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-4">
            <Text className="text-lg font-bold text-foreground">
              Story Progress
            </Text>
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Overall Completion</Text>
                <Text className="text-sm font-bold text-primary">
                  {state.player.storyProgress}%
                </Text>
              </View>
              <View className="h-4 bg-border rounded-full overflow-hidden">
                <View
                  className="bg-gradient-to-r from-primary to-success h-full"
                  style={{
                    width: `${state.player.storyProgress}%`,
                  }}
                />
              </View>
            </View>
          </View>

          {/* Relationship Meters */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              Family Relationships
            </Text>
            {Object.entries(state.family).map(([key, member]) => (
              <View
                key={key}
                className="bg-surface rounded-xl p-3 border border-border gap-2"
              >
                <View className="flex-row items-center justify-between">
                  <Text className="text-base font-semibold text-foreground">
                    {member.name}
                  </Text>
                  <Text className="text-sm font-bold text-primary">
                    {member.relationship}%
                  </Text>
                </View>
                <View className="h-2 bg-border rounded-full overflow-hidden">
                  <View
                    className="bg-primary h-full"
                    style={{
                      width: `${member.relationship}%`,
                    }}
                  />
                </View>
              </View>
            ))}
          </View>

          {/* Statistics */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              Statistics
            </Text>
            <View className="grid grid-cols-2 gap-3">
              <View className="bg-surface rounded-xl p-4 border border-border gap-2">
                <Text className="text-2xl font-bold text-primary">
                  {state.player.dayCount}
                </Text>
                <Text className="text-xs text-muted">Days Played</Text>
              </View>
              <View className="bg-surface rounded-xl p-4 border border-border gap-2">
                <Text className="text-2xl font-bold text-primary">
                  {totalChoices}
                </Text>
                <Text className="text-xs text-muted">Choices Made</Text>
              </View>
              <View className="bg-surface rounded-xl p-4 border border-border gap-2">
                <Text className="text-2xl font-bold text-primary">
                  {totalConversations}
                </Text>
                <Text className="text-xs text-muted">Conversations</Text>
              </View>
              <View className="bg-surface rounded-xl p-4 border border-border gap-2">
                <Text className="text-2xl font-bold text-primary">
                  {state.player.achievements.length}
                </Text>
                <Text className="text-xs text-muted">Achievements</Text>
              </View>
            </View>
          </View>

          {/* Current Mood */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-lg font-bold text-foreground">
              Current State
            </Text>
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Mood</Text>
                <View className="flex-row items-center gap-2">
                  <Text className="text-2xl">
                    {MOOD_EMOJI[state.player.mood]}
                  </Text>
                  <Text className="text-sm font-semibold text-foreground capitalize">
                    {state.player.mood}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Stress Level</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {state.player.stress}%
                </Text>
              </View>
            </View>
          </View>

          {/* Info */}
          <View className="bg-green-50 dark:bg-green-950 rounded-xl p-4 border border-green-200 dark:border-green-800">
            <Text className="text-xs font-semibold text-green-900 dark:text-green-100 mb-1">
              ✨ Keep Playing
            </Text>
            <Text className="text-xs text-green-800 dark:text-green-200 leading-relaxed">
              Your progress is automatically saved. Continue playing to unlock new
              scenarios, achievements, and deepen your relationships with family
              members.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
