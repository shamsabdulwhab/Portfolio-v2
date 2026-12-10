import { useEffect, useRef } from "react";
import "./CircularGallery.css";

export default function CircularGallery({
  items,
  textColor = "#ffffff",
  borderRadius = 0.05,
}) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let position = 0;
    let target = 0;
    let velocity = 0;
    let dragging = false;
    let tracking = false;
    let lastX = 0;
    let originX = 0;
    let originY = 0;
    let lastTime = 0;
    let frame = 0;

    const limits = () => {
      const card = stage.children[0];
      if (!card) return { min: 0, max: 0 };
      const gap = Number.parseFloat(getComputedStyle(stage).columnGap || getComputedStyle(stage).gap) || 0;
      const step = card.offsetWidth + gap;
      return { min: -step * 2, max: step * 2 };
    };

    const clamp = (value) => {
      const { min, max } = limits();
      return Math.min(max, Math.max(min, value));
    };

    const paint = () => {
      stage.style.transform = `translateX(${position}px)`;
    };

    const needsFrame = () => Math.abs(target - position) > 0.2 || Math.abs(velocity) > 0.12;

    const step = () => {
      frame = 0;
      if (reduced) velocity = 0;

      if (!dragging && velocity) {
        target = clamp(target + velocity);
        const { min, max } = limits();
        if (target <= min + 0.4 || target >= max - 0.4) velocity = 0;
        velocity *= 0.9;
        if (Math.abs(velocity) < 0.12) velocity = 0;
      }

      position = reduced ? target : position + (target - position) * 0.65;
      if (!needsFrame()) {
        position = target;
        velocity = 0;
      }

      paint();
      if (!dragging && needsFrame()) frame = requestAnimationFrame(step);
    };

    const wake = () => {
      if (!frame && !dragging) frame = requestAnimationFrame(step);
    };

    const onWheel = (event) => {
      if (event.ctrlKey || dragging) return;

      const dominant = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const { min, max } = limits();
      if (!dominant || min === 0 && max === 0) return;

      let pixels = dominant;
      if (event.deltaMode === 1) pixels *= 48;
      else if (event.deltaMode === 2) pixels *= root.clientWidth;
      else if (Math.abs(pixels) > 50) pixels *= 2.4;

      const next = clamp(target - pixels);
      if (Math.abs(next - target) < 0.5) return;

      event.preventDefault();
      velocity = 0;
      target = next;

      if (reduced) {
        position = target;
        paint();
        return;
      }

      wake();
    };

    const onPointerDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      dragging = true;
      tracking = event.pointerType !== "touch";
      originX = lastX = event.clientX;
      originY = event.clientY;
      lastTime = performance.now();
      velocity = 0;

      if (tracking) {
        root.classList.add("is-dragging");
        document.body.style.cursor = "grabbing";
        root.setPointerCapture(event.pointerId);
      }
    };

    const onPointerMove = (event) => {
      if (!dragging) return;

      if (!tracking) {
        const dx = Math.abs(event.clientX - originX);
        const dy = Math.abs(event.clientY - originY);
        if (dx < 8 && dy < 8) return;
        if (dy > dx) {
          dragging = false;
          return;
        }
        tracking = true;
        lastX = event.clientX;
        lastTime = performance.now();
        root.classList.add("is-dragging");
        document.body.style.cursor = "grabbing";
        root.setPointerCapture(event.pointerId);
      }

      const now = performance.now();
      const dx = event.clientX - lastX;
      const dt = Math.max(now - lastTime, 1);
      lastX = event.clientX;
      lastTime = now;
      target = clamp(target + dx);
      position = target;
      velocity = Math.max(-36, Math.min(36, velocity * 0.65 + (dx / dt) * 16 * 0.35));
      paint();
    };

    const endDrag = () => {
      if (!dragging && !root.classList.contains("is-dragging")) return;
      dragging = false;
      tracking = false;
      root.classList.remove("is-dragging");
      document.body.style.cursor = "";
      if (reduced) {
        velocity = 0;
        position = target;
        paint();
        return;
      }
      wake();
    };

    const onMotion = () => {
      reduced = motionQuery.matches;
      if (!reduced) return;
      velocity = 0;
      position = target;
      paint();
    };

    const onResize = () => {
      target = clamp(target);
      position = clamp(position);
      paint();
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", endDrag);
    root.addEventListener("pointercancel", endDrag);
    motionQuery.addEventListener("change", onMotion);
    window.addEventListener("resize", onResize);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("is-dragging");
      document.body.style.cursor = "";
      stage.style.transform = "";
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", endDrag);
      root.removeEventListener("pointercancel", endDrag);
      motionQuery.removeEventListener("change", onMotion);
      window.removeEventListener("resize", onResize);
    };
  }, [items]);

  return (
    <div className="circular-gallery" ref={rootRef}>
      <div className="circular-gallery-stage" ref={stageRef}>
        {items.map((item) => (
          <figure
            className="circular-card"
            key={item.image}
            style={{ "--card-radius": `${borderRadius * 100}%` }}
          >
            <img src={item.image} alt="" draggable="false" />
            <figcaption style={{ color: textColor }}>{item.text}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
