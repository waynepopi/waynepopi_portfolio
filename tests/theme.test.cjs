const assert = require("node:assert/strict");
const { getEventListeners } = require("node:events");
const test = require("node:test");
const { runInNewContext } = require("node:vm");
const { compile, read } = require("./load.cjs");

const loadTheme = compile("src/lib/theme.ts");
const bootstrap = [...read("index.html").matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .find(([, code]) => code.includes("wp-theme"))?.[1];
assert.ok(bootstrap, "Missing first-paint theme script in index.html");

for (const saved of [null, "light", "dark", "invalid", "blocked"]) {
  for (const dark of [false, true]) {
    test(`theme with ${saved ?? "no"} preference and a ${dark ? "dark" : "light"} browser`, () => {
      const browser = Object.assign(new EventTarget(), { matches: dark });
      const dataset = {};
      const meta = { setAttribute(key, value) { this[key] = value; } };
      const storage = new Map([["wp-theme", saved]]);
      function access() {
        if (saved === "blocked") throw new Error("Storage disabled");
        return storage;
      }
      const matchMedia = () => browser;
      const globals = {
        window: { matchMedia }, matchMedia,
        document: { documentElement: { dataset }, querySelector: () => meta },
        localStorage: {
          getItem: (key) => access().get(key) ?? null,
          setItem: (key, value) => access().set(key, value),
          removeItem: (key) => access().delete(key),
        },
      };
      function check(mode) {
        const system = browser.matches ? "dark" : "light";
        const theme = mode === "system" ? system : mode;
        assert.equal(dataset.appearance, mode);
        assert.equal(dataset.theme, theme);
        assert.equal(meta.content, theme === "light" ? "#f8f7f3" : "#101011");
      }

      const initial = ["light", "dark"].includes(saved) ? saved : "system";
      runInNewContext(bootstrap, globals);
      check(initial);
      const { followBrowserTheme, setAppearance } = loadTheme(globals);
      const stop = followBrowserTheme();
      function checkAcrossBrowserChange(mode) {
        check(mode);
        browser.matches = !browser.matches;
        browser.dispatchEvent(new Event("change"));
        check(mode);
      }
      checkAcrossBrowserChange(initial);
      for (const mode of ["light", "dark", "system"]) {
        setAppearance(mode);
        checkAcrossBrowserChange(mode);
        if (saved !== "blocked") {
          assert.equal(storage.get("wp-theme"), mode === "system" ? undefined : mode);
        }
      }
      stop();
      assert.equal(getEventListeners(browser, "change").length, 0);
    });
  }
}
