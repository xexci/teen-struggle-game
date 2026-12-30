import { Pressable, type PressableProps } from "react-native";
import * as Haptics from "expo-haptics";
import { haptic } from "@/lib/haptics";

interface HapticPressableProps extends PressableProps {
  hapticStyle?: Haptics.ImpactFeedbackStyle;
}

export function HapticPressable({
  hapticStyle = Haptics.ImpactFeedbackStyle.Light,
  onPressIn,
  ...props
}: HapticPressableProps) {
  return (
    <Pressable
      {...props}
      onPressIn={(event) => {
        if (hapticStyle === Haptics.ImpactFeedbackStyle.Medium) haptic.medium();
        else haptic.light();
        onPressIn?.(event);
      }}
    />
  );
}
