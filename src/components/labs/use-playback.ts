"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * A playhead that runs from 0 to 1 once and stops. It never starts on its own,
 * so nothing moves until the reader asks for it.
 */
export function usePlayback(seconds: number, initial = 1) {
  const [progress, setProgress] = useState(initial);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let previous: number | undefined;
    const tick = (now: number) => {
      // A background tab stops the frames; don't jump ahead when it returns.
      const elapsed = previous === undefined ? 0 : Math.min(now - previous, 100) / 1000;
      previous = now;
      setProgress((value) => Math.min(1, value + elapsed / seconds));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, seconds]);

  // Reaching the end stops the loop.
  if (playing && progress >= 1) setPlaying(false);

  const toggle = useCallback(() => {
    if (!playing && progress >= 1) setProgress(0);
    setPlaying(!playing);
  }, [playing, progress]);

  const seek = useCallback((value: number) => {
    setPlaying(false);
    setProgress(value);
  }, []);

  return { progress, playing, toggle, seek };
}

export type Playback = ReturnType<typeof usePlayback>;
