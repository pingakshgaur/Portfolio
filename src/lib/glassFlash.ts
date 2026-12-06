/**
 * Triggers the silky water-blue glass accent wash (`.glass-blue-flash`) on a target
 * section once smooth scrolling comes to a complete stop (`scrollend` + idle fallback).
 * Shared by both the mobile bottom dock and the PC floating top panel.
 */
export function scheduleGlassBlueFlash(sectionId: string): () => void {
  let fired = false;
  let idleTimer = 0;
  let endTimer = 0;

  const detachScrollListeners = () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("scrollend", onScrollEnd);
  };

  const runFlash = () => {
    if (fired) return;
    fired = true;
    window.clearTimeout(idleTimer);
    detachScrollListeners();

    const target = document.getElementById(sectionId);
    if (!target) return;
    target.classList.remove("glass-blue-flash");
    void target.offsetWidth; // Force reflow so re-clicking same section replays cleanly
    target.classList.add("glass-blue-flash");

    endTimer = window.setTimeout(() => {
      target.classList.remove("glass-blue-flash");
    }, 1250);
  };

  const onScroll = () => {
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(runFlash, 110);
  };

  const onScrollEnd = () => {
    runFlash();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scrollend", onScrollEnd, { once: true });

  // If already at the target section (no scroll events fire), trigger right after brief settle
  idleTimer = window.setTimeout(runFlash, 180);

  return () => {
    window.clearTimeout(idleTimer);
    window.clearTimeout(endTimer);
    detachScrollListeners();
  };
}
