import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles, ShieldCheck, Orbit } from "lucide-react";
import Image from "next/image";
import { getPortfolioData } from "@/lib/portfolio";
import { SiteNav } from "@/components/layout/site-nav";
import { OpenZButton } from "@/components/assistant/open-z-button";
import { safeEmail, safeWebUrl } from "@/lib/public-assets";
import { SafeMarkdown } from "@/components/ui/safe-markdown";
import { Reveal } from "@/components/ui/reveal";
import { ImageLightbox } from "@/components/ui/image-lightbox";
import { PortfolioConsole } from "@/components/ui/portfolio-console";
import { HeroPointerGlow } from "@/components/ui/hero-pointer-glow";
import { InteractiveCard, RevealItem, ScrollProgress } from "@/components/ui/portfolio-motion";
import {
  HorizontalProjectShowcase,
  SectionLine,
} from "@/components/ui/cinematic-motion";
export const dynamic = "force-dynamic";

const dataSectionLabels = {
  profile: "profile",
  projects: "projects",
  skills: "skill categories",
  certificates: "certificates",
  achievements: "achievements",
  updates: "updates",
};

function ContentUnavailable({ section, code }) {
  return (
    <div className="empty-state card content-unavailable" role="alert">
      <h3>{section} could not be loaded.</h3>
      <p>
        The Supabase request failed{code ? ` (${code})` : ""}. Please try again later; details are
        recorded in the server log.
      </p>
    </div>
  );
}

export default async function HomePage() {
  const {
    profile,
    projects,
    groups,
    certificates,
    achievements,
    updates,
    loadError,
    dataErrors = {},
  } = await getPortfolioData();
  const showcasedProjects = [...projects].sort((a, b) => {
    const aGreyHat = /grey\s*hat\s*scout/i.test(a.title);
    const bGreyHat = /grey\s*hat\s*scout/i.test(b.title);
    return Number(bGreyHat) - Number(aGreyHat);
  });
  const unavailableSections = Object.keys(dataErrors)
    .map((section) => dataSectionLabels[section] || section)
    .join(", ");
  return (
    <>
      <ScrollProgress />
      <SiteNav />
      {loadError && (
        <div className="container public-data-error" role="status">
          Some portfolio content could not be loaded from Supabase
          {unavailableSections ? `: ${unavailableSections}` : ""}. Please try again later.
        </div>
      )}
      <main>
        <section className="hero" id="home">
          <div className="hero-grid grid-bg" />
          <svg className="hero-network" viewBox="0 0 900 620" fill="none" aria-hidden="true">
            <path d="M88 132 214 210 346 112 476 192 640 98 804 174M138 398 278 318 416 446 568 332 768 440M214 210 278 318M476 192 568 332M640 98 568 332" />
            <circle cx="88" cy="132" r="3" /><circle cx="214" cy="210" r="4" />
            <circle cx="346" cy="112" r="3" /><circle cx="476" cy="192" r="4" />
            <circle cx="640" cy="98" r="3" /><circle cx="804" cy="174" r="3" />
            <circle cx="138" cy="398" r="3" /><circle cx="278" cy="318" r="4" />
            <circle cx="416" cy="446" r="3" /><circle cx="568" cy="332" r="4" />
            <circle cx="768" cy="440" r="3" />
          </svg>
          <HeroPointerGlow />
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">ETHICAL HACKER / CTF COMPETITOR / BUILDER</span>
              <h1 className="hero-name"><span>VARUN</span><span>SHARMA</span></h1>
              <p className="hero-alias">KNOWN AS <strong>AGNORYN</strong></p>
              <p className="hero-tagline">EXISTING BEYOND IDENTIFICATION.</p>
              <p className="hero-intro">
                I explore cybersecurity, investigate how systems work beneath the surface, compete in CTF challenges, and build software through continuous experimentation.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my work <ArrowUpRight size={16} />
                </a>
                <a className="button" href="#ctf-records">
                  Explore CTF records
                </a>
                <a className="button" href="#contact">
                  Contact me
                </a>
              </div>
              <div className="hero-social">
                {safeWebUrl(profile.github_url) && (
                  <a href={safeWebUrl(profile.github_url)} target="_blank" rel="noreferrer">
                    <Github size={17} /> GitHub
                  </a>
                )}
                {safeWebUrl(profile.linkedin_url) && (
                  <a href={safeWebUrl(profile.linkedin_url)} target="_blank" rel="noreferrer">
                    <Linkedin size={17} /> LinkedIn
                  </a>
                )}
                {Object.entries(profile.social_links || {})
                  .filter(([, url]) => !!safeWebUrl(url))
                  .map(([label, url]) => (
                    <a key={label} href={safeWebUrl(url)} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  ))}
                <span className="hero-note">
                  <span /> Open to learning & building
                </span>
              </div>
            </div>
            <div className="hero-art identity-hero-art" aria-label="AGNORYN cosmic emblem">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="art-glow" />
              <span className="art-particle particle-one" aria-hidden="true" />
              <span className="art-particle particle-two" aria-hidden="true" />
              <span className="art-particle particle-three" aria-hidden="true" />
              <span className="art-particle particle-four" aria-hidden="true" />
              <div className="floating-chip chip-a">
                <span className="chip-icon">01</span>
                <span><small>EXPLORING</small><b>Ethical Hacking</b></span>
              </div>
              <div className="floating-chip chip-b">
                <span className="chip-icon chip-cyan">02</span>
                <span><small>BUILDING WITH</small><b>Software &amp; AI</b></span>
              </div>
              <div className="cosmic-emblem-frame">
                <div className="emblem-orbit emblem-orbit-outer" />
                <div className="emblem-orbit emblem-orbit-inner" />
                <div className="emblem-core"><Image src="/favicon.png" alt="AGNORYN cosmic emblem" fill priority sizes="(max-width: 760px) 78vw, 480px" /></div>
                <span className="emblem-coordinate mono">AGNORYN / IDENTITY 001</span>
                <span className="emblem-signal mono"><i /> SIGNAL PRESENT</span>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <ArrowDown size={14} /> Scroll to explore
          </a>
        </section>

        <section className="section about-section" id="about">
          <Reveal className="container">
            <div className="about-section-head">
              <span className="eyebrow">A little about me</span>
              <h2 className="section-title">Curiosity is a <em>process.</em></h2>
            </div>
            <div className="about-grid">
              <InteractiveCard className="about-profile-card card">
                <div className="about-profile-top">
                  <Image src="/favicon.png" alt="" width={58} height={58} />
                <span className="about-profile-status"><i /> Always learning</span>
                </div>
                <p className="about-kicker mono">HELLO, I&apos;M</p>
                <h3>{profile.display_name || "Varun Sharma"}</h3>
                <p className="about-role">
                  {profile.headline || "Ethical Hacker · Developer · AI & Technology Builder"}
                </p>
                <div className="about-profile-copy">
                  <p>
                    Hey, I&apos;m Varun — an 14 year old ethical hacking enthusiast, developer, and technology
                    explorer fascinated by what happens beneath the surface.
                  </p>
                  <p>
                    Cybersecurity is my biggest interest. I explore web security, learn how
                    applications communicate, and study responsible ways to understand
                    vulnerabilities and improve security.
                  </p>
                  <p>
                    I also build software and experiment with AI, turning curiosity into practical
                    projects and learning through every iteration.
                  </p>
                </div>
                <div className="about-facts">
                  <div>
                    <span>01 / FOCUS</span>
                    <b>Security &amp; software</b>
                  </div>
                  <div>
                    <span>02 / APPROACH</span>
                    <b>Learn by building</b>
                  </div>
                </div>
              </InteractiveCard>
              <div className="about-principles">
                <p className="about-principles-intro">
                  A few principles that shape how I explore, build, and learn.
                </p>
                <RevealItem as="article" className="principle-item" delay={0.02}>
                  <span className="principle-number mono">01</span>
                  <div>
                    <h3>Build to understand</h3>
                    <p>Learning sticks when ideas become working software.</p>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </RevealItem>
                <RevealItem as="article" className="principle-item" delay={0.1}>
                  <span className="principle-number mono">02</span>
                  <div>
                    <h3>Stay curious</h3>
                    <p>Explore widely, then focus on what matters.</p>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </RevealItem>
                <RevealItem as="article" className="principle-item" delay={0.18}>
                  <span className="principle-number mono">03</span>
                  <div>
                    <h3>Think responsibly</h3>
                    <p>Make security and thoughtful design part of the process.</p>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </RevealItem>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section identity-section" id="identity">
          <Reveal className="container">
            <span className="eyebrow">Personal identity / dossier 001</span>
            <div className="section-head identity-head">
              <div><h2 className="section-title">AGNORYN <em>/ THE UNKNOWN PRESENCE</em></h2><p className="section-lead">Existing Beyond Identification.</p></div>
              <span className="count-note mono">IDENTITY FILE · OPEN</span>
            </div>
            <div className="identity-dossier card">
              <div className="identity-dossier-art"><Image src="/agnoryn.png" alt="AGNORYN emblem" fill sizes="(max-width: 760px) 80vw, 420px" /></div>
              <div className="identity-dossier-copy">
                <p className="mono dossier-label">HANDLE / AGNORYN</p>
                <h3>Curiosity at the edge of the unknown.</h3>
                <p>AGNORYN is my identity across cybersecurity, CTF challenges, software, and emerging technology. It reflects an approach built on observation, experimentation, and responsible learning.</p>
                <div className="dossier-facts"><span><small>OPERATOR</small>Varun Sharma</span><span><small>PRIMARY FIELD</small>Cybersecurity</span><span><small>MODE</small>Learn · Build · Compete</span><span><small>TEAM</small>Street_Hackers</span></div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section ctf-section section-alt" id="cybersecurity">
          <Reveal className="container">
            <span className="eyebrow">Operational record / cybersecurity</span>
            <div className="section-head"><div><h2 className="section-title">Cybersecurity <em>command center.</em></h2><p className="section-lead">Practical learning through CTF competition, collaboration, and careful exploration.</p></div><span className="count-note mono">PUBLIC RECORD / 2026</span></div>
            <div className="ctf-profile-grid">
              <article className="ctf-profile card"><div className="ctf-card-top"><ShieldCheck size={20}/><span className="mono">INDIVIDUAL PROFILE</span></div><h3>Agnoryn</h3><p>CTF participant · individual profile</p><a href="https://ctftime.org/user/262800" target="_blank" rel="noreferrer">Open CTFtime profile <ArrowUpRight size={14}/></a></article>
              <article className="ctf-profile card"><div className="ctf-card-top"><Orbit size={20}/><span className="mono">TEAM PROFILE</span></div><h3>Street_Hackers</h3><p>Team standings · 2026</p><a href="https://ctftime.org/team/430998" target="_blank" rel="noreferrer">Open team profile <ArrowUpRight size={14}/></a></article>
              <article className="ctf-ranking card"><span className="mono">SUPPLIED CTFTIME TEAM SNAPSHOT · 2026</span><div className="ranking-stats"><div><b>#353</b><small>OVERALL TEAM</small></div><div><b>#39</b><small>INDIA TEAM</small></div><div><b>222.395</b><small>RATING POINTS</small></div></div><p>Team statistics for Street_Hackers. These are not individual rankings.</p></article>
            </div>
            <div className="ctf-activity" id="ctf-records">
              <div className="ctf-activity-heading"><div><span className="eyebrow">Competition log</span><h3>CTF activity</h3></div><span className="mono ctf-updated">RECORD UPDATED · 08 DEC 2026</span></div>
              <div className="ctf-timeline">
                {[
                  ["Null Origin CTF 2026 Grand Finale", "#24", "Team · International placement", "https://ctftime.org/event/3454"],
                  ["BDSec CTF 2026", "#29", "Team placement", "https://2026.bdsec-ctf.com/"],
                  ["K17 CTF 2026", "#33", "Team placement", "https://ctftime.org/event/3145"],
                  ["BroncoCTF 2026", "#64", "Team placement", "https://ctftime.org/event/3144"],
                  ["boroCTF 2026", "#75", "Team · High School Division", "https://ctftime.org/event/3309"],
                  ["SecLeaf Q2 CTF 2026", "594th", "Solo · 1,054 points", "https://ctftime.org/event/3136"],
                ].map(([event, place, type, url]) => <article className="ctf-result" key={event}><span className="ctf-result-marker"/><div><h4>{event}</h4><p>{type} · 2026</p></div><strong>{place}</strong><a href={url} target="_blank" rel="noreferrer" aria-label={`Find ${event} on CTFtime`}>Event listing <ArrowUpRight size={13}/></a></article>)}
              </div>
              <p className="ctf-source-note">Placements and points are portfolio records last updated 08 Dec 2026. These supplied team rankings are a dated snapshot, not individual statistics; CTFtime may show recalculated positions on its live team page. No live statistics are claimed here. <a href="https://ctftime.org/api/" target="_blank" rel="noreferrer">CTFtime API information <ArrowUpRight size={12}/></a></p>
            </div>
          </Reveal>
        </section>

        <PortfolioConsole
          profile={profile}
          projects={projects}
          groups={groups}
          achievements={achievements}
        />

        <section className="section section-alt" id="projects">
          <Reveal className="container">
            <span className="eyebrow">Selected work</span>
            <div className="section-head">
              <div>
                <h2 className="section-title">Projects that teach me something.</h2>
                <p className="section-lead">Projects I’ve designed, built, and learned from.</p>
              </div>
              <span className="count-note mono">
                {String(projects.length).padStart(2, "0")} / PROJECTS
              </span>
            </div>
            {dataErrors.projects ? (
              <ContentUnavailable section="Projects" code={dataErrors.projects.code} />
            ) : projects.length ? (
              <HorizontalProjectShowcase count={showcasedProjects.length}>
                {showcasedProjects.map((project, index) => {
                  const image = project.image_path ? `/api/assets/projects/${project.id}` : null;
                  const isGreyHatScout = /grey\s*hat\s*scout/i.test(project.title);
                  return (
                    <div className="project-frame" key={project.id}>
                      <InteractiveCard
                        className={`project-card card ${project.featured || isGreyHatScout ? "project-featured" : ""} ${isGreyHatScout ? "project-case-study" : ""} project-showcase-card`}
                      >
                        <div className={`project-visual ${image ? "project-has-image" : ""}`}>
                          {image && (
                            <ImageLightbox
                              className="project-image-lightbox"
                              src={image}
                              alt={`${project.title} project screenshot`}
                            />
                          )}
                          <span className="project-index mono">0{index + 1}</span>
                          {!image && (
                            <div className="project-symbol">
                              {project.title.slice(0, 1).toUpperCase()}
                            </div>
                          )}
                          <div className="project-topline">
                            <span>{isGreyHatScout ? "CYBERSECURITY CASE STUDY" : project.featured ? "FEATURED" : "PROJECT"}</span>
                            <a
                              href={`/projects/${project.slug}`}
                              aria-label={`Read about ${project.title}`}
                            >
                              <ArrowUpRight size={16} />
                            </a>
                          </div>
                        </div>
                        <div className="project-content">
                          <h3>
                            <a href={`/projects/${project.slug}`}>{project.title}</a>
                          </h3>
                          <p>{project.short_description}</p>
                          <div className="tag-row">
                            {project.technologies.slice(0, 4).map((tech) => (
                              <span className="tag" key={tech}>
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="project-links">
                            <a href={`/projects/${project.slug}`}>
                              Details <ArrowUpRight size={14} />
                            </a>
                            {safeWebUrl(project.github_url) && (
                              <a
                                href={safeWebUrl(project.github_url)}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <Github size={15} /> Source
                              </a>
                            )}
                            {safeWebUrl(project.live_url) && (
                              <a
                                href={safeWebUrl(project.live_url)}
                                target="_blank"
                                rel="noreferrer"
                              >
                                Live demo <ArrowUpRight size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                      </InteractiveCard>
                    </div>
                  );
                })}
              </HorizontalProjectShowcase>
            ) : (
              <div className="empty-state card">
                <div className="empty-mark">✳</div>
                <h3>No projects published yet.</h3>
                <p>Published projects appear here.</p>
              </div>
            )}
          </Reveal>
        </section>

        <section className="section" id="skills">
          <Reveal className="container">
            <span className="eyebrow">Current focus · skills &amp; interests</span>
            <h2 className="section-title">Skills & interests.</h2>
            <p className="section-lead">
              Cybersecurity, software development, artificial intelligence, and emerging
              technologies.
            </p>
            <div className="skills-grid">
              {dataErrors.skills ? (
                <ContentUnavailable section="Skill categories" code={dataErrors.skills.code} />
              ) : groups.length ? (
                groups.map((group, index) => (
                  <RevealItem
                    as="article"
                    className="skill-card card"
                    key={group.id}
                    delay={Math.min(index * 0.08, 0.32)}
                    direction={index % 2 ? "right" : "left"}
                  >
                    <h3>
                      <span className="mono">0{index + 1}</span>
                      {group.name}
                    </h3>
                    <div className="skill-list">
                      {group.skills?.map((skill, skillIndex) => (
                        <span key={skill.id} style={{ "--skill-index": skillIndex }}>
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </RevealItem>
                ))
              ) : (
                <article className="skill-card card skill-empty">
                  <h3>Skill categories</h3>
                  <p>No skill categories published yet.</p>
                </article>
              )}
            </div>
          </Reveal>
        </section>

        <section className="section section-alt" id="certificates">
          <Reveal className="container">
            <span className="eyebrow">Learning & credentials</span>
            <h2 className="section-title">Certificates.</h2>
            <p className="section-lead">
              Credentials and completed learning, added as they’re earned and verified.
            </p>
            <div className="credential-grid">
              {dataErrors.certificates ? (
                <ContentUnavailable section="Certificates" code={dataErrors.certificates.code} />
              ) : certificates.length ? (
                certificates.map((c, index) => (
                  <RevealItem
                    as="article"
                    className="credential card"
                    key={c.id}
                    delay={Math.min(index * 0.05, 0.3)}
                    direction={index % 2 ? "right" : "left"}
                  >
                    {c.file_path ? (
                      <ImageLightbox
                        className="credential-preview"
                        src={`/api/certificates/${c.id}`}
                        alt={`${c.title} certificate`}
                        fit="contain"
                        mediaType={c.file_path.toLowerCase().endsWith(".pdf") ? "pdf" : "image"}
                      />
                    ) : (
                      <div className="credential-icon">
                        <Sparkles size={19} />
                      </div>
                    )}
                    <div>
                      <h3>{c.title}</h3>
                      <p>
                        {c.issuer}
                        {c.issue_date ? ` · ${new Date(c.issue_date).getFullYear()}` : ""}
                      </p>
                      {c.description && <p className="credential-desc">{c.description}</p>}
                      {c.verification_url && (
                        <a href={c.verification_url} target="_blank" rel="noreferrer">
                          Verify credential <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </RevealItem>
                ))
              ) : (
                <div className="empty-state card">
                  <h3>No certificates published yet.</h3>
                  <p>Published certificates are listed here with verification details.</p>
                </div>
              )}
            </div>
          </Reveal>
        </section>

        <section className="section" id="achievements">
          <Reveal className="container">
            <span className="eyebrow">Milestones</span>
            <h2 className="section-title">Achievements.</h2>
            <p className="section-lead">
              A record of meaningful milestones and work worth sharing.
            </p>
            <div className="achievement-timeline">
              <SectionLine className="achievement-line" />
              <div className="achievement-list">
                {dataErrors.achievements ? (
                  <ContentUnavailable section="Achievements" code={dataErrors.achievements.code} />
                ) : achievements.length ? (
                  achievements.map((a, index) => {
                    const image = a.image_path ? `/api/assets/achievements/${a.id}` : null;
                    return (
                      <RevealItem
                        as="article"
                        className="achievement card"
                        key={a.id}
                        delay={Math.min(index * 0.04, 0.24)}
                        direction={index % 2 ? "right" : "left"}
                      >
                        {image ? (
                          <ImageLightbox
                            className="achievement-image"
                            src={image}
                            alt={`Supporting image for ${a.title}`}
                            fit="contain"
                          />
                        ) : (
                          <span className="achievement-dot" />
                        )}
                        <div>
                          <h3>{a.title}</h3>
                          <p>{a.description}</p>
                          {safeWebUrl(a.external_url) && (
                            <a
                              className="achievement-link"
                              href={safeWebUrl(a.external_url)}
                              target="_blank"
                              rel="noreferrer"
                            >
                              More details <ArrowUpRight size={12} />
                            </a>
                          )}
                        </div>
                        <span className="achievement-date mono">{a.achievement_date || ""}</span>
                      </RevealItem>
                    );
                  })
                ) : (
                  <div className="empty-state card">
                    <h3>No achievements published yet.</h3>
                    <p>Published achievements appear here.</p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section-alt" id="updates">
          <Reveal className="container">
            <span className="eyebrow">Notes from the process</span>
            <h2 className="section-title">Recent updates.</h2>
            <div className="updates-list">
              <SectionLine className="updates-line" />
              {dataErrors.updates ? (
                <ContentUnavailable section="Updates" code={dataErrors.updates.code} />
              ) : updates.length ? (
                updates.map((u, index) => (
                  <RevealItem
                    as="article"
                    className="update-row"
                    key={u.id}
                    delay={Math.min(index * 0.07, 0.28)}
                    direction={index % 2 ? "right" : "left"}
                  >
                    <time className="mono">
                      {u.published_at
                        ? new Date(u.published_at).toLocaleDateString("en", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : ""}
                    </time>
                    <div>
                      <h3>{u.title}</h3>
                      <SafeMarkdown content={u.content} />
                    </div>
                  </RevealItem>
                ))
              ) : (
                <div className="empty-state card">
                  <h3>No updates published yet.</h3>
                  <p>Published notes and updates appear here.</p>
                </div>
              )}
            </div>
          </Reveal>
        </section>

        <section className="section contact-section" id="contact">
          <Reveal className="container contact-card card">
            <div className="contact-orb" />
            <div className="contact-main">
              <div className="contact-copy">
                <span className="eyebrow">Start a conversation</span>
                <h2 className="section-title">Have something in mind?</h2>
                <p className="section-lead">
                  Ask Z about my work, or share a project idea. Z can prepare an enquiry for me to
                  review.
                </p>
              </div>
              <div className="contact-actions">
                <div className="contact-console mono">
                  <span>
                    <i /> CHANNEL STATUS: READY
                  </span>
                </div>
                <OpenZButton />
                {safeEmail(profile.public_email) && (
                  <a className="button" href={`mailto:${safeEmail(profile.public_email)}`}>
                    Email me <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
            <p className="privacy-inline">
              Enquiries submitted through Z are stored securely in Supabase for review.{" "}
              <a href="/privacy">Privacy details</a>.
            </p>
          </Reveal>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">
            <Image src="/favicon.png" alt="Varun Sharma logo" width={30} height={30} />
          </a>
          <p>Built with curiosity and care.</p>
          <div>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="/privacy">Privacy</a>
            {safeWebUrl(profile.github_url) && (
              <a href={safeWebUrl(profile.github_url)} target="_blank" rel="noreferrer">
                <Github size={16} />
                <span className="sr-only">GitHub</span>
              </a>
            )}
          </div>
          <small>© {new Date().getFullYear()} Varun Sharma</small>
        </div>
      </footer>
    </>
  );
}
