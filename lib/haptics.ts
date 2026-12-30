import { Platform } from "react-native";
import * as Haptics from "expo-haptics";

function runNative(action: () => Promise<void>) {
  if (Platform.OS === "web") return;
  void action().catch(() => undefined);
}

export const haptic = {
  light: () => runNative(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  medium: () => runNative(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  success: () => runNative(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () => runNative(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
};
