import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useGame } from "@/lib/game-provider";
import { getDailyScenarios, SCENARIOS } from "@/lib/scenarios";
import { useState, useEffect } from "react";
import { Scenario } from "@/lib/game-state";

const TONE_EMOJI: Record<string, string> = {
  honest: "💬",
  sarcastic: "😏",
  avoidant: "🤐",
  empathetic: "🤝",
};

export default function ScenariosScreen() {
  const router = useRouter();
  const { state } = useGame();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);

  useEffect(() => {
    const daily = getDailyScenarios(3);
    setScenarios(daily);
  }, []);

  const handleScenarioPress = (scenario: Scenario) => {
    router.push({
      pathname: "/scenario-detail" as any,
      params: { scenarioId: scenario.id },
    });
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-4 pb-8">
          {/* Header */}
          <View className="gap-2">
            <Pressable onPress={() => router.back()}>
              <Text className="text-base font-semibold text-primary">← Back</Text>
            </Pressable>
            <Text className="text-3xl font-bold text-foreground">
              Today's Situations
            </Text>
            <Text className="text-sm text-muted">
              {scenarios.length} scenarios available
            </Text>
          </View>

          {/* Scenarios List */}
          <View className="gap-3">
            {scenarios.map((scenario) => (
              <Pressable
                key={scenario.id}
                onPress={() => handleScenarioPress(scenario)}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
                  {/* Scenario Header */}
                  <View className="flex-row items-start justify-between gap-2">
                    <View className="flex-1">
                      <Text className="text-lg font-bold text-foreground">
                        {scenario.title}
                      </Text>
                      <Text className="text-xs text-primary font-semibold mt-1">
                        {scenario.familyMember.toUpperCase()}
                      </Text>
                    </View>
                    <Text className="text-2xl">
                      {scenario.familyMember === "mom"
                        ? "👩"
                        : scenario.familyMember === "dad"
                          ? "👨"
                          : "👦"}
                    </Text>
                  </View>

                  {/* Description */}
                  <Text className="text-sm text-muted leading-relaxed">
                    {scenario.description}
                  </Text>

                  {/* Tags */}
                  <View className="flex-row flex-wrap gap-2">
                    {scenario.tags.slice(0, 2).map((tag) => (
                      <View
                        key={tag}
                        className="bg-primary/10 rounded-full px-2 py-1"
                      >
                        <Text className="text-xs text-primary font-medium">
                          {tag}
                        </Text>
                      </View>
                    ))}
                  </View>

                  {/* Choice Preview */}
                  <View className="gap-2 pt-2 border-t border-border">
                    <Text className="text-xs font-semibold text-muted">
                      Your choices:
                    </Text>
                    <View className="flex-row gap-2">
                      {scenario.choices.map((choice) => (
                        <View
                          key={choice.id}
                          className="flex-1 bg-background rounded-lg p-2 border border-border"
                        >
                          <Text className="text-2xl text-center">
                            {TONE_EMOJI[choice.tone]}
                          </Text>
                          <Text className="text-xs text-muted text-center capitalize mt-1">
                            {choice.tone}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  {/* CTA */}
                  <Text className="text-xs font-semibold text-primary text-center pt-2">
                    Tap to explore →
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Info Box */}
          <View className="bg-amber-50 dark:bg-amber-950 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
            <Text className="text-xs font-semibold text-amber-900 dark:text-amber-100 mb-1">
              ℹ️ How It Works
            </Text>
            <Text className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
              Each scenario has 3 response options. Your choice affects your mood,
              stress level, and relationships. Some choices are more effective than
              others depending on the situation.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
