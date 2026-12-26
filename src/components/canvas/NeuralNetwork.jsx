import { useEffect, useRef } from "react";

const seededRandom = (seed) => {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
};

const NeuralNetwork = ({ className = "neural-network-canvas" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let visible = true;
    let running = true;
    let lastTime = 0;
    let cursorActive = false;
    let cursorX = 0;
    let cursorY = 0;
    let nodes = [];
    let stars = [];
    let meteors = [];

    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowMemory = Number(navigator.deviceMemory || 8) <= 4;
    const lowCpu = Number(navigator.hardwareConcurrency || 8) <= 4;

    const buildScene = () => {
      const random = seededRandom(0x00cc44);
      const constrained = mobile.matches || lowMemory || lowCpu;
      const nodeCount = reducedMotion.matches ? 30 : constrained ? 48 : 90;
      const starCount = reducedMotion.matches ? 35 : constrained ? 55 : 120;

      nodes = Array.from({ length: nodeCount }, () => ({
        x: random() * width,
        y: random() * height,
        radius: 0.7 + random() * 1.25,
        phase: random() * Math.PI * 2,
      }));
      stars = Array.from({ length: starCount }, () => ({
        x: random() * width,
        y: random() * height,
        radius: 0.35 + random() * 0.7,
        alpha: 0.25 + random() * 0.65,
      }));
      meteors = reducedMotion.matches
        ? []
        : Array.from({ length: constrained ? 1 : 3 }, () => ({
            x: random() * width,
            y: random() * height * 0.55,
            speed: 0.12 + random() * 0.16,
            length: 45 + random() * 70,
            delay: random() * 1000,
          }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, mobile.matches ? 1 : 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      cursorX = event.clientX - rect.left;
      cursorY = event.clientY - rect.top;
      cursorActive =
        cursorX >= 0 &&
        cursorY >= 0 &&
        cursorX <= rect.width &&
        cursorY <= rect.height;
    };

    const handlePointerLeave = () => {
      cursorActive = false;
    };

    const handleVisibility = () => {
      visible = !document.hidden;
      if (visible && running) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(render);
      }
    };

    const draw = (time) => {
      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        context.globalAlpha = star.alpha;
        context.fillStyle = "#dfffee";
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fill();
      }

      context.lineWidth = 0.55;
      const connectionDistance = mobile.matches ? 105 : 145;
      const connectionDistanceSquared = connectionDistance * connectionDistance;

      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];
        for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex += 1) {
          const nextNode = nodes[nextIndex];
          const dx = node.x - nextNode.x;
          const dy = node.y - nextNode.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < connectionDistanceSquared) {
            const alpha = 0.18 * (1 - distanceSquared / connectionDistanceSquared);
            context.strokeStyle = `rgba(83, 239, 158, ${alpha})`;
            context.beginPath();
            context.moveTo(node.x, node.y);
            context.lineTo(nextNode.x, nextNode.y);
            context.stroke();
          }
        }
      }

      if (cursorActive) {
        const cursorDistance = mobile.matches ? 150 : 190;
        const cursorDistanceSquared = cursorDistance * cursorDistance;
        for (const node of nodes) {
          const dx = node.x - cursorX;
          const dy = node.y - cursorY;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < cursorDistanceSquared) {
            const alpha = 0.78 * (1 - distanceSquared / cursorDistanceSquared);
            context.strokeStyle = `rgba(57, 232, 136, ${alpha})`;
            context.lineWidth = 0.9;
            context.beginPath();
            context.moveTo(node.x, node.y);
            context.lineTo(cursorX, cursorY);
            context.stroke();
          }
        }
      }

      for (const node of nodes) {
        const pulse = reducedMotion.matches ? 1 : 1 + Math.sin(time * 0.0015 + node.phase) * 0.18;
        context.globalAlpha = 0.82;
        context.fillStyle = "#65ef9b";
        context.beginPath();
        context.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        context.fill();
      }

      if (!reducedMotion.matches) {
        for (const meteor of meteors) {
          meteor.x += meteor.speed * 2;
          meteor.y += meteor.speed;
          if (meteor.x > width + meteor.length || meteor.y > height) {
            meteor.x = -meteor.length;
            meteor.y = Math.random() * height * 0.45;
          }

          const gradient = context.createLinearGradient(
            meteor.x - meteor.length,
            meteor.y - meteor.length * 0.45,
            meteor.x,
            meteor.y
          );
          gradient.addColorStop(0, "rgba(60, 255, 156, 0)");
          gradient.addColorStop(1, "rgba(164, 255, 201, 0.7)");
          context.strokeStyle = gradient;
          context.lineWidth = 1.2;
          context.beginPath();
          context.moveTo(meteor.x - meteor.length, meteor.y - meteor.length * 0.45);
          context.lineTo(meteor.x, meteor.y);
          context.stroke();
        }
      }

      context.globalAlpha = 1;
    };

    const render = (time) => {
      if (!running || !visible) return;
      if (time - lastTime >= (reducedMotion.matches ? 100 : 1000 / 45)) {
        draw(time);
        lastTime = time;
      }
      frameId = requestAnimationFrame(render);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(canvas);
    resize();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    canvas.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);
    if (!resizeObserver) window.addEventListener("resize", resize);

    frameId = requestAnimationFrame(render);

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (!resizeObserver) window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default NeuralNetwork;
