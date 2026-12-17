import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

function loadPluginInternals(language = "en") {
  const code = readFileSync("main.js", "utf8");
  const notices = [];
  const registeredViews = [];
  const ribbonIcons = [];
  const commands = [];

  class ItemView {
    constructor(leaf) {
      this.leaf = leaf;
    }
  }
  class Notice {
    constructor(message) {
      this.message = message;
      notices.push(message);
    }
  }
  class Plugin {
    constructor() {
      this.manifest = { id: "before-the-ink-dries" };
      this.app = {
        workspace: {
          getLeavesOfType: () => [],
          getLeaf: () => ({ setViewState: async () => {} }),
          revealLeaf: async () => {},
        },
      };
    }
    async loadData() {
      return null;
    }
    async saveData() {}
    registerView(type, creator) {
      registeredViews.push({ type, creator });
    }
    addRibbonIcon(icon, title, callback) {
      ribbonIcons.push({ icon, title, callback });
    }
    addCommand(command) {
      commands.push(command);
    }
  }

  const moduleObj = { exports: {} };
  const context = {
    require(id) {
      if (id === "obsidian") {
        return {
          ItemView,
          Notice,
          Plugin,
          getLanguage: () => language,
        };
      }
      throw new Error(`Unexpected require: ${id}`);
    },
    module: moduleObj,
    exports: moduleObj.exports,
    console,
    navigator: { language },
  };
  context.globalThis = context;

  vm.runInNewContext(
    `${code}\n;globalThis.__testExports = { STORIES, TEXT, badClues, shuffledOrder, restoreGame, preferredLanguage, sameOrder };`,
    context,
    { filename: "main.js" }
  );

  return {
    PluginClass: moduleObj.exports.default || moduleObj.exports,
    ...context.__testExports,
    notices,
    registeredViews,
    ribbonIcons,
    commands,
  };
}

function* permutations(items) {
  if (items.length <= 1) {
    yield [...items];
    return;
  }
  for (let i = 0; i < items.length; i++) {
    const head = items[i];
    const rest = [...items.slice(0, i), ...items.slice(i + 1)];
    for (const tail of permutations(rest)) {
      yield [head, ...tail];
    }
  }
}

test("manifest, package, and versions stay aligned", () => {
  const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const versions = JSON.parse(readFileSync("versions.json", "utf8"));

  assert.equal(manifest.id, "before-the-ink-dries");
  assert.equal(manifest.name, "Before the Ink Dries");
  assert.equal(manifest.version, pkg.version);
  assert.equal(manifest.minAppVersion, "1.8.7");
  assert.equal(versions[manifest.version], manifest.minAppVersion);
  assert.equal(manifest.isDesktopOnly, false);
});

test("built main.js exports the plugin class cleanly", () => {
  const { PluginClass } = loadPluginInternals("en");
  assert.equal(typeof PluginClass, "function");
  assert.equal(existsSync("src/main.js"), true);
  assert.equal(existsSync("main.js"), true);
});

test("every episode has a unique solution across all 864 permutations", () => {
  const { STORIES, badClues, sameOrder } = loadPluginInternals("ja");
  assert.equal(STORIES.length, 3);

  let totalChecked = 0;
  for (const story of STORIES) {
    const ids = story.cards.map((card) => card.id);
    const validOrders = [];
    for (const order of permutations(ids)) {
      totalChecked++;
      if (badClues(story, order).length === 0) {
        validOrders.push(order);
      }
    }
    assert.equal(
      validOrders.length,
      1,
      `Episode ${story.id} should have exactly one valid order`
    );
    assert.equal(sameOrder(validOrders[0], story.solution), true);
  }
  assert.equal(totalChecked, 24 + 120 + 720);
});

test("shuffledOrder avoids the solution and restoreGame validates saved state", () => {
  const { STORIES, shuffledOrder, restoreGame, sameOrder } = loadPluginInternals("ja");
  for (const story of STORIES) {
    for (let i = 0; i < 10; i++) {
      const order = shuffledOrder(story);
      assert.equal(order.length, story.cards.length);
      assert.equal(sameOrder(order, story.solution), false);
    }
  }

  const fallback = restoreGame({ language: "fr", storyId: "unknown", progress: { "last-pudding": { order: ["bad"], solved: true, reply: 99 } } });
  assert.equal(fallback.language, "ja");
  assert.equal(fallback.storyId, STORIES[0].id);
  assert.deepEqual(Object.keys(fallback.progress), []);

  const validSaved = restoreGame({
    language: "en",
    storyId: "count-of-four",
    progress: {
      "last-pudding": {
        order: STORIES[0].solution,
        solved: true,
        reply: 1,
      },
    },
  });
  assert.equal(validSaved.language, "en");
  assert.equal(validSaved.storyId, "count-of-four");
  assert.equal(validSaved.progress["last-pudding"].solved, true);
  assert.equal(validSaved.progress["last-pudding"].reply, 1);
});

test("plugin onload registers view, ribbon icon, and command", async () => {
  const { PluginClass, registeredViews, ribbonIcons, commands } = loadPluginInternals("en");
  const plugin = new PluginClass();
  await plugin.onload();

  assert.equal(registeredViews.length, 1);
  assert.equal(registeredViews[0].type, "before-the-ink-dries-desk");
  assert.equal(ribbonIcons.length, 1);
  assert.equal(ribbonIcons[0].icon, "mail-open");
  assert.equal(commands.length, 1);
  assert.equal(commands[0].id, "open-story-desk");
});

test("static review checks pass for JS, CSS, and README", () => {
  const mainJs = readFileSync("main.js", "utf8");
  const stylesCss = readFileSync("styles.css", "utf8");
  const readme = readFileSync("README.md", "utf8");

  for (const forbidden of [/\bfetch\s*\(/, /\bXMLHttpRequest\b/, /\brequestUrl\b/, /\bWebSocket\b/, /\binnerHTML\b/, /\bouterHTML\b/, /\beval\s*\(/, /\bnew Function\b/]) {
    assert.equal(forbidden.test(mainJs), false, `Unexpected pattern ${forbidden} in main.js`);
  }
  assert.equal(/\bclip-path\b/.test(stylesCss), false, "styles.css must not use clip-path");
  assert.equal(/\bui-(sans-serif|serif|monospace|rounded)\b/.test(stylesCss), false, "styles.css must not use extended system font keywords");
  assert.equal(readme.includes("docs/screenshot.png"), true);
  assert.equal(existsSync("docs/screenshot.png"), true);
});
