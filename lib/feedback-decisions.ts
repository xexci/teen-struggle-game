export function shouldUseNativeFeedback(platform: string) {
  return platform !== "web";
}

export function shouldPlayAudio(platform: string, enabled: boolean) {
  return platform !== "web" && enabled;
}

export function shouldScheduleCriticalStress(stress: number, enabled: boolean) {
  return enabled && stress >= 80;
}

export function shouldScheduleDailyReminder(platform: string, enabled: boolean) {
  return platform !== "web" && enabled;
}
