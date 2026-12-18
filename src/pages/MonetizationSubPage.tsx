import { Link, useParams, useLocation } from "react-router-dom";
import Seo from "@/components/Seo";
import { AcademyByline, academyJsonLd } from "@/lib/academyAuthor";
import { monetizationSub, SubPage, SubCard } from "@/data/monetizationSub";
import { getMonetizationCardPath } from "@/lib/monetizationLinks";

interface Props {
  group: "aggregators" | "distributors" | "vod";
}

const groupHub: Record<string, { title: string; path: string }> = {
  aggregators: { title: "Aggregators", path: "/academy/aggregators" },
  distributors: { title: "Distributors", path: "/academy/distributors" },
  vod: { title: "VOD Platforms", path: "/academy/vod" },
};

const WRITTEN_SEO: Record<string, { title: string; description: string }> = {
  "aggregators/fee-based": {
    title: "Fee-Based Film Aggregators: What They Cost",
    description: "Pay a flat fee per platform and keep your revenue after the store's cut. Who the fee-based aggregators are, what they charge, and who they suit.",
  },
  "aggregators/revenue-share": {
    title: "Revenue Share Film Aggregators Explained",
    description: "No upfront fee, a percentage of what your film earns. Which aggregators work this way, what they take, and what you give up for the lower barrier.",
  },
  "aggregators/hybrid": {
    title: "Hybrid Film Aggregators: Fee Plus Percentage",
    description: "A smaller upfront fee and a smaller cut of revenue. The aggregators that split the difference, and when that split works in your favour.",
  },
  "distributors/full-service": {
    title: "Full-Service Film Distributors for Indie Features",
    description: "Distributors who handle theatrical, physical and digital release together. Who they are, what they take on, and what they expect from a film.",
  },
  "distributors/arthouse": {
    title: "Arthouse and Prestige Film Distributors",
    description: "The distributors who release festival and awards cinema. Who they are, what kind of film they acquire, and how a title reaches them.",
  },
  "distributors/genre": {
    title: "Genre Film Distributors: Horror, Cult and Sci-Fi",
    description: "Distributors built around genre audiences. Who specialises in what, and why a genre film often does better here than with a generalist.",
  },
  "distributors/documentary": {
    title: "Documentary Film Distributors and What They Want",
    description: "The distributors who release nonfiction. What subjects and formats they take, and what a documentary needs before approaching one.",
  },
  "distributors/international": {
    title: "International Film Sales Agents and Distributors",
    description: "Sales agents and distributors who handle cross-border licensing and represent films at Cannes, AFM and Berlin. Who they are and what they do.",
  },
  "distributors/digital-first": {
    title: "Digital-First Film Distributors for VOD Release",
    description: "Revenue-share distributors focused on VOD rather than theatrical. Wide digital reach, lower barriers, and what the trade-off actually is.",
  },
  "vod/major-platforms": {
    title: "Major VOD Platforms and How Indie Films Get On",
    description: "Netflix, Prime Video, Apple TV, Hulu, Tubi and the rest. What each one accepts, and whether you need an aggregator or a distributor to reach it.",
  },
  "vod/arthouse": {
    title: "Arthouse Streaming Platforms for Indie Films",
    description: "MUBI, Criterion Channel, OVID, Film Movement Plus and more. Which arthouse platforms take films directly and which need a distributor.",
  },
  "vod/genre": {
    title: "Genre Streaming Platforms: Horror, Cult and Anime",
    description: "Shudder, Screambox, Arrow, Hi-YAH! and the rest. The platforms with dedicated genre audiences, and how a film gets in front of them.",
  },
  "vod/documentary": {
    title: "Documentary Streaming Platforms for Filmmakers",
    description: "CuriosityStream, MagellanTV, DAFilms and others. Where documentaries find an audience, and what each platform requires to take one on.",
  },
  "vod/lgbtq": {
    title: "LGBTQ+ Streaming Platforms for Indie Films",
    description: "Revry, OUTtv, Dekkoo, Lesflicks and more. Which queer film platforms accept submissions straight from filmmakers, and which need a distributor.",
  },
  "vod/black-cinema": {
    title: "Black Cinema Streaming Platforms for Filmmakers",
    description: "KweliTV, ALLBLK, AfroLandTV and others. Platforms built around Black independent film and African diaspora stories, and how to reach them.",
  },
  "vod/international": {
    title: "International Streaming Platforms for Indie Films",
    description: "Region-specific and diaspora platforms from Bengali SVOD to Ukrainian cinema and Southeast Asian shorts. Where a film travels and how to get there.",
  },
  "vod/shorts": {
    title: "Where to Stream Your Short Film",
    description: "Omeleto, Short of the Week, Viddsee, ShortVerse and more. The platforms that programme short films, and which of them take direct submissions.",
  },
  "vod/fast-channels": {
    title: "FAST Channels for Indie Films: How to Get On",
    description: "Free channels built into smart TVs — Samsung TV Plus, LG Channels, Xumo and more. Large reach, small revenue per viewer, and aggregator access.",
  },
};

function Card({ card, variant, statLayout, currentPageKey }: { card: SubCard; variant: SubPage["variant"]; statLayout?: "grid" | "column"; currentPageKey: string }) {
  const modelPath = card.model ? getMonetizationCardPath(card.model, currentPageKey) : undefined;

  return (
    <div className={variant === "platform" ? "msub-card platform" : "msub-card"}>
      {card.badge && <div className="msub-badge">{card.badge}</div>}
      <h2 className="msub-name">{card.name}</h2>
      <div className="msub-type">{card.type}</div>
      {card.model && (modelPath ? (
        <Link className="msub-model msub-internal-link" to={modelPath}>{card.model}</Link>
      ) : (
        <div className="msub-model">{card.model}</div>
      ))}
      {card.stats && card.stats.length > 0 && (
        <div className={statLayout === "grid" ? "msub-statrow grid" : "msub-statrow"}>
          {card.stats.map((s, i) => (
            <div className="msub-stat" key={i}>
              <div className="msub-stat-label">{s.label}</div>
              <div className="msub-stat-value">{s.value}</div>
            </div>
          ))}
        </div>
      )}
      {card.bestFor && <div className="msub-bestfor">{card.bestFor}</div>}
      <p className="msub-desc">{card.desc}</p>
      {card.tags && card.tags.length > 0 && (
        <>
          {card.tagsLabel && <div className="msub-taglabel">{card.tagsLabel}</div>}
          <div className="msub-tags">
            {card.tags.map((t, i) => {
              const tagPath = getMonetizationCardPath(t, currentPageKey);
              return tagPath ? (
                <Link className="msub-tag msub-internal-link" key={i} to={tagPath}>{t}</Link>
              ) : (
                <span className="msub-tag" key={i}>{t}</span>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default function MonetizationSubPage({ group }: Props) {
  const { slug } = useParams();
  const location = useLocation();
  const canonical = `https://filmmakergenius.com${location.pathname.replace(/\/$/, "")}`;
  const hub = groupHub[group];
  const pageKey = `${group}/${slug}`;
  const entry: SubPage | undefined = slug ? monetizationSub[pageKey] : undefined;

  if (!entry) {
    return (
      <div style={{ background: "#0a0a12", color: "#fff", minHeight: "100vh", fontFamily: "'Inter Tight', system-ui, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 24px" }}>
        <Seo title={`Coming Soon — ${hub.title} | Filmmaker Genius`} description={`This ${hub.title} profile list is coming soon on Filmmaker Genius Academy.`} canonical={`https://filmmakergenius.com${hub.path}`} />
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 44, marginBottom: 16 }}>Coming soon</h1>
        <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 28 }}>This profile list isn't published yet.</p>
        <Link to={hub.path} style={{ color: "#00d4aa", fontWeight: 600, textDecoration: "none" }}>← Back to {hub.title}</Link>
      </div>
    );
  }

  const ac = entry.accent;
  const ar = entry.accentRgb;
  const generatedDescription = `${entry.groupTitle} for indie film: ${entry.title.toLowerCase()}. ${entry.intro}`.slice(0, 300);
  const seoTitle = WRITTEN_SEO[pageKey]?.title ?? `${entry.title} — ${entry.groupTitle} | Filmmaker Genius Academy`;
  const seoDescription = WRITTEN_SEO[pageKey]?.description ?? generatedDescription;

  return (
    <div className="msub-root" style={{ ["--ac" as any]: ac, ["--ar" as any]: ar, background: "#0a0a12", color: "#fff", minHeight: "100vh", fontFamily: "'Inter Tight', system-ui, sans-serif" }}>
      <Seo
        title={seoTitle}
        description={seoDescription}
        canonical={canonical}
        jsonLd={academyJsonLd({
          type: "Article",
          headline: entry.title,
          description: seoDescription,
          url: canonical,
          isPartOf: {
            type: "Article",
            name: entry.groupTitle,
            url: `https://filmmakergenius.com${entry.groupPath}`,
          },
        })}
      />

      <style>{`
        .msub-root h1, .msub-root h2 { font-family: 'Fraunces', serif; letter-spacing: -0.02em; font-weight: 700; margin: 0; }
        .msub-crumb a { color: rgba(255,255,255,0.3); transition: color .2s; text-decoration: none; }
        .msub-crumb a:hover { color: var(--ac); }
        .msub-grid { display: grid; gap: 20px; margin-bottom: 96px; }
        .msub-card { background: #0d0d1a; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 28px; position: relative; overflow: hidden; transition: border-color .25s, transform .25s; display: flex; flex-direction: column; height: 100%; }
        .msub-card:hover { border-color: rgba(var(--ar),0.4); transform: translateY(-2px); }
        .msub-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, var(--ac), transparent); }
        .msub-card.platform .msub-name { font-size: 20px; }
        .msub-card.platform .msub-desc { font-size: 12px; color: rgba(255,255,255,0.45); }
        .msub-badge { display: inline-flex; align-items: center; gap: 5px; align-self: flex-start; background: rgba(251,191,36,0.1); border: 1px solid rgba(251,191,36,0.25); color: rgba(251,191,36,0.85); font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; padding: 3px 10px; border-radius: 9999px; margin-bottom: 12px; }
        .msub-name { font-size: 24px; margin-bottom: 5px; }
        .msub-type { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: rgba(var(--ar),0.6); margin-bottom: 16px; }
        .msub-model { display: inline-flex; align-self: flex-start; align-items: center; background: rgba(var(--ar),0.08); border: 1px solid rgba(var(--ar),0.2); color: rgba(var(--ar),0.8); font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; padding: 3px 10px; border-radius: 9999px; margin-bottom: 14px; }
        .msub-statrow { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
        .msub-statrow.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .msub-stat { background: rgba(var(--ar),0.06); border: 1px solid rgba(var(--ar),0.15); border-radius: 10px; padding: 10px 14px; }
        .msub-stat-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: rgba(var(--ar),0.5); margin-bottom: 3px; }
        .msub-stat-value { font-size: 13px; font-weight: 700; color: #fff; }
        .msub-bestfor { display: inline-flex; align-self: flex-start; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.45); font-size: 11px; font-weight: 600; padding: 4px 12px; border-radius: 9999px; margin-bottom: 16px; }
        .msub-desc { font-size: 13px; color: rgba(255,255,255,0.5); line-height: 1.65; margin-bottom: 16px; flex: 1; }
        .msub-taglabel { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: rgba(255,255,255,0.3); margin-bottom: 8px; }
        .msub-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 4px; }
        .msub-tag { font-size: 11px; color: rgba(255,255,255,0.45); background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); padding: 3px 10px; border-radius: 9999px; }
        .msub-internal-link { color: var(--ac); background: rgba(var(--ar),0.12); border-color: rgba(var(--ar),0.45); text-decoration: none; transition: color .2s, background .2s, border-color .2s; }
        .msub-internal-link:hover { color: #fff; background: rgba(var(--ar),0.2); border-color: var(--ac); }
        .msub-grid[data-cols="2"] { grid-template-columns: repeat(2,1fr); }
        .msub-grid[data-cols="3"] { grid-template-columns: repeat(3,1fr); }
        .msub-grid[data-cols="4"] { grid-template-columns: repeat(4,1fr); }
        @media (max-width: 1000px) { .msub-grid[data-cols="4"] { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 860px) { .msub-grid[data-cols="3"] { grid-template-columns: 1fr; } }
        @media (max-width: 720px) { .msub-grid[data-cols="2"] { grid-template-columns: 1fr; } }
        @media (max-width: 560px) { .msub-grid { grid-template-columns: 1fr !important; } .msub-h1 { font-size: 36px !important; } }
      `}</style>

      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 24px" }}>
        <div className="msub-crumb" style={{ padding: "20px 0 0", display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
          <Link to="/academy">Academy</Link>
          <span style={{ color: "rgba(255,255,255,0.55)" }}>›</span>
          <Link to={entry.groupPath}>{entry.groupTitle}</Link>
          <span style={{ color: "rgba(255,255,255,0.55)" }}>›</span>
          <span style={{ color: "rgba(255,255,255,0.55)" }}>{entry.breadcrumbLabel}</span>
        </div>

        <div style={{ padding: "48px 0", borderBottom: "1px solid #1e1e35", marginBottom: entry.warning ? 32 : 48 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: `rgba(${ar},0.1)`, border: `1px solid rgba(${ar},0.25)`, color: ac, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 9999, marginBottom: 20 }}>{entry.catPill}</div>
          <h1 className="msub-h1" style={{ fontFamily: "'Fraunces', serif", fontSize: 48, lineHeight: 1.05, marginBottom: 16 }}>{entry.title}</h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, maxWidth: 660, marginBottom: 10 }}>{entry.intro}</p>
          <AcademyByline style={{ margin: "0 0 20px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            {entry.stats.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                  {s.hi && <span style={{ color: ac, fontWeight: 600 }}>{s.hi} </span>}
                  {s.text}
                </span>
                {i < entry.stats.length - 1 && <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />}
              </div>
            ))}
          </div>
        </div>

        {entry.warning && (
          <div style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.25)", borderRadius: 12, padding: "16px 20px", marginBottom: 40, display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>⚠️</div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: entry.warning }} />
          </div>
        )}

        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)", marginBottom: 24 }}>{entry.itemsLabel}</div>

        <div className="msub-grid" data-cols={entry.gridCols}>
          {entry.cards.map((card, i) => (
            <Card key={i} card={card} variant={entry.variant} statLayout={entry.statLayout} currentPageKey={pageKey} />
          ))}
        </div>
      </div>
    </div>
  );
}
