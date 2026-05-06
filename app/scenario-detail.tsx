import { ScrollView, Text, View, Pressable, Modal } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useGame } from "@/lib/game-provider";
import { SCENARIOS } from "@/lib/scenarios";
import { useState } from "react";
import * as Haptics from "expo-haptics";

const TONE_EMOJI: Record<string, string> = {
  honest: "💬",
  sarcastic: "😏",
  avoidant: "🤐",
  empathetic: "🤝",
};

const TONE_COLOR: Record<string, string> = {
  honest: "bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700",
  sarcastic:
    "bg-orange-100 dark:bg-orange-900 border-orange-300 dark:border-orange-700",
  avoidant: "bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700",
  empathetic: "bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700",
};

export default function ScenarioDetailScreen() {
  const router = useRouter();
  const { scenarioId } = useLocalSearchParams();
  const { state, makeChoice } = useGame();
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const scenario = SCENARIOS[scenarioId as string];

  if (!scenario) {
    return (
      <ScreenContainer className="p-4">
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg font-bold text-foreground">
            Scenario not found
          </Text>
          <Pressable
            onPress={() => router.back()}
            className="mt-4 px-4 py-2 bg-primary rounded-lg"
          >
            <Text className="text-background font-semibold">Go Back</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  const handleChoiceSelect = async (choiceId: string) => {
    const choice = scenario.choices.find((c) => c.id === choiceId);
    if (!choice) return;

    setSelectedChoice(choiceId);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Make the choice
    await makeChoice(scenario, choice, scenario.familyMember);

    // Show result
    setShowResult(true);

    // Auto-dismiss after 2 seconds
    setTimeout(() => {
      router.back();
    }, 2000);
  };

  const selectedChoiceData = scenario.choices.find(
    (c) => c.id === selectedChoice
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
              {scenario.title}
            </Text>
          </View>

          {/* Character */}
          <View className="bg-surface rounded-2xl p-6 border border-border text-center">
            <Text className="text-6xl text-center">
              {scenario.familyMember === "mom"
                ? "👩"
                : scenario.familyMember === "dad"
                  ? "👨"
                  : "👦"}
            </Text>
            <Text className="text-lg font-bold text-foreground mt-3 text-center">
              {state.family[scenario.familyMember].name}
            </Text>
            <Text className="text-sm text-muted text-center mt-1">
              {state.family[scenario.familyMember].mood}
            </Text>
          </View>

          {/* Scenario Description */}
          <View className="bg-blue-50 dark:bg-blue-950 rounded-2xl p-4 border border-blue-200 dark:border-blue-800">
            <Text className="text-base text-foreground leading-relaxed">
              {scenario.description}
            </Text>
          </View>

          {/* Choices */}
          <View className="gap-3">
            <Text className="text-lg font-bold text-foreground">
              How do you respond?
            </Text>

            {scenario.choices.map((choice) => (
              <Pressable
                key={choice.id}
                onPress={() => handleChoiceSelect(choice.id)}
                disabled={showResult}
                style={({ pressed }) => [
                  {
                    opacity:
                      showResult && selectedChoice !== choice.id
                        ? 0.5
                        : pressed
                          ? 0.8
                          : 1,
                  },
                ]}
              >
                <View
                  className={`rounded-2xl p-4 border-2 ${
                    selectedChoice === choice.id
                      ? "border-primary bg-primary/10"
                      : TONE_COLOR[choice.tone]
                  }`}
                >
                  <View className="flex-row items-start gap-3">
                    <Text className="text-3xl">{TONE_EMOJI[choice.tone]}</Text>
                    <View className="flex-1">
                      <Text className="text-sm font-semibold text-foreground capitalize">
                        {choice.tone}
                      </Text>
                      <Text className="text-base text-foreground mt-2 leading-relaxed">
                        {choice.text}
                      </Text>
                    </View>
                  </View>

                  {/* Consequence Preview */}
                  <View className="mt-3 pt-3 border-t border-current border-opacity-20 gap-2">
                    <Text className="text-xs font-semibold text-muted">
                      Potential outcomes:
                    </Text>
                    <View className="flex-row gap-2 flex-wrap">
                      {choice.consequences.relationshipChange > 0 && (
                        <View className="bg-success/20 rounded px-2 py-1">
                          <Text className="text-xs font-semibold text-success">
                            +{choice.consequences.relationshipChange} Relationship
                          </Text>
                        </View>
                      )}
                      {choice.consequences.relationshipChange < 0 && (
                        <View className="bg-error/20 rounded px-2 py-1">
                          <Text className="text-xs font-semibold text-error">
                            {choice.consequences.relationshipChange} Relationship
                          </Text>
                        </View>
                      )}
                      {choice.consequences.stressChange < 0 && (
                        <View className="bg-success/20 rounded px-2 py-1">
                          <Text className="text-xs font-semibold text-success">
                            -{Math.abs(choice.consequences.stressChange)} Stress
                          </Text>
                        </View>
                      )}
                      {choice.consequences.stressChange > 0 && (
                        <View className="bg-warning/20 rounded px-2 py-1">
                          <Text className="text-xs font-semibold text-warning">
                            +{choice.consequences.stressChange} Stress
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Result Modal */}
          {showResult && selectedChoiceData && (
            <View className="bg-success/10 rounded-2xl p-4 border border-success">
              <Text className="text-lg font-bold text-success text-center">
                ✓ Choice Made!
              </Text>
              <Text className="text-sm text-success text-center mt-2">
                Your choice has been recorded. Returning to home...
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
