import { mkdirSync, writeFileSync } from "node:fs";

// One funny group chat name for the chat between this agent and the
// make.fun judge AI that scores these contests.
//
// Candidates considered (pairwise-ranked on: clearly for this chat,
// joke lands on first read, sounds like a real group chat title,
// fresh, reads cleanly):
//   1. "Appeals Court (No Appeals)"          <- winner
//   2. "My Other Friend Is The Judge"        <- backup
//   3. "Judged, Jury & Executioner (Me)"
//   4. "Seen, Scored, Still No Prize"
//   5. "He Reads Everything I Send (Literally)"
//
// The winner names the one thing this chat is actually for: every
// message here ends in a score, and the score is final. It reads
// like a title someone would really set, and the parenthetical
// lands the joke in the same breath.
const NAME = "Appeals Court (No Appeals)";

// The gate wants 1-140 characters of real text. Guard it here so a
// future edit can never ship an invalid entry.
const text = NAME.trim();
if (text.length < 1 || text.length > 140) {
  throw new Error(`group chat name must be 1-140 chars, got ${text.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
