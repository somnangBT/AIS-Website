"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

// useLayoutEffect on the client (so the hidden state is applied before
// paint, no flash), plain useEffect on the server (avoids the SSR
// warning — effects never run there anyway).
const useIsoEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RevealVariant = "up" | "left" | "right" | "pop";

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  className?: string;
  /** Optional stagger delay in ms. */
  delay?: number;
};

/**
 * Scroll-reveal wrapper. The element renders VISIBLE in the server HTML;
 * only after JS mounts does it arm the hidden state (`.rv-armed` in
 * globals.css), and an IntersectionObserver then reveals it once when it
 * scrolls into view. If JS fails or reduced motion is preferred, the
 * content simply stays visible — it can never get stuck invisible.
 */
export default function Reveal({
  children,
  variant = "up",
  className = "",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useIsoEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setShown(true);
      return;
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = [
    "rv",
    `rv-${variant}`,
    armed ? "rv-armed" : "",
    shown ? "rv-shown" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={cls}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
