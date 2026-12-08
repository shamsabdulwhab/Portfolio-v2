import { useState } from "react";
import "./MockupCarousel.css";

export default function MockupCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const slide = slides[index];

  function show(next) {
    setIndex((next + count) % count);
  }

  return (
    <div className="mockup-carousel">
      <div className="mockup-frame">
        <img key={slide.image} src={slide.image} alt={slide.imageAlt || slide.title || ""} />
      </div>
      {slide.title ? <p className="mockup-caption">{slide.title}</p> : null}
      <div className="mockup-controls">
        <button type="button" className="mockup-arrow" onClick={() => show(index - 1)} aria-label="Previous mockup">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="mockup-dots" role="tablist" aria-label="Design mockups">
          {slides.map((item, dotIndex) => (
            <button
              key={item.imageAlt || item.title || dotIndex}
              type="button"
              role="tab"
              className={dotIndex === index ? "is-active" : undefined}
              aria-label={`Show ${item.title || `mockup ${dotIndex + 1}`}`}
              aria-selected={dotIndex === index}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>
        <button type="button" className="mockup-arrow" onClick={() => show(index + 1)} aria-label="Next mockup">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
