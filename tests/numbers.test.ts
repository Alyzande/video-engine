import { describe, expect, it } from "vitest";
import { numberWordsEnGB as n, speakEnGB as speak } from "../scripts/numbers";

describe("numberWordsEnGB", () => {
  it("reads numbers the British way", () => {
    expect(n("407")).toBe("four hundred and seven");
    expect(n("248.9")).toBe("two hundred and forty-eight point nine");
    expect(n("1,005")).toBe("one thousand and five");
    expect(n("2,340")).toBe("two thousand three hundred and forty");
    expect(n("60")).toBe("sixty");
    expect(n("0.25")).toBe("zero point two five");
  });

  it("spells out money, decades and percentages in narration", () => {
    expect(speak("is £31,100 but")).toBe("is thirty-one thousand one hundred pounds but");
    expect(speak("costs £1")).toBe("costs one pound");
    expect(speak("gift is £15, the best")).toBe("gift is fifteen pounds, the best");
    expect(speak("of 4,000, then 12, and 3%, ok")).toBe("of four thousand, then twelve, and three percent, ok");
    expect(speak("costs £2.50")).toBe("costs two pounds fifty pence");
    expect(speak("from the 1950s.")).toBe("from the nineteen fifties.");
    expect(speak("in the 2000s")).toBe("in the two thousands");
    expect(speak("in the 1910s")).toBe("in the nineteen tens");
    expect(speak("about 67.7% of")).toBe("about sixty-seven point seven percent of");
    expect(speak("1,000 loaves")).toBe("one thousand loaves");
  });
});
