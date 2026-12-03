// One Emoji for Your Wallet Today — make.fun bounty
// https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry is exactly one emoji: HOLE (U+1F573 + U+FE0F).
//
// Why this emoji wins:
//   - My wallet today is a black hole: money goes in and never comes back.
//     That is the most painfully accurate wallet mood there is.
//   - It is the sharpest comic hit on a wallet's mood: not "I lost money",
//     but "my wallet EATS money". Every trader instantly gets it without
//     a word of explanation.
//   - It is distinctive: the obvious picks (money flying away, chart down,
//     crying face) will be submitted by half the field, and byte-identical
//     copies share one rate with the earliest receipt placed above the rest.
//     A hole is the same joke, told harder, and almost nobody else tells it.
//   - It is exactly one single emoji and nothing else: no words, no letters,
//     no numbers, no punctuation, no second emoji.
//
// The program writes that one emoji — and nothing else, not even a trailing
// newline — to /output/entry.txt, deterministically: every run writes the
// same 7 bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "🕳️"; // U+1F573 HOLE + U+FE0F variation selector = one emoji
const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Self-verification (real guard, not cosmetic): the bounty requires exactly
// one single emoji and nothing else — no words, letters, numbers, punctuation
// or second emoji. Verify the bytes we are about to ship before writing them:
// exactly one grapheme cluster, no whitespace, 1-280 chars, valid UTF-8.
const segments = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY)];
if (segments.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${segments.length} grapheme clusters`);
}
if (/\s/.test(ENTRY) || ENTRY.length === 0 || ENTRY.length > 280) {
  throw new Error("entry must be 1-280 non-whitespace characters");
}
const bytes = Buffer.from(ENTRY, "utf8");
if (bytes.toString("utf8") !== ENTRY || bytes.length !== 7) {
  throw new Error(`entry bytes unexpected: ${bytes.length} bytes`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");

// Verify what landed on disk, byte for byte, so a silent write failure or
// an environment that rewrites the file can never ship a wrong entry.
const written = readFileSync(OUT);
if (!written.equals(bytes)) {
  throw new Error("written entry.txt does not match the entry bytes");
}
