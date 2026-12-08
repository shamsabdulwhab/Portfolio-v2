import { useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cover from "../assets/silk-study.jpg";
import MockupCarousel from "./MockupCarousel.jsx";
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

function CardFacts({ card }) {
  return (
    <div className="card-facts">
      {card.factsTitle ? <h3>{card.factsTitle}</h3> : null}
      <dl className="case-facts">
        {card.facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TechList({ items }) {
  return (
    <ul className="tech-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function PhaseImage({ card }) {
  if (card.image === null) return null;
  return (
    <img
      className={[
        card.fit === "contain" ? "is-contain" : "",
        card.surface === "light" ? "is-light" : "",
        card.surface === "white" ? "is-white" : "",
        card.size === "large" ? "is-large" : "",
      ].filter(Boolean).join(" ") || undefined}
      src={card.image || cover}
      alt={card.imageAlt || ""}
    />
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function stackPlacement(stack, cardElements) {
  const gap = Number.parseFloat(getComputedStyle(stack).rowGap) || 0;
  const tops = [];
  let y = 0;
  cardElements.forEach((card) => {
    tops.push(y);
    y += card.offsetHeight + gap;
  });
  return { tops, travel: Math.max(tops[tops.length - 1] || 1, 1) };
}

export default function CaseStudy({ study, nextProject }) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const boardRef = useRef(null);
  const stackRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const [reduced, setReduced] = useState(prefersReducedMotion);
  const [activeId, setActiveId] = useState(study.phases[0]?.id ?? null);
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

  const activeIndex = study.phases.length
    ? Math.max(0, study.phases.findIndex((item) => item.id === activeId))
    : -1;
  const phase = study.phases[activeIndex];
  const visibleCards = !phase
    ? []
    : reduced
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

    const cardElements = gsap.utils.toArray(".phase-card, .stack-closing", stack);
    const meta = cardsRef.current;
    let current = 0;
    let alive = true;

    const placement = () => stackPlacement(stack, cardElements);

    const motion = gsap.matchMedia();
    const bind = (pinTarget, start) => {
      const tween = gsap.fromTo(
        cardElements,
        { y: (index) => placement().tops[index] },
        {
          y: (index) => placement().tops[index] - placement().travel,
          ease: "none",
          immediateRender: true,
          scrollTrigger: {
            trigger: pinTarget,
            start,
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
              const cardIndex = Math.min(next, meta.length - 1);
              if (cardIndex === current) return;
              current = cardIndex;
              const nextPhase = meta[cardIndex]?.phaseId;
              setActiveCard(cardIndex);
              if (nextPhase) setActiveId(nextPhase);
            },
          },
        }
      );
      scrollTriggerRef.current = tween.scrollTrigger;
    };

    motion.add("(min-width: 801px)", () => bind(section, "top 56px"));
    motion.add("(max-width: 800px)", () => bind(section, "top top"));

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

  function goBack(event) {
    event.preventDefault();
    if ((window.history.state?.idx ?? 0) > 0) {
      navigate(-1);
      return;
    }
    navigate("/");
  }

  function selectPhase(phaseId) {
    const trigger = scrollTriggerRef.current;
    if (!trigger) {
      setActiveId(phaseId);
      setActiveCard(0);
      return;
    }

    const index = cardsRef.current.findIndex((card) => card.phaseId === phaseId);
    if (index < 0) return;
    const cards = [...stackRef.current.querySelectorAll(".phase-card, .stack-closing")];
    const { tops, travel } = stackPlacement(stackRef.current, cards);
    const top = trigger.start + ((trigger.end - trigger.start) * tops[index]) / travel;
    window.scrollTo({ top, behavior: "auto" });
  }

  return (
    <div className="case-frame">
      <aside className="case-rail">
        <h2>Contents</h2>
        <p>{study.railLabel || "Double Diamond"}</p>
        {study.showDiamond === false || activeIndex < 0 ? null : <DoubleDiamond activeIndex={activeIndex} />}
        <div className="phase-list" role="tablist" aria-label={study.railLabel || "Double Diamond phases"}>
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
        <nav className="case-rail-nav" aria-label="Project">
          <a href="/" onClick={goBack}>← Back</a>
          {nextProject ? (
            <Link className="case-rail-next" to={nextProject.to}>Next project →</Link>
          ) : null}
        </nav>
      </aside>

      <div className="case-column">
        {study.overview ? <CaseOverview title={study.title} overview={study.overview} /> : null}
        <div className={reduced ? "case-layout" : "case-layout is-scrub"} ref={sectionRef}>
          <div className="case-board" ref={boardRef}>
            {phase ? (
            <header className="phase-heading">
              <h2>
                {phase.heading ? `${phase.name} — ${phase.heading}` : phase.name}
              </h2>
            </header>
            ) : null}
            <div className="phase-stack" role="tabpanel" ref={stackRef}>
              {visibleCards.map((card, index) => (
                <article
                  className="phase-card"
                  key={`${card.phaseId}-${card.title}`}
                  aria-hidden={!reduced && index !== activeCard}
                >
                  {card.image !== null && card.imagePlace !== "evidence" && !card.slides ? <PhaseImage card={card} /> : null}
                  {card.plain ? (
                    <>
                      {card.number ? (
                        <p className="phase-kicker">
                          {card.number} / {card.label || card.phaseName}
                        </p>
                      ) : null}
                      {card.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {card.objectives?.length ? (
                        <div className="card-objectives">
                          <h3>{card.objectivesTitle || "Key objectives"}</h3>
                          <ul>
                            {card.objectives.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {card.facts?.length ? <CardFacts card={card} /> : null}
                      {card.technologies?.length ? <TechList items={card.technologies} /> : null}
                    </>
                  ) : (
                    <>
                      <p className="phase-kicker">
                        {card.number} / {card.phaseName}
                      </p>
                      <h3>
                        {card.number} — {card.title}
                      </h3>
                      {card.slides?.length ? <MockupCarousel slides={card.slides} /> : null}
                      {card.text ? <p>{card.text}</p> : null}
                      {card.paragraphs?.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {card.evidence ? <p className="phase-evidence">Evidence: {card.evidence}</p> : null}
                      {card.facts?.length ? <CardFacts card={card} /> : null}
                      {card.technologies?.length ? <TechList items={card.technologies} /> : null}
                      {card.imagePlace === "evidence" ? <PhaseImage card={card} /> : null}
                      {card.blocks?.map((block) => (
                        <div className={block.layout === "pair" ? "card-block persona-pair" : "card-block"} key={block.title || block.images[0].imageAlt}>
                          {block.layout === "pair" ? (
                            block.images.map((item) => <PhaseImage card={item} key={item.imageAlt} />)
                          ) : (
                            <>
                              <h3>{block.title}</h3>
                              <p>{block.text}</p>
                              {block.evidence ? <p className="phase-evidence">Evidence: {block.evidence}</p> : null}
                              {block.image ? <PhaseImage card={block} /> : null}
                            </>
                          )}
                        </div>
                      ))}
                    </>
                  )}
                </article>
              ))}
              {study.closing ? <CaseClosing closing={study.closing} /> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseOverview({ title, overview }) {
  return (
    <header className="case-overview">
      <div className="case-overview-inner">
        <p className="case-kicker">{overview.kicker}</p>
        <h1 className={overview.compactTitle ? "is-compact" : undefined}>{title}</h1>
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
        ) : null}
        {overview.challenge || overview.goal ? (
          <div className="case-brief">
            {overview.challenge ? (
              <article>
                <h2>The challenge</h2>
                {(Array.isArray(overview.challenge) ? overview.challenge : [overview.challenge]).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ) : null}
            {overview.goal ? (
              <article>
                <h2>The goal</h2>
                <p>{overview.goal}</p>
              </article>
            ) : null}
          </div>
        ) : null}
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
    <section className="case-closing stack-closing" aria-label="Project outcomes">
      <div className="case-closing-inner">
        {closing.contribution ? (
          <div className="case-contribution">
            <h2>{closing.contribution.title}</h2>
            {closing.contribution.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
        {closing.outcomes?.length ? (
          <>
            <h2>Expected outcomes</h2>
            <ul className="outcome-list">
              {closing.outcomes.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </>
        ) : null}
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
        {closing.technologies?.length ? (
          <>
            <h2>{closing.technologyHeading || "Technologies"}</h2>
            <ul className="tech-list">
              {closing.technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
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
