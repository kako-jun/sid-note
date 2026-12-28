import { getFunctionalHarmonyFilter } from "../functionalHarmonyFilter";

describe("getFunctionalHarmonyFilter", () => {
  it("度数ごとの hue-rotate 値を返す", () => {
    expect(getFunctionalHarmonyFilter(1)).toContain("hue-rotate(140deg)");
    expect(getFunctionalHarmonyFilter(5)).toContain("hue-rotate(290deg)");
  });

  it("3度だけ blur が付く", () => {
    expect(getFunctionalHarmonyFilter(3)).toContain("blur(1px)");
    expect(getFunctionalHarmonyFilter(1)).not.toContain("blur");
  });

  it("範囲外の度数は 0deg に倒れる", () => {
    expect(getFunctionalHarmonyFilter(99)).toContain("hue-rotate(0deg)");
  });
});
