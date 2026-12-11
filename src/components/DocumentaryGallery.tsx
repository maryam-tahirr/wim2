// import React from "react";
// const gallery: Record<string, [string,string][]> = {"/": [("community", "WIM members together"), ("event-stage", "WIM speaker at a conference"), ("team", "WIM community group")], "/about": [("founder", "Sabrine Makkes, WIM founder"), ("team", "WIM team at an event"), ("audience", "WIM community audience")], "/programs": [("mentoring", "Professionals collaborating"), ("event-network", "WIM members networking"), ("event-stage", "WIM speaker")], "/join": [("community", "WIM community members"), ("mentoring", "Professionals working together")], "/join-as-a-mentee": [("mentoring", "Professionals collaborating"), ("event-network", "WIM event networking")], "/join-as-a-mentor": [("founder", "WIM founder"), ("mentoring", "Mentorship collaboration")], "/experts-and-ambassadors": [("ambassador-rakshit", "Rakshit Kapoor"), ("ambassador-mehwish", "Mehwish Sarwar"), ("ambassador-elizabeth", "Dr Elizabeth Kalunda"), ("ambassador-sally", "Sally Farid")], "/events": [("conference", "WIM at a conference"), ("event-stage", "WIM conference speaker"), ("event-network", "WIM networking")], "/chapters": [("ambassadors", "WIM ambassadors connecting"), ("team", "WIM team"), ("community", "WIM community")], "/partnerships": [("conference", "WIM at a partner conference"), ("team", "WIM members with event collaborators"), ("event-stage", "WIM conference speaker")], "/magazine": [("magazine", "WIM magazine cover"), ("speaker", "WIM event speaker")], "/wim-for-him": [("wim-him", "WIM for HIM logo"), ("conference", "Professional event")], "/contact": [("community", "WIM members"), ("team", "WIM team")]};
// export default function DocumentaryGallery({path}:{path:string}) {
//  const items=gallery[path]; if(!items) return null;
//  return <section className="doc-gallery-section" aria-label="Women In Mentoring photo gallery"><div className="wrap"><div className="doc-gallery-header"><span>THE WIM COMMUNITY</span><h2>People. Purpose. Possibility.</h2><p>Real moments and people from Women In Mentoring.</p></div><div className="doc-photo-grid">{items.map(([src,alt],i)=><figure className="doc-photo" key={src}><img src={'/images//doc/'+src+'.webp'} alt={alt} loading="lazy" decoding="async"/><figcaption>{alt}</figcaption></figure>)}</div></div></section>
// }

import React, { useEffect, useState } from "react";

type PhotoItem = {
  src: string;
  alt: string;
  tag: "Summits" | "Mentorship" | "Networking" | "Milestones";
  caption: string;
};

const ALL_PHOTOS: PhotoItem[] = [
  { src: "/images/wim-summit-group.jpg", alt: "WIM community and founder at GLL Legal Tech Summit", tag: "Summits", caption: "WIM leadership, speakers, and delegates at the Legal Tech GC Annual Summit" },
  { src: "/images/speaker-podium-1.jpg", alt: "WIM speaker addressing attendees at Radisson Blu Dubai", tag: "Summits", caption: "Emerging leaders sharing perspectives on stage in Dubai" },
  { src: "/images/speaker-vision.jpg", alt: "Speaker presenting WIM vision for women in law", tag: "Summits", caption: "Amplifying voices across Law, Governance, Risk & Compliance" },
  { src: "/images/speaker-keynote.jpg", alt: "Keynote address at WIM conference session", tag: "Summits", caption: "Thought leadership and legal innovation dialogue" },
  { src: "/images/speaker-delegate.jpg", alt: "Delegate speaking at WIM forum", tag: "Mentorship", caption: "Building confidence through public speaking and peer support" },
  { src: "/images/delegates-panel.jpg", alt: "WIM attendees engaged in panel session", tag: "Mentorship", caption: "Focused learning sessions connecting students and practitioners" },
  { src: "/images/mentorship-dialogue.jpg", alt: "One-on-one mentorship conversation at WIM gathering", tag: "Mentorship", caption: "Real conversations that turn ambition into clear career steps" },
  { src: "/images/networking-leaders.jpg", alt: "Professionals networking during WIM conference", tag: "Networking", caption: "Cross-sector connections between industry leaders and rising talent" },
  { src: "/images/networking-execs.jpg", alt: "Executive mentors and mentees in discussion", tag: "Networking", caption: "Allies and senior leaders engaging with the WIM network" },
  { src: "/images/partner-evening-talk.jpg", alt: "WIM evening partner event with Clyde & Co and Creo Technologies", tag: "Networking", caption: "Collaborative industry evenings with regional partners" },
  { src: "/images/anniversary-celebration.jpg", alt: "WIM milestone celebration with partners and members", tag: "Milestones", caption: "Celebrating WIM community milestones in Dubai" },
  { src: "/images/chapter-gathering.jpg", alt: "WIM regional members and ambassadors", tag: "Milestones", caption: "Connecting chapters, ambassadors, and emerging leaders" },
  { src: "/images/community-milestone.jpg", alt: "WIM community applause at evening showcase", tag: "Milestones", caption: "A supportive room that celebrates every step forward" },
];

const ROUTE_PHOTOS: Record<string, PhotoItem[]> = {
  "/": ALL_PHOTOS.slice(0, 6),
  "/about": [ALL_PHOTOS[0], ALL_PHOTOS[10], ALL_PHOTOS[5], ALL_PHOTOS[12]],
  "/programs": [ALL_PHOTOS[6], ALL_PHOTOS[4], ALL_PHOTOS[5], ALL_PHOTOS[1]],
  "/events": [ALL_PHOTOS[1], ALL_PHOTOS[2], ALL_PHOTOS[3], ALL_PHOTOS[9], ALL_PHOTOS[7], ALL_PHOTOS[10]],
  "/partnerships": [ALL_PHOTOS[9], ALL_PHOTOS[7], ALL_PHOTOS[8], ALL_PHOTOS[0]],
  "/chapters": [ALL_PHOTOS[11], ALL_PHOTOS[0], ALL_PHOTOS[12], ALL_PHOTOS[10]],
  "/wim-for-him": [ALL_PHOTOS[8], ALL_PHOTOS[7], ALL_PHOTOS[10]],
  "/magazine": [ALL_PHOTOS[2], ALL_PHOTOS[3], ALL_PHOTOS[1]],
  "/join": [ALL_PHOTOS[4], ALL_PHOTOS[6], ALL_PHOTOS[11]],
  "/join-as-a-mentee": [ALL_PHOTOS[4], ALL_PHOTOS[5], ALL_PHOTOS[6]],
  "/join-as-a-mentor": [ALL_PHOTOS[6], ALL_PHOTOS[7], ALL_PHOTOS[8]],
  "/experts-and-ambassadors": [ALL_PHOTOS[3], ALL_PHOTOS[11], ALL_PHOTOS[7], ALL_PHOTOS[2]],
  "/contact": [ALL_PHOTOS[12], ALL_PHOTOS[9]],
};

export default function DocumentaryGallery({ path }: { path: string }) {
  const baseItems = ROUTE_PHOTOS[path];
  const [filter, setFilter] = useState<string>("All");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    setFilter("All");
    setActiveIdx(null);
  }, [path]);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") setActiveIdx((i) => (i === null ? null : (i + 1) % visible.length));
      if (e.key === "ArrowLeft") setActiveIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!baseItems) return null;

  const isHome = path === "/";
  const pool = isHome ? ALL_PHOTOS : baseItems;
  const tags = ["All", ...Array.from(new Set(pool.map((p) => p.tag)))];
  const visible = filter === "All" ? pool : pool.filter((p) => p.tag === filter);

  return (
    <section className="doc-gallery-section" aria-label="Women In Mentoring photo gallery">
      <div className="wrap">
        <div className="doc-gallery-header">
          <span>THE WIM COMMUNITY IN ACTION</span>
          <h2>People. Purpose. Possibility.</h2>
          <p>Moments from our summits, mentoring circles, and partner gatherings across Dubai and beyond.</p>
          {tags.length > 2 && (
            <div className="gallery-filters" role="group" aria-label="Filter gallery photos">
              {tags.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`chip ${filter === t ? "active" : ""}`}
                  aria-pressed={filter === t}
                  onClick={() => setFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="doc-photo-grid">
          {visible.map((item, i) => (
            <figure
              className="doc-photo interactive-card"
              key={item.src}
              style={{ animationDelay: `${i * 75}ms` }}
              onClick={() => setActiveIdx(i)}
              tabIndex={0}
              role="button"
              aria-label={`View larger photo: ${item.caption}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIdx(i);
                }
              }}
            >
              <div className="doc-photo-media">
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                <span className="photo-pill">{item.tag}</span>
              </div>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activeIdx !== null && visible[activeIdx] && (
        <div className="wim-lightbox" role="dialog" aria-modal="true" onClick={() => setActiveIdx(null)}>
          <div className="wim-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="wim-lightbox-close" onClick={() => setActiveIdx(null)} aria-label="Close gallery">✕</button>
            <img src={visible[activeIdx].src} alt={visible[activeIdx].alt} />
            <div className="wim-lightbox-bar">
              <div>
                <span className="eyebrow" style={{ marginBottom: ".25rem" }}>{visible[activeIdx].tag}</span>
                <p>{visible[activeIdx].caption}</p>
              </div>
              <div className="row">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setActiveIdx((activeIdx - 1 + visible.length) % visible.length)}>← Prev</button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setActiveIdx((activeIdx + 1) % visible.length)}>Next →</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}