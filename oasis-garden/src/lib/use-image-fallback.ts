"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an optional image (e.g. a photo the team hasn't uploaded yet)
 * failed to load, so callers can show a placeholder instead.
 *
 * Also catches images that fail before React hydrates, when `onError` never fires.
 */
export function useImageFallback() {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      queueMicrotask(() => setFailed(true));
    }
  }, []);

  return { failed, imgRef, onError: () => setFailed(true) };
}
