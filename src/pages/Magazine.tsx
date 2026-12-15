import { useMemo, useState } from "react";
import { Link } from "../router";
import { Icon } from "../components/Icon";
import { ClosingCTA, EmptyState, PageHero, Reveal, SectionHead, Verify } from "../components/ui";
import { MAGAZINE_TOPICS } from "../content/site";
import { EMAILS } from "../config";

type Issue = {
  id: string;
  title: string;
  volume: string;
  subtitle?: string;
  date: string;
  summary: string;
  leadersHeading: string;
  leaders: string[];
  topics: string[];
  pdfUrl: string;
  downloadName: string;
};

/** Place your PDF files in public/magazines/ with these filenames (or update pdfUrl to match). */
const ISSUES: Issue[] = [
  {
    id: "vol-1",
    title: "The WIM Magazine",
    volume: "Volume I",
    date: "August 2025",
    summary:
      "Interviews, expert perspectives and leader insights across arbitration, courts, advisory and legal practice.",
    leadersHeading: "Read from the leaders:",
    leaders: [
      "Linda Fitz-Alan - Registrar and Chief Executive, Abu Dhabi Global Market Courts.",
      "Tariq Khan - Head of International Arbitration, M&CO Legal.",
      "Sophia Sarah Addas - Director at Deloitte Middle East and Founder of Umrah4laborworkers Tourism Co LLC.",
      "Robert Whitehead - Partner and Head of Arbitration Department, Al Shamsi Legal Law Firm.",
      "Francesca Baldi - President and Senior Partner, Baldi&Partners.",
    ],
    topics: MAGAZINE_TOPICS,
    pdfUrl: "/magazines/WIM-Magazine-Volume-1.pdf",
    downloadName: "WIM-Magazine-Volume-1.pdf",
  },
  {
    id: "vol-2",
    title: "The WIM Magazine",
    volume: "Volume II",
    subtitle: "Celebrating Mentorship: A Tribute to Those Who Inspire",
    date: "2026",
    summary:
      "Celebrating Mentorship: A Tribute to Those Who Inspire — featuring leaders on AI, ethics, community, wellbeing, student voices and inter-university debate.",
    leadersHeading: "Read from the leaders:",
    leaders: [
      "Donna Haddad - Former VP and Associate General Counsel, IBM. On AI, ethics and why lawyers who use AI will replace those who do not.",
      "Robert Hanna - Host of the Legally Speaking Podcast. On community, legacy and the difference between an audience and a family.",
      "Yasmin McKeon - Head of Interim Recruitment, Collins Search. On the Middle East legal market and the power of understanding someone beyond their CV.",
      "Dr. Shamma Lootah - Director and Partner, The Holistic Culture. On leading from depth, not burnout.",
      "Student Feature - Mahek Syed on digital transformation of law in the UAE. Zahran Law Firm on five millennia of Egyptian legal history.",
      "University of Tomorrow - WIM-judged inter-university debate spotlight.",
    ],
    topics: MAGAZINE_TOPICS,
    pdfUrl: "/magazines/WIM-Magazine-Volume-2.pdf",
    downloadName: "WIM-Magazine-Volume-2.pdf",
  },
];

export default function Magazine() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("All");
  const [activeReaderId, setActiveReaderId] = useState<string | null>(null);

  const shown = useMemo(
    () =>
      ISSUES.filter((i) => {
        const searchable = `${i.title} ${i.volume} ${i.subtitle ?? ""} ${i.summary} ${i.leaders.join(" ")} ${i.date}`.toLowerCase();
        return (topic === "All" || i.topics.includes(topic)) && searchable.includes(q.trim().toLowerCase());
      }),
    [q, topic]
  );

  const readerIssue = useMemo(
    () => (activeReaderId ? ISSUES.find((i) => i.id === activeReaderId) ?? null : null),
    [activeReaderId]
  );

  return (
    <>
      <PageHero
        crumb="WIM Magazine"
        eyebrow="WIM Magazine & thought leadership"
        wide
        title="The stories our professions need to hear, told by the people shaping them."
        lead="WIM Magazine brings together interviews, expert perspectives, student voices and ideas across Law, Governance, Risk & Compliance, Legal Tech, leadership, wellbeing and the changing world of work. It is a platform for learning, sharing experience and making room for voices at every stage of the journey."
      />
      <section className="visual-break" aria-label="Magazine at Women In Mentoring">
        <div className="wrap">
          <figure className="visual-feature">
            <img
              src="/images/speaker-vision.jpg"
              alt="Illustration celebrating magazine and the WIM community"
              loading="lazy"
              decoding="async"
            />
            <figcaption>WIM · Building connections, creating opportunities</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="explore">
        <div className="wrap">
          <SectionHead
            eyebrow="Explore the magazine"
            title={<span id="explore">Read perspectives. Discover people. Challenge assumptions.</span>}
            lead="Explore published issues, read online directly in your browser, or download PDF editions from experienced practitioners, emerging professionals and contributors across the WIM community."
          />

          <div className="toolbar" role="search">
            <div className="search">
              <Icon name="search" size={18} />
              <label className="sr-only" htmlFor="mag-q">Search the magazine</label>
              <input
                id="mag-q"
                className="field"
                type="search"
                placeholder="Search issues, leaders, topics…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>

          <div className="row" role="group" aria-label="Filter by topic" style={{ marginBottom: "1.6rem" }}>
            {["All", ...MAGAZINE_TOPICS].map((t) => (
              <button key={t} className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>

          <p className="sr-only" role="status" aria-live="polite">{shown.length} issues shown</p>

          {/* Online Embedded PDF Reader */}
          {readerIssue && (
            <div className="card stack" id="online-reader" style={{ marginBottom: "2rem" }}>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span className="badge">{readerIssue.volume} — Online Reader</span>
                  <h3 style={{ marginTop: "0.4rem" }}>
                    {readerIssue.title} {readerIssue.volume === "Volume I" ? "Vol I" : "Vol II"}
                  </h3>
                  {readerIssue.subtitle && (
                    <p className="muted" style={{ marginTop: "0.2rem" }}>{readerIssue.subtitle}</p>
                  )}
                </div>
                <div className="row">
                  <a
                    href={readerIssue.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Open in New Tab
                  </a>
                  <a
                    href={readerIssue.pdfUrl}
                    download={readerIssue.downloadName}
                    className="btn btn-primary btn-sm"
                  >
                    Download PDF
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setActiveReaderId(null)}
                  >
                    Close Reader
                  </button>
                </div>
              </div>

              <div
                style={{
                  width: "100%",
                  height: "78vh",
                  minHeight: "500px",
                  border: "1px solid var(--line)",
                  borderRadius: "0.85rem",
                  overflow: "hidden",
                  background: "var(--blush)",
                }}
              >
                <iframe
                  title={`${readerIssue.title} ${readerIssue.volume} PDF Viewer`}
                  src={`${readerIssue.pdfUrl}#view=FitH`}
                  style={{ width: "100%", height: "100%", border: 0 }}
                />
              </div>

              <p className="muted" style={{ fontSize: "0.85rem" }}>
                Having trouble viewing inline on mobile?{" "}
                <a
                  href={readerIssue.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--maroon)", fontWeight: 600 }}
                >
                  Open PDF in a new tab
                </a>{" "}
                or{" "}
                <a
                  href={readerIssue.pdfUrl}
                  download={readerIssue.downloadName}
                  style={{ color: "var(--maroon)", fontWeight: 600 }}
                >
                  download the PDF
                </a>
                .
              </p>
            </div>
          )}

          {shown.length === 0 ? (
            <EmptyState
              title="No results found."
              text="Try changing your search or filters."
              action={
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setQ("");
                    setTopic("All");
                  }}
                >
                  Clear filters
                </button>
              }
            />
          ) : (
            <div className="grid grid-2">
              {shown.map((i) => {
                const isReading = activeReaderId === i.id;
                const shortVol = i.volume === "Volume I" ? "Vol I" : "Vol II";
                return (
                  <Reveal key={i.id}>
                    <article className="card card-hover media-card" style={{ height: "100%" }}>
                      <div
                        className="media-top"
                        aria-hidden="true"
                        style={{
                          aspectRatio: "16 / 9",
                          background: "linear-gradient(160deg, var(--maroon), var(--burgundy))",
                        }}
                      >
                        <div className="cover-title" style={{ fontSize: "2.1rem" }}>
                          {i.title}
                          <br />
                          <span
                            style={{
                              fontFamily: "var(--sans)",
                              fontSize: "0.95rem",
                              letterSpacing: ".16em",
                              textTransform: "uppercase",
                            }}
                          >
                            {i.volume}
                          </span>
                        </div>
                      </div>

                      <div className="media-body">
                        <div className="row" style={{ justifyContent: "space-between" }}>
                          <span className="badge">{i.volume}</span>
                          <span className="meta">Published {i.date}</span>
                        </div>

                        <h3>{i.title} {shortVol}</h3>
                        {i.subtitle && (
                          <p style={{ fontWeight: 600, color: "var(--maroon)" }}>{i.subtitle}</p>
                        )}
                        <p className="muted">{i.summary}</p>

                        <div style={{ marginTop: "0.5rem" }}>
                          <p style={{ fontWeight: 700, fontSize: "0.92rem", marginBottom: "0.55rem", color: "var(--maroon)" }}>
                            {i.leadersHeading}
                          </p>
                          <ul className="check-list" style={{ fontSize: "0.92rem" }}>
                            {i.leaders.map((leader, idx) => (
                              <li key={idx}>{leader}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="row" style={{ marginTop: "auto", paddingTop: "1rem" }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              setActiveReaderId(isReading ? null : i.id);
                              if (!isReading) {
                                setTimeout(() => {
                                  document.getElementById("online-reader")?.scrollIntoView({ behavior: "smooth" });
                                }, 50);
                              }
                            }}
                          >
                            {isReading ? "Close Reader" : `Read the WIM MAGAZINE ${shortVol}`}
                          </button>

                          <a
                            href={i.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-sm"
                          >
                            Open in New Tab
                          </a>

                          <a
                            href={i.pdfUrl}
                            download={i.downloadName}
                            className="btn btn-outline btn-sm"
                          >
                            Download PDF
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

<section className="section bg-blush" aria-labelledby="mag-team">
        <div className="wrap">
          <SectionHead
            eyebrow="Editorial team"
            title={<span id="mag-team">The WIM Magazine Team</span>}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 260px))",
              gap: "1.25rem",
              justifyContent: "center",
            }}
          >
            <Reveal>
              <div
                className="card card-hover"
                style={{
                  height: "100%",
                  padding: "1.35rem 1.15rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "12rem",
                    borderRadius: "0.85rem",
                    overflow: "hidden",
                    marginBottom: "0.9rem",
                    background: "var(--blush)",
                  }}
                >
                  <img
                    src="/images/mehek.webp"
                    alt="Mahek Syed"
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "50% 20%",
                      display: "block",
                    }}
                  />
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "0.35rem" }}>Mahek Syed</h3>
                <p className="muted" style={{ fontSize: "0.9rem", lineHeight: 1.45 }}>
                  Law Student at Middlesex University, Dubai.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div
                className="card card-hover"
                style={{
                  height: "100%",
                  padding: "1.35rem 1.15rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "12rem",
                    height: "12rem",
                    borderRadius: "0.85rem",
                    overflow: "hidden",
                    marginBottom: "0.9rem",
                    background: "var(--blush)",
                  }}
                >
                  <img
                    src="/images/mariam.webp"
                    alt="Mariam Elassy"
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "50% 20%",
                      display: "block",
                    }}
                  />
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "0.35rem" }}>Mariam Elassy</h3>
                <p className="muted" style={{ fontSize: "0.9rem", lineHeight: 1.45 }}>
                  Interior Architecture &amp; Design student at Heriot Watt University
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      <section className="section bg-white" id="submit" aria-labelledby="contribute">
        <div className="wrap split top">
          <Reveal>
            <p className="eyebrow">Contribute to WIM Magazine</p>
            <h2 id="contribute">Have a perspective worth sharing?</h2>
            <p className="lead mt-1">
              We welcome thoughtful contributions from students, professionals and specialists who want to share insight, experience and ideas with the WIM community. Topics may include law, GRC, legal technology, leadership, career development, wellbeing and adjacent fields.
            </p>
          </Reveal>
          <Reveal>
            <div className="card">
              <p>
                Potential formats include articles, interviews, opinion pieces, case studies and student features. Submissions should be original, relevant and appropriately sourced.
              </p>
              <p className="mt-1">
                Submission does not guarantee publication; the editorial team may edit accepted material for clarity, length and house style.
              </p>
              <p className="mt-2 row">
                <Link to="/contact?type=Magazine%20submission" className="btn btn-primary">
                  Submit Your Story
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-blush" aria-labelledby="advert">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Partnership and advertising</p>
            <h2 id="advert">Put your organisation alongside ideas that move the profession forward.</h2>
          </div>
          <div>
            <p className="lead">
              Request the current media kit for audience information, formats, rates, deadlines and editorial and advertising policies.
            </p>
            <p className="mt-2">
              <Link to="/contact?type=Media%20kit%20request" className="btn btn-primary">
                Request the Media Kit
              </Link>
            </p>
          </div>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}