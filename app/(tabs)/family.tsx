import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useGame } from "@/lib/game-provider";

const FAMILY_EMOJI: Record<string, string> = {
  mom: "👩",
  dad: "👨",
  sibling: "👦",
};

const MOOD_EMOJI: Record<string, string> = {
  happy: "😊",
  stressed: "😰",
  anxious: "😟",
  calm: "😌",
  sad: "😢",
  angry: "😠",
};

export default function FamilyScreen() {
  const router = useRouter();
  const { state } = useGame();

  const handleFamilyMemberPress = (member: string) => {
    // For now, just show family info in the current screen
    // In a full implementation, this would navigate to a detail screen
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
            <Pressable onPress={() => router.back()}>
              <Text className="text-base font-semibold text-primary">← Back</Text>
            </Pressable>
            <Text className="text-3xl font-bold text-foreground">
              Family Room
            </Text>
            <Text className="text-sm text-muted">
              Interact with your family members
            </Text>
          </View>

          {/* Living Room Background */}
          <View className="bg-gradient-to-b from-orange-100 to-yellow-50 dark:from-orange-900 dark:to-yellow-900 rounded-2xl p-6 min-h-64 border border-border">
            <Text className="text-center text-5xl mb-4">🏠</Text>
            <Text className="text-center text-sm text-muted">
              A cozy living room where family moments happen
            </Text>
          </View>

          {/* Family Members */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">
              Family Members
            </Text>

            {Object.entries(state.family).map(([key, member]) => (
              <Pressable
                key={key}
                onPress={() => handleFamilyMemberPress(key)}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.7 : 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
              >
                <View className="bg-surface rounded-2xl p-4 border border-border gap-4">
                  {/* Member Header */}
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-xl font-bold text-foreground">
                        {member.name}
                      </Text>
                      <Text className="text-sm text-muted mt-1">
                        {MOOD_EMOJI[member.mood]} {member.mood}
                      </Text>
                    </View>
                    <Text className="text-5xl">{FAMILY_EMOJI[key as keyof typeof FAMILY_EMOJI]}</Text>
                  </View>

                  {/* Relationship Meter */}
                  <View className="gap-2">
                    <View className="flex-row items-center justify-between">
                      <Text className="text-xs font-semibold text-muted">
                        Relationship
                      </Text>
                      <Text className="text-sm font-bold text-primary">
                        {member.relationship}%
                      </Text>
                    </View>
                    <View className="h-3 bg-border rounded-full overflow-hidden">
                      <View
                        className="bg-primary h-full rounded-full"
                        style={{
                          width: `${member.relationship}%`,
                        }}
                      />
                    </View>
                  </View>

                  {/* Interaction Stats */}
                  <View className="flex-row justify-between gap-2 pt-2 border-t border-border">
                    <View className="flex-1">
                      <Text className="text-xs text-muted">Conversations</Text>
                      <Text className="text-lg font-bold text-foreground">
                        {member.dialoguesSeen.length}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-xs text-muted">Last Talk</Text>
                      <Text className="text-lg font-bold text-foreground">
                        {member.lastInteraction === 0
                          ? "Never"
                          : "Today"}
                      </Text>
                    </View>
                  </View>

                  {/* CTA */}
                  <Text className="text-xs font-semibold text-primary text-center pt-2">
                    Tap to talk →
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Tips */}
          <View className="bg-purple-50 dark:bg-purple-950 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
            <Text className="text-xs font-semibold text-purple-900 dark:text-purple-100 mb-1">
              💬 Communication Tips
            </Text>
            <Text className="text-xs text-purple-800 dark:text-purple-200 leading-relaxed">
              Different family members respond to different communication styles.
              Pay attention to what works best with each person. Building
              relationships takes time and consistent effort.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
