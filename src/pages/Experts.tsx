import { EnquiryForm, type Field } from "../components/Form";
import { Checks, ClosingCTA, PageHero, Reveal, SectionHead, Verify } from "../components/ui";

const INDUSTRY_EXPERTS = [
  { name: "Lucie Hallet", region: "UK", specialty: "Legal Recruitment Industry Expert" },
  { name: "Maria Luiza Pruna", region: "UAE", specialty: "Business Industry Expert" },
  { name: "Manish Bhatt", region: "UK", specialty: "Marketing Industry Expert" },
];

const AMBASSADORS = [
  { name: "Rakshit Kapoor", role: "Ambassador", chapter: "India Chapter" },
  { name: "Mehwish Sarwar", role: "Ambassador", chapter: "GCC Chapter" },
  { name: "Dr. Elizabeth Kalunda", role: "Ambassador", chapter: "Africa Chapter" },
  { name: "Marie Chateau", role: "Ambassador", chapter: "France Chapter" },
  { name: "Aruna Verma", role: "Ambassador", chapter: "UK Chapter" },
  { name: "Sally Farid", role: "Ambassador", chapter: "Egypt Chapter" },
];

const baseFields = (extra: Field): Field[] => [
  { name: "fullName", label: "Full name", required: true, autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
  { name: "role", label: "Current role", required: true },
  { name: "organisation", label: "Organisation", autoComplete: "organization" },
  { name: "region", label: "Country or region", required: true, autoComplete: "country-name" },
  extra,
  { name: "message", label: "How would you like to contribute?", type: "textarea", required: true },
  { name: "linkedin", label: "LinkedIn profile", type: "url" },
];

export default function Experts() {
  return (
    <>
      <PageHero
        crumb="Industry Experts & Ambassadors"
        eyebrow="Contribute"
        wide
        title="Two ways to give your experience a wider reach."
        lead="Share expertise as an industry expert, or help WIM grow in your region as an ambassador."
      />
      <section className="visual-break" aria-label="Leadership at Women In Mentoring">
        <div className="wrap">
          <figure className="visual-feature">
            <img
              src="/images/speaker-keynote.jpg"
              alt="Illustration celebrating leadership and the WIM community"
              loading="lazy"
              decoding="async"
            />
            <figcaption>WIM · Building connections, creating opportunities</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="experts" aria-labelledby="exp-h">
        <div className="wrap">
          <div className="split top">
            <Reveal>
              <p className="eyebrow">Industry Experts</p>
              <h2 id="exp-h">Bring expertise. Open perspectives. Shape what comes next.</h2>
              <p className="lead mt-1">
                WIM creates opportunities for experienced professionals to share knowledge with a community eager to learn. Experts may contribute through mentoring, articles, interviews, webinars, panels, workshops and other approved initiatives.
              </p>
              <div className="mt-2">
                <Checks
                  items={[
                    "Lead or join a practical learning session.",
                    "Share a perspective through WIM Magazine or a community interview.",
                    "Support emerging talent through mentoring or career conversations.",
                    "Contribute specialist insight to discussions on law, GRC, legal technology, leadership or wellbeing.",
                  ]}
                />
              </div>
            </Reveal>
            <Reveal>
              <div className="form-card">
                <h3 style={{ marginBottom: "1rem" }}>Express Interest as an Industry Expert</h3>
                <EnquiryForm
                  kind="Industry expert enquiry"
                  submitLabel="Express Interest"
                  mailSubject="Industry expert enquiry"
                  fields={baseFields({
                    name: "expertise",
                    label: "Area of expertise",
                    required: true,
                    hint: "For example: Governance, Legal Tech, regulatory compliance.",
                  })}
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-3" aria-labelledby="exp-roster-h">
            <SectionHead
              eyebrow="Specialist contributors"
              title={<span id="exp-roster-h">Meet our Industry Experts.</span>}
              lead="Experienced professionals sharing insight across legal recruitment, business, and marketing."
            />
            <div className="grid grid-3">
              {INDUSTRY_EXPERTS.map((expert) => (
                <Reveal key={expert.name}>
                  <article className="card card-hover" style={{ height: "100%" }}>
                    <span className="badge">{expert.region}</span>
                    <h3 style={{ marginTop: ".9rem" }}>{expert.name}</h3>
                    <p className="muted">{expert.specialty}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white" id="ambassadors" aria-labelledby="amb-h">
        <div className="wrap">
          <div className="split top">
            <Reveal>
              <p className="eyebrow">Ambassadors</p>
              <h2 id="amb-h">Local knowledge. Shared purpose. Wider impact.</h2>
              <p className="lead mt-1">
                WIM ambassadors help connect the organisation with professionals, students, institutions and partners in their communities. They support regional visibility, relationship-building and activities that reflect local needs while staying aligned with WIM's mission and values.
              </p>
              <div className="mt-2">
                <Checks
                  items={[
                    "Represent WIM accurately and professionally.",
                    "Build relationships with universities, professional groups and potential partners.",
                    "Help identify relevant speakers, contributors, events and opportunities.",
                    "Support approved local activities and share community feedback with the WIM team.",
                  ]}
                />
              </div>
            </Reveal>
            <Reveal>
              <div className="form-card">
                <h3 style={{ marginBottom: "1rem" }}>Apply to Become an Ambassador</h3>
                <EnquiryForm
                  kind="Ambassador application"
                  submitLabel="Apply to Become an Ambassador"
                  mailSubject="Ambassador application"
                  fields={baseFields({
                    name: "community",
                    label: "Community or region you would represent",
                    required: true,
                  })}
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-3" aria-labelledby="amb-roster-h">
            <SectionHead
              eyebrow="Regional chapters"
              title={<span id="amb-roster-h">Meet our Ambassadors.</span>}
              lead="Representing Women In Mentoring across global chapters and regional communities."
            />
            <div className="grid grid-3">
              {AMBASSADORS.map((ambassador) => (
                <Reveal key={ambassador.name}>
                  <article className="card card-hover" style={{ height: "100%" }}>
                    <span className="badge">{ambassador.chapter}</span>
                    <h3 style={{ marginTop: ".9rem" }}>{ambassador.name}</h3>
                    <p className="muted">{ambassador.role}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA primary={{ label: "Explore all pathways", to: "/join" }} />
    </>
  );
}