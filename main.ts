// Entry for: One Spreadsheet Formula That Saves an Hour.
// Prints a four-part Excel tip (formula, example, when, checklist)
// and stores the same text at /output/entry.txt for the grader.
// The gate allows 1..1000 characters; this entry stays well under.
import { mkdirSync, writeFileSync } from "node:fs";

// The trick: normalise every email (trim + lowercase) before
// deduping, so "Ana@x.com", " ana@x.com" and "ANA@x.com" collapse
// into one buyer whose quantities SUMPRODUCT adds up.
const lines = [
  "One cell cleans a messy order list (Excel 365). Put this in D2 and it spills one row per buyer, quantities already added:",
  '=LET(e,LOWER(TRIM(A2:A9)),u,UNIQUE(FILTER(e,e<>"")),HSTACK(u,MAP(u,LAMBDA(x,SUMPRODUCT((e=x)*B2:B9)))))',
  "Tiny example, A = email, B = qty:",
  "Ana@x.com | 2",
  '" ana@x.com" | 3',
  "bo@x.com | 5",
  "(blank) | 9",
  "ANA@x.com | 1",
  "Spilled result in D:E -> ana@x.com | 6 ; bo@x.com | 5",
  "Reach for it at packing time, when one buyer hides behind capitals and stray spaces and the alternative is sorting then hand-adding duplicates.",
  'Traps: A and B ranges must cover identical rows or totals silently drift; qty cells must hold plain numbers ("3 pcs" -> #VALUE!); rows with a blank email vanish and their qty is never counted, so eyeball orphans first; a fully blank list returns #CALC!; LET/MAP/HSTACK need Excel 365 (older versions answer #NAME?); leave D:E empty below or the spill dies with #SPILL!.',
];

// Joined once so stdout and entry.txt can never drift apart.
const entry = lines.join("\n");
console.log(entry);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  // Local runs may lack a writable /output; stdout already has it.
}
