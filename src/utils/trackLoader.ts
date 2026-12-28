import { TrackSchema, TrackType } from "@/schemas/trackSchema";
import { toCamelCaseKeysDeep } from "@/utils/objectUtil";
import yaml from "js-yaml";
// Node.jsのfsとpathを追加
import fs from "fs/promises";
import path from "path";

export async function loadTrackFromYamlUrl(url: string): Promise<TrackType | null> {
  // サーバー側ならファイルシステムから直接読む
  // urlは"/track/track_11.yaml"のような形式を想定
  const filePath = path.join(process.cwd(), "public", url.replace(/^\/?/, ""));
  let text: string;
  try {
    text = await fs.readFile(filePath, "utf8");
  } catch (err) {
    // instanceof Error は実行環境（jest の realm 等）で失敗しうるため、code だけで判定する
    if ((err as NodeJS.ErrnoException | null)?.code === "ENOENT") {
      return null;
    }

    throw err;
  }

  const raw = yaml.load(text);
  const camel = toCamelCaseKeysDeep(raw);
  const parsed = TrackSchema.safeParse(camel);
  if (!parsed.success) {
    throw new Error("Invalid track yaml: " + JSON.stringify(parsed.error.issues, null, 2));
  }

  return parsed.data;
}
