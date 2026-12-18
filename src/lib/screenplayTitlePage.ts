import { jsPDF } from "jspdf";

export type WriterJoin = "and" | "&";
export type CreditType = "written by" | "screenplay by";
export type ContactCorner = "left" | "right";

export interface ScreenplayTitlePageForm {
  title: string;
  writerName: string;
  secondWriterName: string;
  writerJoin: WriterJoin;
  creditType: CreditType;
  basedOn: string;
  sourceAuthor: string;
  contactName: string;
  phone: string;
  email: string;
  representation: string;
  draftDate: string;
  registration: string;
  contactCorner: ContactCorner;
  underlineTitle: boolean;
}

export interface ScreenplayTitlePageContent {
  title: string;
  creditLine: CreditType;
  writers: string;
  basedOnLines: string[];
  contactLines: string[];
  detailLines: string[];
  detailsInOppositeCorner: boolean;
}

const clean = (value: string) => value.trim();

export function getScreenplayTitlePageContent(
  form: ScreenplayTitlePageForm,
): ScreenplayTitlePageContent {
  const writerName = clean(form.writerName);
  const secondWriterName = clean(form.secondWriterName);
  const writers = [writerName, secondWriterName].filter(Boolean).join(` ${form.writerJoin} `);
  const basedOn = clean(form.basedOn);
  const sourceAuthor = clean(form.sourceAuthor);
  const representationLines = clean(form.representation)
    .split(/\r?\n/)
    .map(clean)
    .filter(Boolean);
  const contactLines = representationLines.length
    ? representationLines
    : [clean(form.contactName) || writerName, clean(form.phone), clean(form.email)].filter(Boolean);
  const detailLines = [clean(form.draftDate), clean(form.registration)].filter(Boolean);

  return {
    title: clean(form.title).toUpperCase(),
    creditLine: form.creditType,
    writers,
    basedOnLines: basedOn
      ? ["based on", basedOn, ...(sourceAuthor ? [`by ${sourceAuthor}`] : [])]
      : [],
    contactLines,
    detailLines,
    detailsInOppositeCorner: contactLines.length > 0 && detailLines.length > 0,
  };
}

export function screenplayTitlePageFilename(title: string) {
  const slug = clean(title)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${slug || "screenplay"}-title-page.pdf`;
}

export function buildScreenplayTitlePage(form: ScreenplayTitlePageForm) {
  const content = getScreenplayTitlePageContent(form);
  if (!content.title || !content.writers) {
    throw new Error("Title and writer name are required.");
  }

  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "letter" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const lineHeight = 12;
  const centreX = pageWidth / 2;
  const bottomBaseline = pageHeight - 72;

  doc.setFont("courier", "normal");
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);

  const writeCentred = (text: string, y: number) => {
    const lines = doc.splitTextToSize(text, 432) as string[];
    lines.forEach((line) => {
      doc.text(line, centreX, y, { align: "center" });
      y += lineHeight;
    });
    return y;
  };

  let y = pageHeight / 3;
  const titleLines = doc.splitTextToSize(content.title, 432) as string[];
  titleLines.forEach((line) => {
    doc.text(line, centreX, y, { align: "center" });
    if (form.underlineTitle) {
      const titleWidth = doc.getTextWidth(line);
      doc.line(centreX - titleWidth / 2, y + 2, centreX + titleWidth / 2, y + 2);
    }
    y += lineHeight;
  });

  y += lineHeight * 2;
  y = writeCentred(content.creditLine, y);
  y += lineHeight * 2;
  y = writeCentred(content.writers, y);

  if (content.basedOnLines.length) {
    y += lineHeight * 2;
    content.basedOnLines.forEach((line) => {
      y = writeCentred(line, y);
    });
  }

  const writeBottomBlock = (lines: string[], corner: ContactCorner) => {
    const wrappedLines = lines.flatMap(
      (line) => doc.splitTextToSize(line, 216) as string[],
    );
    if (!wrappedLines.length) return;

    let blockY = bottomBaseline - (wrappedLines.length - 1) * lineHeight;
    const x = corner === "left" ? 72 : pageWidth - 72;
    wrappedLines.forEach((line) => {
      doc.text(line, x, blockY, { align: corner });
      blockY += lineHeight;
    });
  };

  if (content.detailsInOppositeCorner) {
    writeBottomBlock(content.contactLines, form.contactCorner);
    writeBottomBlock(
      content.detailLines,
      form.contactCorner === "left" ? "right" : "left",
    );
  } else {
    writeBottomBlock([...content.contactLines, ...content.detailLines], form.contactCorner);
  }

  return doc;
}
