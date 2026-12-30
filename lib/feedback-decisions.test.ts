import { describe, expect, it } from "vitest";
import {
  shouldPlayAudio,
  shouldScheduleCriticalStress,
  shouldScheduleDailyReminder,
  shouldUseNativeFeedback,
} from "./feedback-decisions";

describe("feedback decisions", () => {
  it("keeps haptics native-only while allowing visual web fallback", () => {
    expect(shouldUseNativeFeedback("ios")).toBe(true);
    expect(shouldUseNativeFeedback("android")).toBe(true);
    expect(shouldUseNativeFeedback("web")).toBe(false);
  });

  it("only plays sound when enabled on a native platform", () => {
    expect(shouldPlayAudio("ios", true)).toBe(true);
    expect(shouldPlayAudio("android", false)).toBe(false);
    expect(shouldPlayAudio("web", true)).toBe(false);
  });

  it("schedules critical-stress reminders at 80 or above", () => {
    expect(shouldScheduleCriticalStress(79, true)).toBe(false);
    expect(shouldScheduleCriticalStress(80, true)).toBe(true);
    expect(shouldScheduleCriticalStress(100, false)).toBe(false);
  });

  it("does not request native daily reminders on web", () => {
    expect(shouldScheduleDailyReminder("ios", true)).toBe(true);
    expect(shouldScheduleDailyReminder("web", true)).toBe(false);
    expect(shouldScheduleDailyReminder("android", false)).toBe(false);
  });
});
