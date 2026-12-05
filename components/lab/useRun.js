"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/** Drives an experiment animation: t goes 0 → 1 over `duration` ms. Jumps to the end if motion is reduced. */
export function useRun(duration) {
  const [t, setT] = useState(0);
  const [state, setState] = useState("idle"); // idle | running | done
  const raf = useRef(0);

  const start = useCallback(() => {
    cancelAnimationFrame(raf.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(1);
      setState("done");
      return;
    }
    setState("running");
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / duration);
      setT(k);
      if (k < 1) raf.current = requestAnimationFrame(tick);
      else setState("done");
    };
    raf.current = requestAnimationFrame(tick);
  }, [duration]);

  const reset = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setT(0);
    setState("idle");
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return { t, state, start, reset };
}
