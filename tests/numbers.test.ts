import { describe, expect, it } from "vitest";
import { numberWordsEnGB as n } from "../scripts/numbers";

describe("numberWordsEnGB", () => {
  it("reads numbers the British way", () => {
    expect(n("407")).toBe("four hundred and seven");
    expect(n("248.9")).toBe("two hundred and forty-eight point nine");
    expect(n("1,005")).toBe("one thousand and five");
    expect(n("2,340")).toBe("two thousand three hundred and forty");
    expect(n("60")).toBe("sixty");
    expect(n("0.25")).toBe("zero point two five");
  });
});
