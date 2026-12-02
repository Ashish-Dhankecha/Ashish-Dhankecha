"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle("custom-cursor-active", active);
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let prevMouseX = -100;
    let prevMouseY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isTextInput = false;
    let isPressed = false;
    let rafId = 0;

    const setVisibility = (visible: boolean) => {
      isVisible = visible;
      const opacity = visible && !isTextInput ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      isTextInput = Boolean(
        target?.closest("input, textarea, select, [contenteditable='true']")
      );
      isInteractive = Boolean(
        target?.closest("a, button, [role='button'], [data-cursor-interactive]")
      );

      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        prevMouseX = mouseX;
        prevMouseY = mouseY;
      }
      setVisibility(true);
    };

    const handleMouseDown = () => {
      isPressed = true;
    };

    const handleMouseUp = () => {
      isPressed = false;
    };

    const handleMouseLeave = () => {
      setVisibility(false);
    };

    const animate = () => {
      // 1:1 instant center dot
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      // Fast-lerp (0.42) outer ring
      ringX += (mouseX - ringX) * 0.42;
      ringY += (mouseY - ringY) * 0.42;

      const vx = mouseX - prevMouseX;
      const vy = mouseY - prevMouseY;
      const velocity = Math.min(Math.hypot(vx, vy) * 0.012, 0.28);
      prevMouseX = mouseX;
      prevMouseY = mouseY;

      let scale = 1 + velocity;
      if (isInteractive) scale = 1.65;
      if (isPressed) scale = 0.65;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      ring.style.borderColor = isInteractive
        ? "rgba(16, 185, 129, 0.85)"
        : "rgba(250, 250, 250, 0.42)";

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-zinc-100/40 transition-opacity duration-150"
        style={{ opacity: 0, willChange: "transform, opacity" }}
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-zinc-50 transition-opacity duration-150"
        style={{ opacity: 0, willChange: "transform, opacity" }}
      />
    </div>
  );
}
