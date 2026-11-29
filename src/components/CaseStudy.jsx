import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cover from "../assets/silk-study.jpg";
import "./CaseStudy.css";

gsap.registerPlugin(ScrollTrigger);

const diamondPhases = [
  "8,39 58,10 58,68",
  "58,10 108,39 58,68",
  "112,39 162,10 162,68",
  "162,10 212,39 162,68",
];

function DoubleDiamond({ activeIndex }) {
  return (
    <svg className="double-diamond" viewBox="0 0 220 78" aria-hidden="true">
      <polygon points={diamondPhases[activeIndex]} fill="#e6c35c" />
      <polygon points="8,39 58,10 108,39 58,68" fill="none" stroke="#f7f4ee" strokeWidth="1.6" />
      <polygon points="112,39 162,10 212,39 162,68" fill="none" stroke="#f7f4ee" strokeWidth="1.6" />
      <line x1="8" y1="39" x2="212" y2="39" stroke="#f7f4ee" strokeWidth="1.4" strokeDasharray="1.5 4" />
    </svg>
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function CaseStudy({ study }) {
  const sectionRef = useRef(null);
  const boardRef = useRef(null);
  const stackRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const [reduced, setReduced] = useState(prefersReducedMotion);
  const [activeId, setActiveId] = useState(study.phases[0].id);
  const [activeCard, setActiveCard] = useState(0);

  const cards = study.phases.flatMap((phase) =>
    phase.cards.map((card) => ({
      ...card,
      phaseId: phase.id,
      phaseName: phase.name,
    }))
  );
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  const activeIndex = Math.max(
    0,
    study.phases.findIndex((item) => item.id === activeId)
  );
  const phase = study.phases[activeIndex];
  const visibleCards = reduced
    ? cards.filter((card) => card.phaseId === phase.id)
    : cards;

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useLayoutEffect(() => {
    if (reduced) return undefined;

    const section = sectionRef.current;
    const board = boardRef.current;
    const stack = stackRef.current;
    if (!section || !board || !stack) return undefined;

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const cardElements = gsap.utils.toArray(".phase-card", stack);
    const meta = cardsRef.current;
    let current = 0;
    let alive = true;

    const placement = () => {
      const gap = Number.parseFloat(getComputedStyle(stack).rowGap) || 0;
      const tops = [];
      let y = 0;
      cardElements.forEach((card) => {
        tops.push(y);
        y += card.offsetHeight + gap;
      });
      const last = cardElements[cardElements.length - 1];
      return { tops, travel: Math.max(y - gap - last.offsetHeight, 1) };
    };

    const motion = gsap.matchMedia();
    const bind = (pinTarget) => {
      const tween = gsap.fromTo(
        cardElements,
        { y: (index) => placement().tops[index] },
        {
          y: (index) => placement().tops[index] - placement().travel,
          ease: "none",
          immediateRender: true,
          scrollTrigger: {
            trigger: pinTarget,
            start: "top top",
            end: () => `+=${placement().travel}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const places = placement();
              const progressY = self.progress * places.travel;
              const mark = stack.clientHeight * 0.28;
              const next = places.tops.reduce(
                (best, top, index) => (progressY >= top - mark ? index : best),
                0
              );
              if (next === current) return;
              current = next;
              const nextPhase = meta[next]?.phaseId;
              setActiveCard(next);
              if (nextPhase) setActiveId(nextPhase);
            },
          },
        }
      );
      scrollTriggerRef.current = tween.scrollTrigger;
    };

    motion.add("(min-width: 801px)", () => bind(section));
    motion.add("(max-width: 800px)", () => bind(board));

    document.fonts?.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      scrollTriggerRef.current = null;
      motion.revert();
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [reduced, study]);

  function selectPhase(phaseId) {
    const trigger = scrollTriggerRef.current;
    if (!trigger) {
      setActiveId(phaseId);
      setActiveCard(0);
      return;
    }

    const index = cardsRef.current.findIndex((card) => card.phaseId === phaseId);
    if (index < 0) return;
    const cards = [...stackRef.current.querySelectorAll(".phase-card")];
    const gap = Number.parseFloat(getComputedStyle(stackRef.current).rowGap) || 0;
    let cursor = 0;
    const tops = cards.map((card) => {
      const top = cursor;
      cursor += card.offsetHeight + gap;
      return top;
    });
    const travel = tops[tops.length - 1] || 1;
    const top = trigger.start + ((trigger.end - trigger.start) * tops[index]) / travel;
    window.scrollTo({ top, behavior: "auto" });
  }

  return (
    <>
      {study.overview ? <CaseOverview title={study.title} overview={study.overview} /> : null}
      <div className={reduced ? "case-layout" : "case-layout is-scrub"} ref={sectionRef}>
      <aside className="case-rail">
        <h2>Contents</h2>
        <p>{study.railLabel || "Double Diamond"}</p>
        {study.showDiamond === false ? null : <DoubleDiamond activeIndex={activeIndex} />}
        <div className="phase-list" role="tablist" aria-label="Double Diamond phases">
          {study.phases.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              className={item.id === activeId ? "is-active" : ""}
              onClick={() => selectPhase(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </aside>

      <div className="case-board" ref={boardRef}>
        <header className="phase-heading">
          <h2>
            {phase.name} — {phase.heading}
          </h2>
        </header>
        <div className="phase-stack" role="tabpanel" ref={stackRef}>
          {visibleCards.map((card, index) => (
            <article
              className="phase-card"
              key={`${card.phaseId}-${card.title}`}
              aria-hidden={!reduced && index !== activeCard}
            >
              {card.image !== null ? (
                <img
                  className={card.fit === "contain" ? "is-contain" : undefined}
                  src={card.image || cover}
                  alt={card.imageAlt || ""}
                />
              ) : null}
              <p className="phase-kicker">
                {card.number} / {card.phaseName}
              </p>
              <h3>
                {card.number} — {card.title}
              </h3>
              <p>{card.text}</p>
              <p className="phase-evidence">Evidence: {card.evidence}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
      {study.closing ? <CaseClosing closing={study.closing} /> : null}
    </>
  );
}

function CaseOverview({ title, overview }) {
  return (
    <header className="case-overview">
      <div className="case-overview-inner">
        <p className="case-kicker">{overview.kicker}</p>
        <h1>{title}</h1>
        <p className="case-summary">{overview.summary}</p>
        <dl className="case-facts">
          {overview.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {overview.sections ? (
          <div className="case-brief">
            {overview.sections.map((section) => (
              <article key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        ) : (
          <div className="case-brief">
            <article>
              <h2>The challenge</h2>
              {(Array.isArray(overview.challenge) ? overview.challenge : [overview.challenge]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
            <article>
              <h2>The goal</h2>
              <p>{overview.goal}</p>
            </article>
          </div>
        )}
        {overview.question ? (
          <p className="case-question">
            <span>{overview.questionLabel || "Main research question"}</span>
            {overview.question}
          </p>
        ) : null}
        {overview.objectives ? (
          <div className="case-objectives">
            <h2>{overview.objectivesTitle || "Key objectives"}</h2>
            <ul>
              {overview.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function CaseClosing({ closing }) {
  return (
    <section className="case-closing" aria-label="Project outcomes">
      <div className="case-closing-inner">
        {closing.contribution ? (
          <div className="case-contribution">
            <h2>{closing.contribution.title}</h2>
            {closing.contribution.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
        <h2>Expected outcomes</h2>
        <ul className="outcome-list">
          {closing.outcomes.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        {closing.stack ? (
          <>
            <h2>{closing.stackHeading || "Technical overview"}</h2>
            <dl className="case-facts stack-list">
              {closing.stack.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : null}
        <h2>{closing.technologyHeading || "Technologies"}</h2>
        <ul className="tech-list">
          {closing.technologies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {closing.link?.href ? (
          <a className="case-live" href={closing.link.href} target="_blank" rel="noreferrer">
            {closing.link.label}
          </a>
        ) : null}
        {closing.prototype ? (
          <div className="case-prototype">
            {closing.prototype.kicker ? <p className="case-kicker">{closing.prototype.kicker}</p> : null}
            <h2>{closing.prototype.title}</h2>
            <p>{closing.prototype.text}</p>
            {closing.prototype.href ? (
              <a className="case-live" href={closing.prototype.href} target="_blank" rel="noreferrer">
                {closing.prototype.label}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
