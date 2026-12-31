import { useCallback } from "react";

/**
 * Generates a subtle, strictly non-musical soft notification pulse
 * using the Web Audio API (no chords, melodies, chimes, or bundled audio files).
 */
export function useNotificationTone() {
  const playTone = useCallback((kind: "start" | "end") => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = "lowpass";
      filter.frequency.value = 600;

      // Very short neutral pulse (distinct pitch for start vs end)
      osc.type = "sine";
      osc.frequency.setValueAtTime(kind === "start" ? 240 : 320, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.16);
      osc.onended = () => {
        ctx.close().catch(() => {});
      };
    } catch {
      // Ignore audio errors on restricted environments
    }
  }, []);

  return { playTone };
}
