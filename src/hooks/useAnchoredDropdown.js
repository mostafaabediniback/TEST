import { useLayoutEffect } from "react";

const GAP = 4;
const EDGE = 8;
const PREFERRED_HEIGHT = 380;

// Keep the popup out of document flow even on its first render.
export function getAnchoredDropdownGeometry(rect, viewportWidth, viewportHeight) {
  const width = Math.max(0, Math.min(rect.width, viewportWidth - EDGE * 2));
  const left = Math.max(EDGE, Math.min(rect.left, viewportWidth - width - EDGE));
  const below = Math.max(0, viewportHeight - rect.bottom - GAP - EDGE);
  const above = Math.max(0, rect.top - GAP - EDGE);
  const opensAbove = below < PREFERRED_HEIGHT && above > below;
  const maxHeight = Math.min(PREFERRED_HEIGHT, opensAbove ? above : below);
  return {
    width,
    left,
    top: opensAbove ? null : rect.bottom + GAP,
    bottom: opensAbove ? viewportHeight - rect.top + GAP : null,
    maxHeight,
  };
}

export function useAnchoredDropdown({ open, setOpen, anchorRef, menuRef, searchRef }) {
  useLayoutEffect(() => {
    if (!open) return;
    const anchor = anchorRef.current;
    const menu = menuRef.current;
    if (!anchor || !menu) return;

    function positionMenu(event) {
      // Scrolling the options should not recalculate the popup.
      if (event?.target instanceof Node && menu.contains(event.target)) return;
      const rect = anchor.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight;
      const geometry = getAnchoredDropdownGeometry(rect, viewportWidth, viewportHeight);

      Object.assign(menu.style, {
        position: "fixed",
        boxSizing: "border-box",
        width: geometry.width + "px",
        left: geometry.left + "px",
        top: geometry.top == null ? "auto" : geometry.top + "px",
        bottom: geometry.bottom == null ? "auto" : geometry.bottom + "px",
        maxHeight: geometry.maxHeight + "px",
        visibility: rect.bottom <= 0 || rect.top >= viewportHeight || geometry.maxHeight <= 0
          ? "hidden"
          : "visible",
        direction: getComputedStyle(anchor).direction,
      });
    }

    function closeOnOutsideClick(event) {
      if (!anchor.contains(event.target) && !menu.contains(event.target)) {
        setOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key !== "Escape" || !menu.contains(event.target)) return;
      event.preventDefault();
      setOpen(false);
      anchor.querySelector("button")?.focus({ preventScroll: true });
    }

    positionMenu();
    searchRef.current?.focus({ preventScroll: true });

    window.addEventListener("resize", positionMenu);
    window.addEventListener("scroll", positionMenu, true);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    menu.addEventListener("keydown", closeOnEscape);

    const observer = new ResizeObserver(() => positionMenu());
    observer.observe(anchor);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", positionMenu);
      window.removeEventListener("scroll", positionMenu, true);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      menu.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, setOpen, anchorRef, menuRef, searchRef]);
}
