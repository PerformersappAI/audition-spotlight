import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";

const ARTICLE = `### What a call sheet is

A call sheet is the single sheet of paper that tells everyone on a film production where to be, when to be there, and what is being shot that day.

It goes out the night before. One page, sometimes two. Every department reads the same one, which is the whole point: when a production has a hundred people arriving in six different vehicles at a location none of them have seen, the call sheet is the only thing keeping that from becoming a morning of phone calls.

It is not a schedule. The schedule covers the whole shoot. The call sheet covers tomorrow.

### Who makes it and who gets it

The second assistant director prepares it. The first AD checks it. The production manager or line producer approves it before it goes out.

It goes to every person working the next day: cast, crew, drivers, and anyone visiting the set. It also goes to the producers, the studio or financiers if they want it, and the insurer in some arrangements.

Everybody gets the same version. If someone needs different information, that goes on their individual call, not on a second call sheet.

### When it goes out

The night before, and late enough to be accurate.

A call sheet issued at four in the afternoon for the following day is usually wrong by seven, because the current day's shooting is still running and what does not get finished rolls forward. Most productions send it after wrap, or after the first AD knows how the day actually ended.

If it has to change after it has gone out, reissue the whole sheet with a clear revision mark and the time of the revision. Do not send a correction by text message and assume people connected it to the right document.

### What goes on a call sheet

**The header.** Production title, production company, the date, and the day number — "Day 12 of 24". The day number matters more than people expect, because it tells everyone how much shoot is left.

**The key contacts.** Director, producer, first AD, production manager, with mobile numbers. These are the numbers people ring when something has gone wrong at six in the morning.

**General crew call.** The time crew are expected on location.

**Shooting call.** The time the camera is expected to roll. This is a different time from the crew call, and confusing the two is the most common call sheet error there is. Crew call might be 06:30 and shooting call 08:00. A crew member who reads the shooting call as their call time arrives ninety minutes late.

**Location.** Full address, with what3words or coordinates if the place is hard to find, plus the name of the location as it appears in the schedule. Include parking: where the unit base is, where crew park, where trucks go, and whether there is a permit on the windscreen.

**Nearest hospital.** Address, phone number, and the route. This is not a formality. It belongs on every call sheet and it belongs near the top.

**Weather, sunrise and sunset.** Exterior days live or die on this. Sunrise and sunset set the available light; the forecast decides whether cover sets are needed.

**The schedule for the day.** Scene numbers, a one-line description, page count, whether it is day or night and interior or exterior, which cast members are in it, and the location. Ordered as it will be shot, not as it appears in the script.

**The cast table.** Each cast member with their character number, pickup time, makeup time, wardrobe time and set time. Four different times, and every one of them is someone's responsibility.

**Background.** How many extras, what they are playing, their call time and where they report.

**Special requirements.** Stunts, animals, weapons, children and their chaperones, minors' permitted hours, vehicles, special effects, drones, steadicam, crane, additional camera.

**Department notes.** Short lines from camera, grip, sound, art, costume and makeup about anything that affects the day.

**Advance schedule.** What is shooting the following day, and often the day after. Departments need the warning.

**Safety notes.** Specific hazards for this location and this day's work. Not a generic paragraph — if there is a drop, water, fire, traffic or a working lift, name it.

### The three times people confuse

**Crew call** — when crew arrive.

**Shooting call** — when the camera is meant to roll.

**Cast call** — the individual times on the cast table, which are usually earlier than crew call because makeup and wardrobe take as long as they take.

Label each one in full on the sheet. "Call: 06:30" on its own is the line that produces a late actor and a stalled morning.

### What makes a call sheet wrong

Four things, in order of how often they happen.

**The location is right but the parking is not.** Crew find the building and then spend forty minutes finding somewhere legal to leave a van.

**Times carried over from a previous day.** The template is reused and one cast time never got updated. Always check the cast table against the actual schedule rather than against yesterday's sheet.

**A scene that moved.** Something was dropped from the current day and rolled forward, and the call sheet was written before that was decided.

**No hospital, or the wrong one.** It gets copied from the last production and nobody checks whether it is the nearest hospital to this location, or whether it has an emergency department at all.

### How to use it on the day

Print more than you think. Put them at the unit base, at crew parking, at the entrance to set, and with the second AD. Somebody will always need one.

Send it as a PDF, not a spreadsheet. A spreadsheet opens differently on every device and cell contents get cut off.

And read it before you send it, as a person arriving at six in the morning who has never been to this location. If you cannot tell where to park from reading it, neither can they.`;

export default function CallSheetTemplate() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Call Sheet Template — What Goes On One and How to Use It"
        description="What a call sheet is, who gets it, when it goes out, and every section that belongs on one. Written for working film crews."
        canonical="https://filmmakergenius.com/call-sheet-template"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Call Sheet Template",
          description:
            "What a call sheet is, who gets it, when it goes out, and every section that belongs on one. Written for working film crews.",
          url: "https://filmmakergenius.com/call-sheet-template",
          mainEntityOfPage: "https://filmmakergenius.com/call-sheet-template",
          publisher: { "@type": "Organization", name: "Filmmaker Genius", url: "https://filmmakergenius.com" },
        }}
      />
      <div className="container mx-auto px-6 py-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2">Call Sheet Template</h1>
          <p className="text-muted-foreground">
            What goes on a call sheet, who gets it, and what happens when it is wrong.
          </p>
        </div>

        <section className="max-w-3xl mx-auto mb-10">
          <div className="space-y-3">
            <ReactMarkdown
              components={{
                h3: ({ node: _node, ...props }) => (
                  <h2
                    className="text-lg font-semibold text-foreground mt-8 mb-2 first:mt-0"
                    {...props}
                  />
                ),
                p: ({ node: _node, ...props }) => (
                  <p className="text-sm text-muted-foreground leading-relaxed" {...props} />
                ),
              }}
            >
              {ARTICLE}
            </ReactMarkdown>
          </div>
        </section>

        <section className="max-w-3xl mx-auto mb-10 rounded-lg border border-border bg-card p-6 text-center">
          <p className="text-lg font-semibold text-foreground mb-4">
            Build a call sheet in about a minute
          </p>
          <Button asChild size="lg">
            <Link to="/call-sheet">Open the Call Sheet Builder</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
