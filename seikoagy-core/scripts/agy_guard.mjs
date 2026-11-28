#!/usr/bin/env node
// SeikoAGY Antigravity-native PreToolUse command guard.
// Antigravity hooks MUST exit 0 and emit JSON on stdout (non-zero fails open).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const patternsPath = path.join(__dirname, "dangerous-patterns.txt");

function extractCommand(payload) {
  if (!payload || typeof payload !== "object") return "";
  const candidates = [
    payload.command,
    payload.CommandLine,
    payload.tool_input?.command,
    payload.tool_input?.CommandLine,
    payload.toolInput?.command,
    payload.toolInput?.CommandLine,
    payload.arguments?.command,
    payload.arguments?.CommandLine,
    payload.input?.command,
    payload.input?.CommandLine,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim().length > 0) return c;
  }
  return "";
}

function compilePatterns(rawText) {
  const regexes = [];
  for (const rawLine of rawText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    // Normalize POSIX [:space:] inside character classes for JS RegExp compatibility.
    const jsPattern = line.replaceAll("[:space:]", "\\s");
    try {
      regexes.push({ raw: line, re: new RegExp(jsPattern) });
    } catch {
      // Skip uncompilable patterns rather than crashing the guard
    }
  }
  return regexes;
}

function main() {
  let rawInput = "";
  try {
    rawInput = fs.readFileSync(0, "utf8");
  } catch {
    process.stdout.write("{}\n");
    return;
  }

  if (!rawInput.trim() || !fs.existsSync(patternsPath)) {
    process.stdout.write("{}\n");
    return;
  }

  let command = "";
  try {
    const parsed = JSON.parse(rawInput);
    command = extractCommand(parsed);
  } catch {
    command = rawInput.trim();
  }

  if (!command) {
    process.stdout.write("{}\n");
    return;
  }

  const patterns = compilePatterns(fs.readFileSync(patternsPath, "utf8"));
  for (const { raw, re } of patterns) {
    if (re.test(command)) {
      const response = {
        decision: "deny",
        reason: `SeikoAGY guard blocked dangerous command matching pattern: ${raw}`,
      };
      process.stdout.write(JSON.stringify(response) + "\n");
      return;
    }
  }

  process.stdout.write("{}\n");
}

main();
