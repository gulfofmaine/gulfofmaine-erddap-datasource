// Jest setup provided by Grafana scaffolding
import './.config/jest-setup';

// The scaffolded setup stubs getContext() with a no-op, but @grafana/ui's
// Combobox measures text through a real 2D context to size its dropdown.
HTMLCanvasElement.prototype.getContext = () => ({
  measureText: (text) => ({ width: String(text).length * 8 }),
});

// Combobox's floating dropdown observes its own size and scroll position;
// jsdom implements neither observer.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

global.ResizeObserver = global.ResizeObserver ?? NoopObserver;
global.IntersectionObserver = global.IntersectionObserver ?? NoopObserver;

// Combobox virtualizes its option list, which needs a non-zero element height.
// @tanstack/virtual-core 3.15+ (used by @grafana/ui 13.4) reads the scroll
// viewport from clientHeight/clientWidth; older versions used offsetHeight.
// Without a non-zero viewport the virtualizer renders no options at all.
for (const [prop, value] of [
  ['offsetHeight', 300],
  ['clientHeight', 300],
  ['clientWidth', 300],
]) {
  Object.defineProperty(HTMLElement.prototype, prop, { configurable: true, value });
}
