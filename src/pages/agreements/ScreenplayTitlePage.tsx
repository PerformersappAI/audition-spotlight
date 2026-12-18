import { useRef, useState, type FormEvent } from "react";
import ToolTopBar from "@/components/ToolTopBar";
import LibraryDocContent from "@/components/LibraryDocContent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, Printer, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import {
  buildScreenplayTitlePage,
  getScreenplayTitlePageContent,
  screenplayTitlePageFilename,
  type ScreenplayTitlePageForm,
} from "@/lib/screenplayTitlePage";

const INITIAL_FORM: ScreenplayTitlePageForm = {
  title: "",
  writerName: "",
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
};

const ScreenplayTitlePage = () => {
  const [form, setForm] = useState<ScreenplayTitlePageForm>(INITIAL_FORM);
  const formRef = useRef<HTMLFormElement>(null);
  const content = getScreenplayTitlePageContent(form);

  const set = <K extends keyof ScreenplayTitlePageForm>(
    key: K,
    value: ScreenplayTitlePageForm[K],
  ) => setForm((previous) => ({ ...previous, [key]: value }));

  const handleDownload = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    buildScreenplayTitlePage(form).save(screenplayTitlePageFilename(form.title));
  };

  const handlePrint = () => {
    if (!formRef.current?.reportValidity()) return;
    const doc = buildScreenplayTitlePage(form);
    const url = URL.createObjectURL(doc.output("blob"));
    const printWindow = window.open(url);
    if (printWindow) printWindow.onload = () => printWindow.print();
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    toast.success("Form reset");
  };

  const previewContactLines = content.detailsInOppositeCorner
    ? content.contactLines
    : [...content.contactLines, ...content.detailLines];

  return (
    <div className="min-h-screen bg-background">
      <ToolTopBar />
      <div className="container mx-auto px-6 py-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2">Screenplay Title Page</h1>
          <p className="text-muted-foreground">
            Generate a correctly formatted title page for a feature screenplay or short.
          </p>
        </div>

        <LibraryDocContent />

        <section className="max-w-3xl mx-auto mb-10">
          <div className="grid md:grid-cols-2 md:divide-x divide-border gap-8 md:gap-0">
            <div className="md:pr-10 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
                Who It's For
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc list-inside">
                <li>Screenwriters submitting a feature or short screenplay.</li>
                <li>Writers entering competitions or approaching producers and agents.</li>
                <li>Writing teams who need the correct joint credit.</li>
              </ul>
            </div>
            <div className="md:pl-10 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
                What It's For
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc list-inside">
                <li>Creates a plain US Letter title page in 12-point Courier.</li>
                <li>Handles joint, adaptation, representation, and draft credits.</li>
                <li>Downloads one PDF with no page number or decoration.</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <form ref={formRef} onSubmit={handleDownload} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Screenplay</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="screenplay-title">Title</Label>
                  <Input
                    id="screenplay-title"
                    required
                    value={form.title}
                    onChange={(event) => set("title", event.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="writer-name">Writer name</Label>
                  <Input
                    id="writer-name"
                    required
                    value={form.writerName}
                    onChange={(event) => set("writerName", event.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="second-writer-name">Second writer name</Label>
                  <Input
                    id="second-writer-name"
                    value={form.secondWriterName}
                    onChange={(event) => set("secondWriterName", event.target.value)}
                  />
                </div>
                {form.secondWriterName.trim() && (
                  <div>
                    <Label htmlFor="writer-join">Two-writer credit</Label>
                    <Select
                      value={form.writerJoin}
                      onValueChange={(value: ScreenplayTitlePageForm["writerJoin"]) =>
                        set("writerJoin", value)
                      }
                    >
                      <SelectTrigger id="writer-join">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="and">and (wrote separately)</SelectItem>
                        <SelectItem value="&">&amp; (writing team)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div>
                  <Label htmlFor="credit-type">Credit type</Label>
                  <Select
                    value={form.creditType}
                    onValueChange={(value: ScreenplayTitlePageForm["creditType"]) =>
                      set("creditType", value)
                    }
                  >
                    <SelectTrigger id="credit-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="written by">written by</SelectItem>
                      <SelectItem value="screenplay by">screenplay by</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="based-on">Based on</Label>
                  <Input
                    id="based-on"
                    placeholder="The source work"
                    value={form.basedOn}
                    onChange={(event) => set("basedOn", event.target.value)}
                  />
                </div>
                {form.basedOn.trim() && (
                  <div>
                    <Label htmlFor="source-author">Source author</Label>
                    <Input
                      id="source-author"
                      value={form.sourceAuthor}
                      onChange={(event) => set("sourceAuthor", event.target.value)}
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact &amp; Draft</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="contact-name">Contact name</Label>
                  <Input
                    id="contact-name"
                    placeholder={form.writerName || "Defaults to writer name"}
                    value={form.contactName}
                    onChange={(event) => set("contactName", event.target.value)}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-phone">Phone</Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(event) => set("phone", event.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(event) => set("email", event.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="representation">Representation</Label>
                  <Textarea
                    id="representation"
                    rows={3}
                    placeholder="Agent or manager details, one per line"
                    value={form.representation}
                    onChange={(event) => set("representation", event.target.value)}
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Replaces the name, phone, and email when filled.
                  </p>
                </div>
                <div>
                  <Label htmlFor="draft-date">Draft date</Label>
                  <Input
                    id="draft-date"
                    value={form.draftDate}
                    onChange={(event) => set("draftDate", event.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="registration">WGA registration or copyright notice</Label>
                  <Input
                    id="registration"
                    value={form.registration}
                    onChange={(event) => set("registration", event.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Layout</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="contact-corner">Contact corner</Label>
                  <Select
                    value={form.contactCorner}
                    onValueChange={(value: ScreenplayTitlePageForm["contactCorner"]) =>
                      set("contactCorner", value)
                    }
                  >
                    <SelectTrigger id="contact-corner">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">bottom left</SelectItem>
                      <SelectItem value="right">bottom right</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="underline-title"
                    checked={form.underlineTitle}
                    onCheckedChange={(checked) => set("underlineTitle", checked === true)}
                  />
                  <Label htmlFor="underline-title">Underline the title</Label>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-3">
              <Button type="submit">
                <Download className="mr-2 h-4 w-4" /> Download PDF
              </Button>
              <Button type="button" variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" /> Print
              </Button>
              <Button type="button" variant="ghost" onClick={handleReset}>
                <RotateCcw className="mr-2 h-4 w-4" /> Reset
              </Button>
            </div>
          </form>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <Card>
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="relative mx-auto aspect-[8.5/11] w-full max-w-[520px] overflow-hidden bg-white p-8 font-mono text-[11px] leading-relaxed text-black"
                  aria-label="Screenplay title page preview"
                >
                  <div className="absolute inset-x-8 top-[30%] text-center">
                    <p className={form.underlineTitle ? "underline" : ""}>
                      {content.title || "SCREENPLAY TITLE"}
                    </p>
                    <p className="mt-8">{content.creditLine}</p>
                    <p className="mt-8">{content.writers || "Writer name"}</p>
                    {content.basedOnLines.length > 0 && (
                      <div className="mt-8">
                        {content.basedOnLines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div
                    className={`absolute bottom-8 max-w-[42%] whitespace-pre-line ${
                      form.contactCorner === "left" ? "left-8 text-left" : "right-8 text-right"
                    }`}
                  >
                    {previewContactLines.join("\n")}
                  </div>
                  {content.detailsInOppositeCorner && (
                    <div
                      className={`absolute bottom-8 max-w-[42%] whitespace-pre-line ${
                        form.contactCorner === "left"
                          ? "right-8 text-right"
                          : "left-8 text-left"
                      }`}
                    >
                      {content.detailLines.join("\n")}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-10">
          Filmmaker Genius — Document Library.
        </p>
      </div>
    </div>
  );
};

export default ScreenplayTitlePage;
