const assert = require("node:assert/strict");
const { getEventListeners } = require("node:events");
const test = require("node:test");
const { compile } = require("./load.cjs");

const loadDots = compile("src/components/DotField.tsx");

// Drive the canvas effect with a manual frame clock, independent of wall time.
function mount(t, reduced = false) {
  const section = new EventTarget();
  const media = Object.assign(new EventTarget(), { matches: reduced });
  const document = Object.assign(new EventTarget(), {
    hidden: false, documentElement: { dataset: { theme: "dark" } },
  });
  const frames = new Map();
  let effect, intersection, frameId = 0, now = 0, draws = 0, peak = 0;
  const context = {
    clearRect() { peak = 0; },
    arc(x, y, radius) {
      draws++;
      if (Math.hypot(x - 400, y - 200) < 90) peak = Math.max(peak, radius);
    },
    setTransform() {}, beginPath() {}, fill() {},
  };
  const canvas = {
    closest: () => section,
    getContext: () => context,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 800, height: 400 }),
  };
  const mocks = {
    react: { useRef: () => ({ current: canvas }), useEffect: (fn) => { effect = fn; } },
    "react/jsx-runtime": { jsx: () => null },
  };
  class Observer {
    observe() {}
    disconnect() {}
  }
  const { default: DotField } = loadDots({
    require: (id) => mocks[id],
    document,
    window: Object.assign(new EventTarget(), { matchMedia: () => media }),
    ResizeObserver: Observer,
    MutationObserver: Observer,
    IntersectionObserver: class extends Observer {
      constructor(fn) { super(); intersection = fn; }
    },
    requestAnimationFrame(fn) { frames.set(++frameId, fn); return frameId; },
    cancelAnimationFrame(id) { frames.delete(id); },
  });
  DotField();
  const dispose = effect();
  t.after(() => {
    dispose();
    assert.equal(frames.size, 0);
    assert.equal(getEventListeners(media, "change").length, 0);
    assert.equal(getEventListeners(section, "pointermove").length, 0);
    assert.equal(getEventListeners(document, "visibilitychange").length, 0);
  });
  const visible = (isIntersecting) => intersection([{ isIntersecting }]);
  visible(true);
  return {
    visible,
    hidden(value) { document.hidden = value; document.dispatchEvent(new Event("visibilitychange")); },
    reduced(value) { media.matches = value; media.dispatchEvent(new Event("change")); },
    move() { section.dispatchEvent(Object.assign(new Event("pointermove"), { clientX: 400, clientY: 200 })); },
    leave() { section.dispatchEvent(new Event("pointerleave")); },
    tick(count = 8) {
      for (let i = 0; i < count; i++) {
        now += 1000 / 60;
        const callbacks = [...frames.values()];
        frames.clear();
        for (const callback of callbacks) callback(now);
      }
      return peak;
    },
    get draws() { return draws; },
    get pending() { return frames.size; },
  };
}

test("dots near the pointer enlarge and settle after it leaves", (t) => {
  const dots = mount(t);
  const idle = dots.tick();
  assert.ok(idle > 0);
  dots.move();
  const hover = dots.tick(25);
  assert.ok(hover > idle * 1.5);
  dots.leave();
  assert.ok(dots.tick(100) < hover * 0.8);
});

test("reduced motion prevents animation even on pointer input", (t) => {
  const dots = mount(t, true);
  dots.move();
  dots.tick();
  assert.equal(dots.draws, 0);
  assert.equal(dots.pending, 0);
});

test("animation only resumes when visible, in the active tab and motion is allowed", (t) => {
  const dots = mount(t);
  dots.tick();
  const before = dots.draws;
  assert.ok(before > 0);
  dots.visible(false);
  assert.equal(dots.pending, 0);
  dots.hidden(true);
  dots.visible(true);
  assert.equal(dots.pending, 0);
  dots.reduced(true);
  dots.hidden(false);
  dots.tick();
  assert.equal(dots.pending, 0);
  assert.equal(dots.draws, before);
  dots.reduced(false);
  dots.tick();
  assert.equal(dots.pending, 1);
  assert.ok(dots.draws > before);
});

test("idle animation stops and pointer input wakes it again", (t) => {
  const dots = mount(t);
  dots.tick(280);
  assert.equal(dots.pending, 0);
  const before = dots.draws;
  dots.move();
  assert.equal(dots.pending, 1);
  dots.tick();
  assert.ok(dots.draws > before);
});
