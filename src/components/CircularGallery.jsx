import { useEffect, useRef } from "react";
import "./CircularGallery.css";

export default function CircularGallery({
  items,
  bend = 3,
  textColor = "#ffffff",
  borderRadius = 0.05,
  scrollEase = 0.02,
}) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const angleRef = useRef(0);
  const targetRef = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    let frame = 0;
    let dragging = false;
    let lastX = 0;

    const place = () => {
      const cards = stage.children;
      const count = cards.length;
      if (!count) return;

      const radius = Math.max(260, root.clientWidth / (1.35 + bend * 0.42));
      const step = 360 / count;
      stage.style.transform = `translateZ(${-radius}px)`;

      for (let i = 0; i < count; i += 1) {
        const turn = angleRef.current + i * step;
        const wrapped = ((turn % 360) + 360) % 360;
        const fromFront = wrapped > 180 ? 360 - wrapped : wrapped;
        cards[i].style.transform = `translate(-50%, -50%) rotateY(${turn}deg) translateZ(${radius}px)`;
        cards[i].style.opacity = fromFront < 78 ? "1" : "0.28";
      }
    };

    const tick = () => {
      angleRef.current += (targetRef.current - angleRef.current) * scrollEase;
      place();
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (event) => {
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (!horizontal) return;

      event.preventDefault();
      targetRef.current += event.deltaX * 0.18;
    };

    const onPointerDown = (event) => {
      dragging = true;
      lastX = event.clientX;
      root.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event) => {
      if (!dragging) return;
      const delta = event.clientX - lastX;
      lastX = event.clientX;
      targetRef.current += delta * 0.35;
    };

    const onPointerUp = () => {
      dragging = false;
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", onPointerUp);
    root.addEventListener("pointercancel", onPointerUp);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointercancel", onPointerUp);
    };
  }, [items, bend, scrollEase]);

  return (
    <div className="circular-gallery" ref={rootRef}>
      <div className="circular-gallery-stage" ref={stageRef}>
        {items.map((item) => (
          <figure
            className="circular-card"
            key={item.image}
            style={{ "--card-radius": `${borderRadius * 100}%` }}
          >
            <img src={item.image} alt="" />
            <figcaption style={{ color: textColor }}>{item.text}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
