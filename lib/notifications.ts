import { Platform } from "react-native";
import * as Notifications from "expo-notifications";

export const NOTIFICATION_IDS = {
  daily: "teenage-trials-daily-scenario",
  criticalStress: "teenage-trials-critical-stress",
} as const;

export function configureNotificationHandler() {
  if (Platform.OS === "web") return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

async function ensurePermission() {
  if (Platform.OS === "web") return false;
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("daily-reminders", {
      name: "Daily reminders",
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 150],
      lightColor: "#F97316",
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.status === "granted") return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.status === "granted";
}

async function cancelIfScheduled(identifier: string) {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  const match = scheduled.find((item) => item.identifier === identifier);
  if (match) await Notifications.cancelScheduledNotificationAsync(identifier);
}

export async function scheduleDailyScenarioReminder(enabled: boolean) {
  if (Platform.OS === "web") return;
  await cancelIfScheduled(NOTIFICATION_IDS.daily);
  if (!enabled || !(await ensurePermission())) return;

  await Notifications.scheduleNotificationAsync({
    identifier: NOTIFICATION_IDS.daily,
    content: {
      title: "A new family moment is waiting",
      body: "Open Teenage Trials to see what today brings.",
      data: { route: "/scenarios" },
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.CALENDAR, hour: 9, minute: 0, repeats: true },
  });
}

export async function syncCriticalStressNotification(stress: number, enabled: boolean) {
  if (Platform.OS === "web") return;
  await cancelIfScheduled(NOTIFICATION_IDS.criticalStress);
  if (!enabled || stress < 80 || !(await ensurePermission())) return;

  await Notifications.scheduleNotificationAsync({
    identifier: NOTIFICATION_IDS.criticalStress,
    content: {
      title: "Stress is running high",
      body: "Take a breath, then check in with yourself or someone at home.",
      data: { route: "/stats" },
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 60 * 60, repeats: true },
  });
}
