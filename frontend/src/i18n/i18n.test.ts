import { describe, expect, it } from "vitest";
import i18n from "@/i18n";
import { toSupportedLanguage } from "./languages";

describe("toSupportedLanguage (GD-46)", () => {
  it.each([
    ["vi", "vi"],
    ["vi-VN", "vi"],
    ["en-US", "en"],
    ["fr", "en"],
    ["ja", "en"],
    [undefined, "en"],
  ] as const)("%s -> %s", (code, expected) => {
    expect(toSupportedLanguage(code)).toBe(expected);
  });
});

describe("fallback to English", () => {
  it("shows English, not the key, when a Vietnamese translation is missing", () => {
    i18n.addResource("en", "translation", "testOnly.missingInVi", "English text");
    expect(i18n.getFixedT("vi")("testOnly.missingInVi" as never)).toBe("English text");
  });
});
