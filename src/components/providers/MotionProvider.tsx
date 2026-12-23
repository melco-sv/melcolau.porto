"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import "lenis/dist/lenis.css";

/**
 * Glides to in-page links through Lenis. The native jump has to be cancelled,
 * otherwise the page lands on the target and snaps back before gliding.
 */
function AnchorScroll() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const hash = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href");
      const target = hash && document.getElementById(hash.slice(1));
      if (!target) return;

      e.preventDefault();
      history.pushState(null, "", hash);
      // Keep keyboard users where they jumped to, as the native link would.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      lenis.scrollTo(target);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}

/**
 * Honors the OS "reduce motion" setting for every animation below it.
 * Lenis smooths wheel scrolling and switches itself off under the same
 * setting. Touch scrolling stays native.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root />
      <AnchorScroll />
      {children}
    </MotionConfig>
  );
}
