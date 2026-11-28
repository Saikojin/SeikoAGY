#!/usr/bin/env node
// SeikoAGY Antigravity-native SessionStart directive injector.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contextPath = path.join(__dirname, "session-start-context.md");

function main() {
  if (!fs.existsSync(contextPath)) {
    process.stdout.write("{}\n");
    return;
  }
  const content = fs.readFileSync(contextPath, "utf8").trim();
  if (!content) {
    process.stdout.write("{}\n");
    return;
  }
  const response = {
    injectSteps: [{ userMessage: content }],
  };
  process.stdout.write(JSON.stringify(response) + "\n");
}

main();
