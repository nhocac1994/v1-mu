import { readFileSync } from "fs";
import { join } from "path";
import { eventsConfig } from "./config-data";

export function getFacebookCopy(): string {
  const filePath = join(process.cwd(), eventsConfig.facebookEvent.copyFile);
  return readFileSync(filePath, "utf-8").trim();
}
