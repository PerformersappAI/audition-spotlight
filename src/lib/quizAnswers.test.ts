import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Rule: a member's browser never receives a quiz's correct answers before the
// attempt is submitted. Only the admin screens may read the questions table.
const memberFiles = [
  "src/hooks/useCourseQuizzes.ts",
  "src/components/training/QuizTaker.tsx",
  "src/components/training/QuizResults.tsx",
  "src/pages/CourseDetail.tsx",
];

test("member quiz code never reads the questions table directly", () => {
  for (const file of memberFiles) {
    const source = readFileSync(file, "utf8");
    assert.ok(!/from\(\s*['"]quiz_questions['"]\s*\)/.test(source), `${file} reads quiz_questions directly`);
  }
});

test("member quiz code does not score answers in the browser", () => {
  const hook = readFileSync("src/hooks/useCourseQuizzes.ts", "utf8");
  assert.ok(hook.includes("rpc('get_quiz_questions'"));
  assert.ok(hook.includes("rpc('submit_quiz_attempt'"));
  assert.ok(!/from\(\s*['"]user_quiz_attempts['"]\s*\)\s*\.insert/.test(hook.replace(/\s+/g, " ")), "attempt is inserted from the browser");
});
