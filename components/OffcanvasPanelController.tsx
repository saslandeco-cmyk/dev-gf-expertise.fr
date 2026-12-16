"use client";

import { useEffect } from "react";

// Reimplements the Blocksy theme's panel open/close JS (off-canvas mobile
// menu, etc.), which never shipped on these migrated pages (see commit
// "Strip dead WordPress script/meta cruft from every migrated page") - the
// CSS it drives is untouched, this just toggles the same attributes/classes
// the original script did:
//   - body[data-panel] (any value) makes `.ct-panel.active` visible
//   - body[data-panel*="in"] plus the panel's own `.active` class slides it
//     into view and fades it in (see app/globals.css-adjacent theme CSS,
//     selector `[data-panel*=in] [data-behaviour*=side].active .ct-panel-inner`)
//   - removing `inert` makes the panel focusable/visible to assistive tech
// Closing reverses it after the 250ms CSS transition the theme already
// defines, so nothing here controls timing/animation - only state.
export default function OffcanvasPanelController() {
  useEffect(() => {
    function openPanel(panel: HTMLElement) {
      document.body.setAttribute("data-panel", "in");
      panel.classList.add("active");
      panel.removeAttribute("inert");
    }

    function closePanel(panel: HTMLElement) {
      document.body.setAttribute("data-panel", "out");
      panel.setAttribute("inert", "");
      window.setTimeout(() => {
        panel.classList.remove("active");
        document.body.removeAttribute("data-panel");
      }, 250);
    }

    function activePanel(): HTMLElement | null {
      return document.querySelector<HTMLElement>(".ct-panel.active");
    }

    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement;

      const trigger = target.closest<HTMLElement>("[data-toggle-panel]");
      if (trigger) {
        const selector = trigger.getAttribute("data-toggle-panel");
        const panel = selector ? document.querySelector<HTMLElement>(selector) : null;
        if (panel) {
          e.preventDefault();
          if (panel.classList.contains("active")) closePanel(panel);
          else openPanel(panel);
        }
        return;
      }

      if (target.closest(".ct-toggle-close")) {
        const panel = target.closest<HTMLElement>(".ct-panel");
        if (panel) closePanel(panel);
        return;
      }

      // Click on the panel's backdrop (the fixed overlay itself, not its
      // sliding inner content) closes it too.
      if (target.classList.contains("ct-panel") && target.classList.contains("active")) {
        closePanel(target);
      }
    }

    function onKeydown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      const panel = activePanel();
      if (panel) closePanel(panel);
    }

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeydown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeydown);
    };
  }, []);

  return null;
}
