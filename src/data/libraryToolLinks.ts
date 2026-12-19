// A library document and the tool that does the same job from your own material.
// One sentence, shown under the document's article. Strings are text, objects are links.
type Part = string | { to: string; label: string };

const productionNotes: Part[] = [
  "Keeping this up to date during the shoot? ",
  { to: "/production-notes", label: "Production Notes" },
  " keeps a running record of what changes on set, tagged by department, day and scene, and prints one report at wrap.",
];
const receipts: Part[] = [
  "Tracking this across a whole shoot? ",
  { to: "/receipts-expenses", label: "Receipts & Expenses" },
  " lets crew photograph receipts from set and keeps the totals by department.",
];

export const libraryToolLinks: Record<string, Part[]> = {
  "/library/script-breakdown-sheet": [
    "Would rather not fill this in by hand? ",
    { to: "/script-breakdown", label: "Script Breakdown" },
    " reads a scene and lists its props, wardrobe, locations and vehicles for you.",
  ],
  "/library/crew-contact-list": [
    "Collecting details from the whole team? The ",
    { to: "/contact-cast-crew", label: "Cast & Crew List" },
    " gathers every contact through one shareable link and keeps a printable master sheet.",
  ],
  "/library/daily-production-report": productionNotes,
  "/library/continuity-report": productionNotes,
  "/library/expense-report": receipts,
  "/library/petty-cash-reconciliation": receipts,
  "/library/mileage-log": receipts,
  "/library/safety-meeting-acknowledgement": [
    "Crew working in more than one language? The ",
    { to: "/set-translator", label: "Set Translator" },
    " sends the same safety note in each of them at once.",
  ],
  "/library/screenplay-title-page": [
    "Before the script goes out, ",
    { to: "/script-analysis", label: "Script Analysis" },
    " checks its act breaks, pacing and character arcs.",
  ],
};
