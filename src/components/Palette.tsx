"use client";

import { useEffect } from "react";

/**
 * Preview of the "coloured tiles" design variant, for comparison (02.12).
 * `?palette=color` turns it on, `?palette=one` back off; the choice is kept for the tab.
 */
export function Palette() {
  useEffect(() => {
    let v: string | null = null;
    try {
      v = new URLSearchParams(location.search).get("palette");
      if (v) sessionStorage.setItem("palette", v);
      else v = sessionStorage.getItem("palette");
    } catch {
      /* storage blocked: the URL alone decides */
    }
    if (v === "color") document.documentElement.dataset.palette = "color";
    else delete document.documentElement.dataset.palette;
  }, []);
  return null;
}
