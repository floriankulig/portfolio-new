import { useEffect, useRef } from "react";
import styled from "styled-components";
import { ASPECT, createScenes, DOT_COUNT } from "./pointScenes";

const Canvas = styled.canvas`
  display: block;
  width: 100%;
  aspect-ratio: ${ASPECT};
`;

const MOVE = 3000;
const HOLD = 4000;

const gaussian = () =>
  Math.sqrt(-2 * Math.log(1 - Math.random())) *
  Math.cos(2 * Math.PI * Math.random());

/**
 * A point cloud that forms out of Gaussian noise and then moves between
 * applications of physical AI. Dots travel in straight lines,
 * x_t = (1 - t) * a + t * b, as in flow matching.
 */
export const PointCloud = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const scenes = createScenes();
    const noise = Array.from({ length: DOT_COUNT }, () => [
      gaussian() * 0.26,
      gaussian() * 0.16,
      1,
    ]);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // Reduced motion shows the first scene as a still image.
    let elapsed = reducedMotion ? MOVE : 0;

    const draw = () => {
      const { width, height } = canvas;
      const pixel = width / canvas.clientWidth;
      const step = Math.floor(elapsed / (MOVE + HOLD));
      const progress = Math.min(1, (elapsed % (MOVE + HOLD)) / MOVE);
      const t = progress * progress * (3 - 2 * progress);
      const sway = reducedMotion ? 0 : 0.12 * Math.sin(elapsed / 5000);
      const from = step > 0 ? scenes[(step - 1) % scenes.length] : null;
      const to = scenes[step % scenes.length];

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < DOT_COUNT; i++) {
        const a = from ? from.project(from.dots[i], sway) : noise[i];
        const b = to.project(to.dots[i], sway);
        const [x, y, weight] = b.map((v, k) => (1 - t) * a[k] + t * v);
        const size = (weight > 1 ? 1 + 0.5 * weight : 1.4) * pixel;
        ctx.fillStyle = `rgba(24, 24, 28, ${Math.min(0.9, 0.55 * weight)})`;
        ctx.fillRect(width / 2 + x * height, height / 2 + y * height, size, size);
      }
    };

    const resize = new ResizeObserver(() => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      draw();
    });
    resize.observe(canvas);
    if (reducedMotion) return () => resize.disconnect();

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      // Capped, so the animation resumes where it was after a pause.
      elapsed += Math.min(50, now - last);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    // Only runs while it is on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
    };
  }, []);

  return <Canvas ref={ref} aria-hidden />;
};
