import { strict as assert } from "node:assert";
import { test } from "node:test";

import {
  buildScreenplayTitlePage,
  getScreenplayTitlePageContent,
  screenplayTitlePageFilename,
  type ScreenplayTitlePageForm,
} from "./screenplayTitlePage";

const makeForm = (
  overrides: Partial<ScreenplayTitlePageForm> = {},
): ScreenplayTitlePageForm => ({
  title: "The Last Reel",
  writerName: "Ada Lovelace",
  secondWriterName: "",
  writerJoin: "and",
  creditType: "written by",
  basedOn: "",
  sourceAuthor: "",
  contactName: "",
  phone: "",
  email: "",
  representation: "",
  draftDate: "",
  registration: "",
  contactCorner: "left",
  underlineTitle: true,
  ...overrides,
});

test("title, joint credit, and adaptation credit follow the selected conventions", () => {
  const content = getScreenplayTitlePageContent(
    makeForm({
      secondWriterName: "Grace Hopper",
      writerJoin: "&",
      creditType: "screenplay by",
      basedOn: "The Analytical Engine",
      sourceAuthor: "Charles Babbage",
    }),
  );

  assert.equal(content.title, "THE LAST REEL");
  assert.equal(content.creditLine, "screenplay by");
  assert.equal(content.writers, "Ada Lovelace & Grace Hopper");
  assert.deepEqual(content.basedOnLines, [
    "based on",
    "The Analytical Engine",
    "by Charles Babbage",
  ]);
});

test("contact defaults to the writer and draft details share its corner when appropriate", () => {
  const withoutDetails = getScreenplayTitlePageContent(makeForm());
  assert.deepEqual(withoutDetails.contactLines, ["Ada Lovelace"]);
  assert.equal(withoutDetails.detailsInOppositeCorner, false);

  const withDetails = getScreenplayTitlePageContent(
    makeForm({ draftDate: "18 December 2026", registration: "WGAw 123456" }),
  );
  assert.equal(withDetails.detailsInOppositeCorner, true);
  assert.deepEqual(withDetails.detailLines, ["18 December 2026", "WGAw 123456"]);
});

test("representation replaces the ordinary contact block", () => {
  const content = getScreenplayTitlePageContent(
    makeForm({
      contactName: "Ignored Contact",
      phone: "555-0100",
      email: "writer@example.com",
      representation: "North Star Agency\n42 Agency Row",
    }),
  );

  assert.deepEqual(content.contactLines, ["North Star Agency", "42 Agency Row"]);
});

test("the PDF is one unnumbered US Letter page using 12-point Courier", () => {
  const doc = buildScreenplayTitlePage(makeForm());

  assert.equal(doc.getNumberOfPages(), 1);
  assert.equal(doc.internal.pageSize.getWidth(), 612);
  assert.equal(doc.internal.pageSize.getHeight(), 792);
  assert.equal(doc.getFont().fontName, "courier");
  assert.equal(doc.getFontSize(), 12);
});

test("the download filename is a slug followed by title-page", () => {
  assert.equal(
    screenplayTitlePageFilename("  The Last Reel: Director's Cut  "),
    "the-last-reel-director-s-cut-title-page.pdf",
  );
  assert.equal(screenplayTitlePageFilename(""), "screenplay-title-page.pdf");
});
