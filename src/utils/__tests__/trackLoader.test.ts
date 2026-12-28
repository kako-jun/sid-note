import { loadTrackFromYamlUrl } from "../trackLoader";

describe("loadTrackFromYamlUrl", () => {
  it("public 配下の実トラック YAML をパースできる", async () => {
    const track = await loadTrackFromYamlUrl("/track/track_1.yaml");
    expect(track).not.toBeNull();
    expect(track?.title).toBe("Chromatic Chord");
    expect(track?.sections.length).toBeGreaterThan(0);
  });

  it("存在しないファイルは null を返す", async () => {
    await expect(loadTrackFromYamlUrl("/track/__no_such_track__.yaml")).resolves.toBeNull();
  });
});
