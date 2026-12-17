var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.js
var main_exports = {};
__export(main_exports, {
  default: () => main_default
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var VIEW_TYPE = "before-the-ink-dries-desk";
var TEXT = {
  ja: {
    title: "\u4E7E\u304F\u524D\u306E\u624B\u7D19",
    description: "\u3070\u3089\u3070\u3089\u306E\u30E1\u30E2\u3092\u4E26\u3079\u76F4\u3057\u3066\u3001\u3042\u306E\u65E5\u306E\u7D9A\u304D\u3092\u8AAD\u3082\u3046\u3002",
    language: "\u8A00\u8A9E",
    stories: "\u30A8\u30D4\u30BD\u30FC\u30C9",
    completed: "\u8AAD\u4E86",
    clues: "\u624B\u304C\u304B\u308A",
    cards: "\u30E1\u30E2\u3092\u4E26\u3079\u308B",
    instructions: "\u77E2\u5370\u3067\u3001\u65E9\u3044\u51FA\u6765\u4E8B\u304B\u3089\u9806\u306B\u4E26\u3079\u3066\u304F\u3060\u3055\u3044\u3002\u30E1\u30E2\u306E\u8A18\u53F7\u306F\u624B\u304C\u304B\u308A\u306E\u53C2\u7167\u306B\u4F7F\u3044\u307E\u3059\u3002",
    hint: "\u30D2\u30F3\u30C8\u3092\u3072\u3068\u3064",
    check: "\u4E26\u3073\u3092\u78BA\u304B\u3081\u308B",
    undo: "\u3072\u3068\u3064\u623B\u3059",
    replay: "\u3082\u3046\u4E00\u5EA6\u904A\u3076",
    ending: "\u305D\u306E\u5F8C",
    replyPrompt: "\u3042\u306A\u305F\u306A\u3089\u3001\u3069\u3093\u306A\u8FD4\u4E8B\u3092\u6B8B\u3057\u307E\u3059\u304B\uFF1F",
    next: "\u6B21\u306E\u30A8\u30D4\u30BD\u30FC\u30C9\u3078",
    hintText: (clue) => `\u3053\u3053\u3092\u898B\u76F4\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002 ${clue}`,
    ready: "\u624B\u304C\u304B\u308A\u306F\u3059\u3079\u3066\u3064\u306A\u304C\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u4E26\u3073\u3092\u78BA\u304B\u3081\u308B\u300D\u3067\u7D9A\u304D\u3092\u958B\u3051\u307E\u3059\u3002",
    mismatch: (count) => `\u624B\u304C\u304B\u308A\u3068\u5408\u308F\u306A\u3044\u7B87\u6240\u304C${count}\u4EF6\u3042\u308A\u307E\u3059\u3002\u6C17\u306B\u306A\u308B\u30E1\u30E2\u304B\u3089\u898B\u76F4\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002`,
    solved: "\u3059\u3079\u3066\u306E\u624B\u304C\u304B\u308A\u304C\u3064\u306A\u304C\u308A\u307E\u3057\u305F\u3002",
    up: (mark) => `\u30E1\u30E2 ${mark} \u3092\u524D\u3078`,
    down: (mark) => `\u30E1\u30E2 ${mark} \u3092\u5F8C\u308D\u3078`,
    moved: (mark, position, total) => `\u30E1\u30E2 ${mark} \u3092 ${total} \u679A\u4E2D ${position} \u756A\u76EE\u306B\u79FB\u52D5\u3057\u307E\u3057\u305F\u3002`,
    undone: "\u3072\u3068\u3064\u524D\u306E\u4E26\u3073\u306B\u623B\u3057\u307E\u3057\u305F\u3002",
    readError: "\u524D\u56DE\u306E\u9032\u307F\u5177\u5408\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    writeError: "\u9032\u307F\u5177\u5408\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3053\u306E\u30BF\u30D6\u3067\u306F\u7D9A\u3051\u3066\u904A\u3079\u307E\u3059\u3002",
    openError: "\u624B\u7D19\u306E\u673A\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
  },
  en: {
    title: "Before the Ink Dries",
    description: "Put the scattered notes back in order and read what happened next.",
    language: "Language",
    stories: "Episodes",
    completed: "Finished",
    clues: "Clues",
    cards: "Arrange the notes",
    instructions: "Use the arrows to put the earliest events first. The letters identify notes in the clues.",
    hint: "Give me a hint",
    check: "Check the order",
    undo: "Undo move",
    replay: "Play again",
    ending: "What happened next",
    replyPrompt: "What reply would you leave?",
    next: "Next episode",
    hintText: (clue) => `Take another look here. ${clue}`,
    ready: "Every clue fits. Check the order to read what happened next.",
    mismatch: (count) => count === 1 ? "One clue still needs a look." : `${count} clues still need a look.`,
    solved: "All the clues fit.",
    up: (mark) => `Move note ${mark} earlier`,
    down: (mark) => `Move note ${mark} later`,
    moved: (mark, position, total) => `Note ${mark} is now ${position} of ${total}.`,
    undone: "Restored the previous order.",
    readError: "Could not load your previous progress.",
    writeError: "Could not save your progress. You can keep playing in this tab.",
    openError: "Could not open the story desk."
  }
};
function preferredLanguage() {
  const language = typeof import_obsidian.getLanguage === "function" ? (0, import_obsidian.getLanguage)() : navigator.language;
  return /^ja(?:-|$)/i.test(language) ? "ja" : "en";
}
function sameOrder(a, b) {
  return a.length === b.length && a.every((id, index) => id === b[index]);
}
function shuffledOrder(story, previous) {
  const order = story.cards.map((card) => card.id);
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  while (sameOrder(order, story.solution) || previous && sameOrder(order, previous)) {
    order.push(order.shift());
  }
  return order;
}
function badClues(story, order) {
  const positions = new Map(order.map((id, index) => [id, index]));
  return story.clues.filter(({ from, to, kind }) => {
    const distance = positions.get(to) - positions.get(from);
    return kind === "adjacent" ? distance !== 1 : distance <= 0;
  });
}
function restoreGame(saved) {
  const game = {
    language: saved?.language === "ja" || saved?.language === "en" ? saved.language : preferredLanguage(),
    storyId: STORIES.some((story) => story.id === saved?.storyId) ? saved.storyId : STORIES[0].id,
    progress: {}
  };
  for (const story of STORIES) {
    const record = saved?.progress?.[story.id];
    const cardIds = new Set(story.cards.map((card) => card.id));
    const order = record?.order;
    if (!Array.isArray(order) || order.length !== cardIds.size || new Set(order).size !== cardIds.size || order.some((id) => !cardIds.has(id))) {
      continue;
    }
    const solved = record.solved === true && sameOrder(order, story.solution);
    const reply = solved && Number.isInteger(record.reply) && story.replies[record.reply] ? record.reply : null;
    game.progress[story.id] = { order: [...order], solved, reply };
  }
  return game;
}
function make(parent, tag, className, text) {
  return parent.createEl(tag, { cls: className, text });
}
function button(parent, className, label, focusKey, handler) {
  const element = make(parent, "button", className, label);
  element.type = "button";
  element.dataset.focus = focusKey;
  element.addEventListener("click", handler);
  return element;
}
var StoryDesk = class _StoryDesk extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return TEXT[this.plugin.game.language].title;
  }
  getIcon() {
    return "mail-open";
  }
  async onOpen() {
    this.contentEl.addClass("inkdries-game");
    this.announcement = make(this.contentEl, "p", "inkdries-announcement");
    this.announcement.setAttribute("role", "status");
    this.announcement.setAttribute("aria-atomic", "true");
    this.shell = make(this.contentEl, "div", "inkdries-shell");
    this.render();
  }
  async onClose() {
    this.contentEl.removeClass("inkdries-game");
    this.contentEl.empty();
    this.shell = null;
    this.announcement = null;
  }
  render(focusKey, message = "", tone = "neutral", guidedClue = null, scrollToFocus = false) {
    if (!this.shell) return;
    const { game } = this.plugin;
    const lang = game.language;
    const t = TEXT[lang];
    const storyIndex = STORIES.findIndex((story2) => story2.id === game.storyId);
    const story = STORIES[storyIndex];
    const record = this.plugin.getProgress(story);
    const marks = new Map(story.cards.map((card, index) => [card.id, String.fromCharCode(65 + index)]));
    const key = focusKey || this.shell.ownerDocument.activeElement?.dataset.focus;
    this.contentEl.lang = lang;
    this.shell.empty();
    const header = make(this.shell, "header", "inkdries-header");
    const brand = make(header, "div", "inkdries-brand");
    make(brand, "h1", "inkdries-title", t.title);
    make(brand, "p", "inkdries-description", t.description);
    const language = make(header, "label", "inkdries-language");
    make(language, "span", void 0, t.language);
    const select = make(language, "select", "dropdown");
    select.dataset.focus = "language";
    for (const [value, label] of [["ja", "\u65E5\u672C\u8A9E"], ["en", "English"]]) {
      make(select, "option", void 0, label).value = value;
    }
    select.value = lang;
    select.addEventListener("change", () => {
      game.language = select.value;
      this.update("language");
    });
    const nav = make(this.shell, "nav", "inkdries-stories");
    nav.setAttribute("aria-label", t.stories);
    for (const episode of STORIES) {
      const tab = button(nav, "inkdries-story", "", `story-${episode.id}`, () => this.openStory(episode));
      make(tab, "span", "inkdries-story-title", episode.title[lang]);
      if (episode.id === story.id) tab.setAttribute("aria-current", "true");
      if (game.progress[episode.id]?.solved) {
        make(tab, "span", "inkdries-story-done", "\u2713").setAttribute("aria-label", t.completed);
      }
    }
    const scene = make(this.shell, "section", "inkdries-scene");
    const sceneTitle = make(scene, "h2", "inkdries-scene-title", story.title[lang]);
    sceneTitle.dataset.focus = "scene";
    sceneTitle.tabIndex = -1;
    make(scene, "p", "inkdries-premise", story.premise[lang]);
    const layout = make(this.shell, "div", "inkdries-layout");
    const clues = make(layout, "aside", "inkdries-clues");
    make(clues, "h3", void 0, t.clues);
    const list = make(clues, "ul", "inkdries-clue-list");
    for (const clue of story.clues) {
      const item = make(list, "li", "inkdries-clue");
      const references = [marks.get(clue.from), marks.get(clue.to)].sort().join(" \xB7 ");
      make(item, "span", "inkdries-clue-refs", references);
      make(item, "span", void 0, clue.text[lang]);
      if (guidedClue === clue) item.dataset.guided = "true";
    }
    if (!record.solved) {
      button(clues, "inkdries-hint", t.hint, "hint", () => {
        const clue = badClues(story, record.order)[0] || null;
        this.render("hint", clue ? t.hintText(clue.text[lang]) : t.ready, "neutral", clue);
      });
      if (focusKey === "hint" && message) make(clues, "p", "inkdries-hint-status", message);
    }
    const board = make(layout, "section", "inkdries-board");
    board.dataset.solved = String(record.solved);
    make(board, "h3", void 0, t.cards);
    if (!record.solved) make(board, "p", "inkdries-instructions", t.instructions);
    const cards = make(board, "ol", "inkdries-cards");
    cards.setAttribute("role", "list");
    for (const [index, id] of record.order.entries()) {
      const card = story.cards.find((item) => item.id === id);
      const mark = marks.get(id);
      const row = make(cards, "li", "inkdries-card");
      if (guidedClue && [guidedClue.from, guidedClue.to].includes(id)) row.dataset.guided = "true";
      make(row, "span", "inkdries-card-mark", mark);
      make(row, "p", "inkdries-card-text", card.text[lang]);
      if (record.solved) continue;
      const actions2 = make(row, "div", "inkdries-card-actions");
      for (const [direction, arrow, label] of [[-1, "\u2191", t.up(mark)], [1, "\u2193", t.down(mark)]]) {
        const move = button(actions2, "inkdries-move", arrow, `move-${id}-${direction}`, () => {
          this.moveCard(story, record, id, direction, mark, t);
        });
        move.disabled = index + direction < 0 || index + direction >= record.order.length;
        move.setAttribute("aria-label", label);
        move.title = label;
      }
    }
    const actions = make(board, "div", "inkdries-actions");
    if (record.solved) {
      button(actions, "inkdries-secondary", t.replay, "replay", () => {
        record.order = shuffledOrder(story, record.order);
        record.solved = false;
        record.reply = null;
        this.plugin.history.delete(story.id);
        this.update("scene", "", "neutral", true);
      });
    } else {
      button(actions, "inkdries-primary", t.check, "check", () => {
        const count = badClues(story, record.order).length;
        if (count) {
          this.render("check", t.mismatch(count), "error");
          return;
        }
        record.solved = true;
        this.plugin.history.delete(story.id);
        this.update("ending", t.solved, "success", true);
      });
      const undo = button(actions, "inkdries-secondary", t.undo, "undo", () => {
        const previous = this.plugin.history.get(story.id)?.pop();
        if (!previous) return;
        record.order = previous;
        this.update("undo", t.undone);
      });
      undo.disabled = !this.plugin.history.get(story.id)?.length;
    }
    if (message && focusKey !== "hint") {
      make(board, "p", "inkdries-status", message).dataset.tone = tone;
    }
    if (record.solved) {
      this.renderEnding(story, record, t, lang, STORIES[storyIndex + 1]);
    }
    if (key) {
      const controls = Array.from(this.shell.querySelectorAll("[data-focus]"));
      let target = controls.find((element) => element.dataset.focus === key && !element.disabled);
      if (!target && key === "undo") target = controls.find((element) => element.dataset.focus === "check");
      if (target) {
        target.focus({ preventScroll: true });
        if (scrollToFocus) target.scrollIntoView({ block: "nearest" });
      }
    }
    this.announce(message);
  }
  renderEnding(story, record, t, lang, nextStory) {
    const ending = make(this.shell, "section", "inkdries-ending");
    const heading = make(ending, "h3", void 0, t.ending);
    heading.dataset.focus = "ending";
    heading.tabIndex = -1;
    make(ending, "p", void 0, story.ending[lang]);
    const replies = make(ending, "fieldset", "inkdries-replies");
    make(replies, "legend", void 0, t.replyPrompt);
    for (const [index, choice] of story.replies.entries()) {
      const option = button(replies, "inkdries-reply-choice", choice.text[lang], `reply-${index}`, () => {
        record.reply = index;
        this.update(`reply-${index}`);
        this.announce(choice.reply[lang]);
      });
      option.setAttribute("aria-pressed", String(index === record.reply));
    }
    if (record.reply !== null) {
      make(ending, "p", "inkdries-reply", story.replies[record.reply].reply[lang]);
    }
    if (nextStory) {
      button(ending, "inkdries-secondary", t.next, "next", () => this.openStory(nextStory, true));
    }
  }
  openStory(story, fromEnding = false) {
    this.plugin.game.storyId = story.id;
    this.update(fromEnding ? "scene" : `story-${story.id}`, "", "neutral", fromEnding);
  }
  moveCard(story, record, id, direction, mark, t) {
    const index = record.order.indexOf(id);
    const next = index + direction;
    if (record.solved || next < 0 || next >= record.order.length) return;
    this.plugin.rememberOrder(story.id, record.order);
    [record.order[index], record.order[next]] = [record.order[next], record.order[index]];
    const repeatedMoveIsPossible = next + direction >= 0 && next + direction < record.order.length;
    const nextDirection = repeatedMoveIsPossible ? direction : -direction;
    this.update(`move-${id}-${nextDirection}`, "", "neutral", true);
    this.announce(t.moved(mark, next + 1, record.order.length));
  }
  update(focusKey, message, tone, scrollToFocus) {
    this.plugin.getProgress(STORIES.find((story) => story.id === this.plugin.game.storyId));
    this.plugin.persist();
    this.render(focusKey, message, tone, null, scrollToFocus);
    for (const { view } of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (view instanceof _StoryDesk && view !== this) view.render();
    }
  }
  announce(message) {
    if (this.announcement) this.announcement.setText(message);
  }
};
var BeforeTheInkDries = class extends import_obsidian.Plugin {
  async onload() {
    let saved;
    try {
      saved = await this.loadData();
    } catch (error) {
      console.error(`[${this.manifest.id}] loadData`, error);
      new import_obsidian.Notice(TEXT[preferredLanguage()].readError);
    }
    this.game = restoreGame(saved);
    this.history = /* @__PURE__ */ new Map();
    this.pendingSave = Promise.resolve();
    this.saveFailed = false;
    this.registerView(VIEW_TYPE, (leaf) => new StoryDesk(leaf, this));
    this.addRibbonIcon("mail-open", TEXT[this.game.language].title, () => this.openDesk());
    this.addCommand({
      id: "open-story-desk",
      name: "Open story desk",
      callback: () => this.openDesk()
    });
  }
  getProgress(story) {
    if (!this.game.progress[story.id]) {
      this.game.progress[story.id] = { order: shuffledOrder(story), solved: false, reply: null };
    }
    return this.game.progress[story.id];
  }
  rememberOrder(storyId, order) {
    const history = this.history.get(storyId) || [];
    history.push([...order]);
    if (history.length > 40) history.shift();
    this.history.set(storyId, history);
  }
  persist() {
    const snapshot = JSON.parse(JSON.stringify(this.game));
    this.pendingSave = this.pendingSave.then(async () => {
      try {
        await this.saveData(snapshot);
        this.saveFailed = false;
      } catch (error) {
        console.error(`[${this.manifest.id}] saveData`, error);
        if (!this.saveFailed) new import_obsidian.Notice(TEXT[this.game.language].writeError);
        this.saveFailed = true;
      }
    });
  }
  async openDesk() {
    if (this.openingDesk) return;
    this.openingDesk = true;
    const { workspace } = this.app;
    try {
      let [leaf] = workspace.getLeavesOfType(VIEW_TYPE);
      if (!leaf) {
        leaf = workspace.getLeaf("tab");
        await leaf.setViewState({ type: VIEW_TYPE, active: true });
      }
      await workspace.revealLeaf(leaf);
    } catch (error) {
      console.error(`[${this.manifest.id}] openDesk`, error);
      new import_obsidian.Notice(TEXT[this.game.language].openError);
    } finally {
      this.openingDesk = false;
    }
  }
};
var main_default = BeforeTheInkDries;
var STORIES = [
  {
    id: "last-pudding",
    title: { ja: "\u6700\u5F8C\u306E\u30D7\u30EA\u30F3", en: "The Last Pudding" },
    premise: {
      ja: "\u55AB\u8336\u5E97\u306E\u6700\u7D42\u55B6\u696D\u65E5\u3002\u6700\u5F8C\u306E\u5BA2\u3092\u898B\u9001\u3063\u305F\u5343\u590F\u306F\u3001\u9589\u5E97\u306E\u652F\u5EA6\u3092\u3057\u306A\u304C\u3089\u56DB\u679A\u306E\u30E1\u30E2\u3092\u66F8\u3044\u305F\u3002\u51B7\u8535\u5EAB\u306B\u306F\u30D7\u30EA\u30F3\u304C\u4E00\u3064\u6B8B\u3063\u3066\u3044\u308B\u3002",
      en: "It's the caf\xE9's last day. After seeing out the final customer, Chinatsu writes four scraps as she closes up. There's one custard pudding left in the fridge."
    },
    cards: [
      {
        id: "sticky-note",
        text: {
          ja: "\u3075\u305B\u3093\u3092\u4E00\u679A\u306F\u304C\u3057\u3066\u3001\u300C\u304A\u7236\u3055\u3093\u3078\u300D\u3068\u66F8\u3044\u305F\u3002\u3044\u3064\u3082\u306E\u300C\u5E97\u9577\u3078\u300D\u3058\u3083\u306A\u304F\u3066\u3002",
          en: "I peeled off a sticky note and wrote \u2018For Dad.\u2019 I usually write \u2018For the manager.\u2019"
        }
      },
      {
        id: "blackboard",
        text: {
          ja: "\u8868\u306E\u9ED2\u677F\u3092\u6D88\u3057\u305F\u3002\u300C\u307E\u305F\u660E\u65E5\u300D\u306E\u3068\u3053\u308D\u3060\u3051\u3001\u4E8C\u5EA6\u3053\u3059\u3063\u305F\u3002",
          en: "I wiped down the blackboard out front. \u2018See you tomorrow\u2019 took two passes."
        }
      },
      {
        id: "bell",
        text: {
          ja: "\u5165\u53E3\u306E\u30C1\u30E3\u30A4\u30E0\u304C\u9CF4\u3063\u305F\u3002\u632F\u308A\u5411\u304F\u524D\u306B\u3001\u300C\u307E\u3060\u3044\u3044\uFF1F\u300D\u3068\u58F0\u304C\u3057\u305F\u3002",
          en: "The bell over the door rang. Before I could turn around, someone asked, \u2018Am I too late?\u2019"
        }
      },
      {
        id: "spoon",
        text: {
          ja: "\u30D7\u30EA\u30F3\u3092\u51FA\u3057\u3066\u3001\u76BF\u306B\u30B9\u30D7\u30FC\u30F3\u3092\u7F6E\u3044\u305F\u3002\u304A\u7236\u3055\u3093\u306F\u4ECA\u65E5\u3082\u5473\u898B\u3092\u3057\u305F\u3063\u3066\u8A00\u3046\u3051\u3069\u3001\u305F\u3076\u3093\u3057\u3066\u306A\u3044\u3002",
          en: "I took out the pudding and put a spoon on the plate. Dad says he tasted a batch today. I doubt it."
        }
      }
    ],
    clues: [
      {
        from: "spoon",
        to: "sticky-note",
        kind: "adjacent",
        text: {
          ja: "\u30B9\u30D7\u30FC\u30F3\u3092\u7F6E\u3044\u305F\u76F4\u5F8C\u306B\u3001\u3075\u305B\u3093\u3092\u66F8\u3044\u305F\u3002",
          en: "Chinatsu wrote the sticky note immediately after setting out the spoon."
        }
      },
      {
        from: "blackboard",
        to: "sticky-note",
        kind: "before",
        text: {
          ja: "\u3075\u305B\u3093\u3092\u66F8\u3044\u305F\u6642\u306B\u306F\u3001\u9ED2\u677F\u306F\u3082\u3046\u6D88\u3057\u3066\u3042\u3063\u305F\u3002",
          en: "The blackboard had already been wiped when she wrote the sticky note."
        }
      },
      {
        from: "spoon",
        to: "bell",
        kind: "before",
        text: {
          ja: "\u30C1\u30E3\u30A4\u30E0\u304C\u9CF4\u3063\u305F\u6642\u306B\u306F\u3001\u30B9\u30D7\u30FC\u30F3\u306F\u3082\u3046\u76BF\u306B\u3042\u3063\u305F\u3002",
          en: "The spoon was already on the plate when the bell rang."
        }
      }
    ],
    solution: ["blackboard", "spoon", "sticky-note", "bell"],
    ending: {
      ja: "\u30C1\u30E3\u30A4\u30E0\u3092\u9CF4\u3089\u3057\u305F\u306E\u306F\u3001\u9ED2\u677F\u3092\u53D6\u308A\u8FBC\u307F\u306B\u51FA\u305F\u7236\u3060\u3063\u305F\u3002\u300C\u3069\u3046\u305E\u3001\u304A\u5BA2\u3055\u3093\u300D\u3068\u5343\u590F\u304C\u6905\u5B50\u3092\u5F15\u304F\u3068\u3001\u7236\u306F\u8170\u3092\u4E0B\u308D\u3057\u3066\u300C\u6CE8\u6587\u3057\u3066\u3082\u3044\u3044\u3067\u3059\u304B\u300D\u3068\u805E\u3044\u305F\u3002",
      en: "It was Dad. He'd gone out to bring in the blackboard. \u2018Right this way,\u2019 Chinatsu said, pulling out a chair. He sat down. \u2018May I order?\u2019"
    },
    replies: [
      {
        text: { ja: "\u300C\u30D7\u30EA\u30F3\u3001\u304A\u3072\u3068\u3064\u3067\u3059\u306D\u300D", en: "\u201COne pudding, then?\u201D" },
        reply: {
          ja: "\u300C\u3046\u3093\u3002\u30B9\u30D7\u30FC\u30F3\u306F\u4E8C\u672C\u3067\u300D\u3002\u5343\u590F\u306F\u4F7F\u3044\u304B\u3051\u306E\u4F1D\u7968\u3092\u3081\u304F\u3063\u3066\u3001\u7236\u306E\u6CE8\u6587\u3092\u66F8\u3044\u305F\u3002",
          en: "\u2018Yes. Two spoons, please.\u2019 Chinatsu turned to a fresh page in the order pad and wrote down her father's order."
        }
      },
      {
        text: { ja: "\u96A3\u306E\u6905\u5B50\u3092\u5F15\u3044\u3066\u5EA7\u308B", en: "Pull up the chair next to him" },
        reply: {
          ja: "\u7236\u306F\u76BF\u3092\u4E8C\u4EBA\u306E\u771F\u3093\u4E2D\u306B\u5BC4\u305B\u305F\u3002\u300C\u3053\u3053\u3001\u5EA7\u308B\u3068\u9ED2\u677F\u304C\u898B\u3048\u306A\u3044\u3093\u3060\u306A\u300D\u3002\u5343\u590F\u306F\u5F15\u304D\u51FA\u3057\u304B\u3089\u3082\u3046\u4E00\u672C\u30B9\u30D7\u30FC\u30F3\u3092\u53D6\u3063\u305F\u3002",
          en: "He slid the plate between them. \u2018Huh. You can't see the blackboard from here.\u2019 Chinatsu reached into the drawer for another spoon."
        }
      }
    ]
  },
  {
    id: "count-of-four",
    title: { ja: "\u56DB\u3064\u6570\u3048\u305F\u3089", en: "On the Count of Four" },
    premise: {
      ja: "\u753A\u5185\u306E\u767A\u8868\u4F1A\u3002\u7DF4\u7FD2\u3067\u306F\u6B4C\u3048\u308B\u306E\u306B\u3001\u5BA2\u5E2D\u306B\u4EBA\u304C\u5165\u308B\u3068\u5B8F\u3055\u3093\u306F\u6025\u306B\u9ED9\u308B\u3002\u53D7\u4ED8\u306E\u76F4\u306F\u3001\u958B\u6F14\u524D\u306B\u4E00\u4EBA\u3060\u3051\u306E\u5BA2\u5E2D\u3092\u4F5C\u308B\u3053\u3068\u306B\u3057\u305F\u3002",
      en: "Hiroshi can sing in rehearsal, but at the neighborhood recital he goes quiet as soon as the audience files in. Nao, who minds the door, sets up an audience of one before the show."
    },
    cards: [
      {
        id: "count",
        text: {
          ja: "\u6905\u5B50\u306B\u5EA7\u3063\u3066\u300C\u3044\u3061\u3001\u306B\u3001\u3055\u3093\u300D\u3068\u6570\u3048\u305F\u3002\u4E09\u3067\u5165\u308B\u7D04\u675F\u306A\u306E\u306B\u3001\u5B8F\u3055\u3093\u306F\u56DB\u307E\u3067\u5F85\u3063\u305F\u3002",
          en: "From the chair, I counted, \u2018One, two, three.\u2019 Hiroshi was meant to come in on three. He waited for four."
        }
      },
      {
        id: "sign",
        text: {
          ja: "\u5165\u53E3\u306B\u300C\u307E\u3082\u306A\u304F\u958B\u6F14\u300D\u306E\u672D\u3092\u51FA\u3057\u305F\u3002\u5B8F\u3055\u3093\u306B\u300C\u88CF\u8FD4\u3057\u306B\u3057\u305F\u3089\u5BB6\u306B\u5E30\u308C\u308B\uFF1F\u300D\u3068\u805E\u304B\u308C\u305F\u3002",
          en: "I put out the \u2018Show starts soon\u2019 sign. Hiroshi asked if he could go home if I turned it over."
        }
      },
      {
        id: "laugh",
        text: {
          ja: "\u5148\u306B\u7B11\u3063\u305F\u306E\u306F\u5B8F\u3055\u3093\u3002\u300C\u4ECA\u306E\u3001\u3082\u3046\u4E00\u56DE\u3060\u3051\u3084\u308D\u3046\u300D\u3002\u5E30\u308B\u8A71\u306F\u305D\u308C\u304D\u308A\u3060\u3063\u305F\u3002",
          en: "Hiroshi was the first to laugh. \u2018Let's do that one more time.\u2019 Going home didn't come up again."
        }
      },
      {
        id: "tape",
        text: {
          ja: "\u6905\u5B50\u306E\u811A\u306E\u4F4D\u7F6E\u306B\u990A\u751F\u30C6\u30FC\u30D7\u3092\u8CBC\u3063\u305F\u3002\u300C\u76EE\u5370\uFF1F\u300D\u3068\u805E\u304F\u304B\u3089\u3001\u300C\u3046\u3093\u3001\u79C1\u306E\u300D\u3068\u7B54\u3048\u305F\u3002",
          en: "I marked the chair legs with painter's tape. \u2018A mark?\u2019 he asked. \u2018Yes. My mark.\u2019"
        }
      },
      {
        id: "chair",
        text: {
          ja: "\u6298\u308A\u305F\u305F\u307F\u6905\u5B50\u3092\u4E00\u811A\u51FA\u3057\u305F\u3002\u79C1\u304C\u5EA7\u308C\u3070\u3001\u5B8F\u3055\u3093\u306F\u821E\u53F0\u304B\u3089\u3044\u3064\u3082\u306E\u7DF4\u7FD2\u3068\u540C\u3058\u89D2\u5EA6\u3067\u3053\u3063\u3061\u3092\u898B\u3089\u308C\u308B\u3002",
          en: "I set out a folding chair. From the stage, Hiroshi could look over at me at the same angle he always does in rehearsal."
        }
      }
    ],
    clues: [
      {
        from: "chair",
        to: "count",
        kind: "before",
        text: {
          ja: "\u6570\u3048\u59CB\u3081\u305F\u6642\u3001\u6905\u5B50\u306F\u3082\u3046\u51FA\u3066\u3044\u305F\u3002",
          en: "The chair was already out when Nao started counting."
        }
      },
      {
        from: "sign",
        to: "chair",
        kind: "adjacent",
        text: {
          ja: "\u300C\u307E\u3082\u306A\u304F\u958B\u6F14\u300D\u306E\u672D\u3092\u51FA\u3057\u305F\u76F4\u5F8C\u306B\u3001\u6905\u5B50\u3092\u7F6E\u3044\u305F\u3002",
          en: "Nao set out the chair immediately after putting up the sign."
        }
      },
      {
        from: "count",
        to: "laugh",
        kind: "before",
        text: {
          ja: "\u5B8F\u3055\u3093\u304C\u7B11\u3063\u305F\u306E\u306F\u3001\u76F4\u304C\u6570\u3048\u59CB\u3081\u305F\u5F8C\u3060\u3063\u305F\u3002",
          en: "Hiroshi laughed after Nao started counting."
        }
      },
      {
        from: "tape",
        to: "count",
        kind: "adjacent",
        text: {
          ja: "\u990A\u751F\u30C6\u30FC\u30D7\u3092\u8CBC\u3063\u305F\u76F4\u5F8C\u306B\u3001\u76F4\u304C\u6570\u3048\u59CB\u3081\u305F\u3002",
          en: "Nao started counting immediately after putting down the tape."
        }
      }
    ],
    solution: ["sign", "chair", "tape", "count", "laugh"],
    ending: {
      ja: "\u672C\u756A\u3067\u5B8F\u3055\u3093\u306F\u30DE\u30A4\u30AF\u3092\u63E1\u308A\u3001\u300C\u4ECA\u65E5\u306F\u56DB\u304B\u3089\u5165\u308A\u307E\u3059\u300D\u3068\u8A00\u3063\u3066\u3001\u81EA\u5206\u3067\u7B11\u3063\u305F\u3002\u5BA2\u5E2D\u306E\u5965\u3067\u3082\u3001\u8AB0\u304B\u304C\u7B11\u3063\u305F\u3002\u7D42\u6F14\u5F8C\u3001\u5B8F\u3055\u3093\u306F\u990A\u751F\u30C6\u30FC\u30D7\u306E\u7AEF\u3092\u722A\u3067\u8D77\u3053\u3057\u306A\u304C\u3089\u300C\u3042\u306E\u6905\u5B50\u3001\u6765\u5E74\u3082\u983C\u3080\u3088\u300D\u3068\u8A00\u3063\u305F\u3002",
      en: "At showtime Hiroshi took the mic. \u2018Today I come in on four,\u2019 he said, and laughed. Someone in the back laughed too. Afterward, he pried up a corner of the tape with his thumbnail. \u2018Same chair next year?\u2019"
    },
    replies: [
      {
        text: { ja: "\u300C\u56DB\u304B\u3089\u3001\u6765\u5E74\u3082\uFF1F\u300D", en: "\u201COn four again next year?\u201D" },
        reply: {
          ja: "\u300C\u6765\u5E74\u306F\u4E94\u304B\u3089\u5165\u308C\u308B\u66F2\u3001\u63A2\u3057\u3068\u304F\u300D\u3002\u8FD4\u4E8B\u304C\u65E9\u3059\u304E\u3066\u3001\u76F4\u306F\u307E\u305F\u7B11\u3063\u305F\u3002",
          en: "\u2018Next year I'll find a song I can start on five.\u2019 He answered so quickly that Nao laughed again."
        }
      },
      {
        text: { ja: "\u6905\u5B50\u3092\u4E00\u7DD2\u306B\u7247\u3065\u3051\u308B", en: "Help him put the chair away" },
        reply: {
          ja: "\u4E8C\u4EBA\u3067\u904B\u3076\u306B\u306F\u8EFD\u3059\u304E\u308B\u6905\u5B50\u3060\u3063\u305F\u3002\u5B8F\u3055\u3093\u306F\u7247\u65B9\u306E\u811A\u3092\u6301\u3063\u305F\u307E\u307E\u3001\u6765\u5E74\u306E\u66F2\u3092\u5C0F\u3055\u306A\u58F0\u3067\u6B4C\u3044\u59CB\u3081\u305F\u3002",
          en: "The chair was far too light to need two people. Hiroshi held on to his end anyway and began to sing next year's song under his breath."
        }
      }
    ]
  },
  {
    id: "blue-envelope",
    title: { ja: "\u9752\u3044\u5C01\u7B52", en: "The Blue Envelope" },
    premise: {
      ja: "\u59C9\u59B9\u3067\u7D9A\u3051\u3066\u304D\u305F\u4ED5\u7ACB\u3066\u5C4B\u3092\u3001\u91D1\u66DC\u3067\u9589\u3081\u308B\u3002\u59B9\u306E\u5BCC\u7F8E\u306F\u753A\u3092\u51FA\u308B\u3002\u8A71\u3092\u805E\u3044\u3066\u304B\u3089\u59C9\u306E\u7D17\u5B63\u306F\u3001\u8377\u9020\u308A\u306E\u3053\u3068\u3070\u304B\u308A\u5BCC\u7F8E\u306B\u805E\u3044\u3066\u3044\u308B\u3002",
      en: "On Friday the sisters will close the alterations shop they've run together. Fumi is moving away. Ever since she heard, Saki has asked her little sister about nothing but the packing."
    },
    cards: [
      {
        id: "envelope",
        text: {
          ja: "\u9752\u3044\u5C01\u7B52\u3092\u9589\u3058\u3001\u6BB5\u30DC\u30FC\u30EB\u306E\u3044\u3061\u3070\u3093\u4E0A\u306B\u7F6E\u3044\u305F\u3002\u8C9D\u306E\u30DC\u30BF\u30F3\u306F\u81EA\u5206\u306E\u30DD\u30B1\u30C3\u30C8\u306B\u3057\u307E\u3063\u305F\u3002",
          en: "I sealed the blue envelope and put it right on top in the box. The shell button went into my pocket."
        }
      },
      {
        id: "tin",
        text: {
          ja: "\u7F36\u306E\u30DC\u30BF\u30F3\u3092\u5E8A\u306B\u3053\u307C\u3057\u305F\u3002\u4E8C\u4EBA\u3067\u62FE\u3063\u305F\u3002\u5BCC\u7F8E\u306F\u8C9D\u306E\u30DC\u30BF\u30F3\u3060\u3051\u3001\u7F36\u306B\u5165\u308C\u305A\u306B\u79C1\u306E\u624B\u306E\u3072\u3089\u306B\u7F6E\u3044\u305F\u3002",
          en: "I spilled a tin of buttons. We picked them up together. Fumi dropped one shell button into my palm instead of the tin."
        }
      },
      {
        id: "key",
        text: {
          ja: "\u5BCC\u7F8E\u304C\u5E97\u306E\u5408\u9375\u3092\u53F0\u306B\u7F6E\u3044\u305F\u3002\u300C\u9589\u3081\u308B\u306E\u3001\u304A\u59C9\u3061\u3083\u3093\u306E\u307B\u3046\u304C\u6163\u308C\u3066\u308B\u304B\u3089\u300D\u3002\u4F55\u306E\u8A71\u304B\u805E\u304D\u8FD4\u305B\u306A\u304B\u3063\u305F\u3002",
          en: "Fumi put her shop key on the counter. \u2018You're better at closing up.\u2019 I couldn't ask which closing she meant."
        }
      },
      {
        id: "letter",
        text: {
          ja: "\u4FBF\u7B8B\u306B\u300C\u91D1\u66DC\u3001\u300D\u3068\u66F8\u3044\u3066\u624B\u304C\u6B62\u307E\u3063\u305F\u3002\u8377\u9020\u308A\u306E\u8A71\u306A\u3089\u3001\u3053\u3093\u306A\u306B\u6642\u9593\u306F\u304B\u304B\u3089\u306A\u3044\u3002",
          en: "I wrote \u2018On Friday,\u2019 and stopped. Anything about packing would have been quicker to write."
        }
      },
      {
        id: "address",
        text: {
          ja: "\u6BB5\u30DC\u30FC\u30EB\u306B\u5BCC\u7F8E\u306E\u65B0\u3057\u3044\u5B9B\u540D\u3092\u66F8\u3044\u305F\u3002\u307E\u3060\u884C\u3063\u305F\u3053\u3068\u3082\u306A\u3044\u753A\u306E\u90F5\u4FBF\u756A\u53F7\u3092\u3001\u5148\u306B\u899A\u3048\u3066\u3057\u307E\u3063\u305F\u3002",
          en: "I wrote Fumi's new address on a box. I've never been to that town, but I already know its postcode by heart."
        }
      },
      {
        id: "tea",
        text: {
          ja: "\u304A\u8336\u3092\u4E8C\u3064\u6DF9\u308C\u305F\u3002\u5BCC\u7F8E\u306E\u6E6F\u306E\u307F\u306B\u3060\u3051\u6C34\u3092\u5C11\u3057\u8DB3\u3057\u305F\u3002\u71B1\u3044\u306E\u3092\u5FD8\u308C\u3066\u98F2\u3080\u304B\u3089\u3002",
          en: "I made two cups of tea. I added a little cold water to Fumi's. She always drinks before she remembers it's hot."
        }
      }
    ],
    clues: [
      {
        from: "tea",
        to: "envelope",
        kind: "before",
        text: {
          ja: "\u9752\u3044\u5C01\u7B52\u3092\u9589\u3058\u305F\u6642\u306B\u306F\u3001\u304A\u8336\u306F\u3082\u3046\u6DF9\u308C\u3066\u3042\u3063\u305F\u3002",
          en: "The tea was already made when Saki sealed the blue envelope."
        }
      },
      {
        from: "address",
        to: "tin",
        kind: "adjacent",
        text: {
          ja: "\u5B9B\u540D\u3092\u66F8\u3044\u305F\u76F4\u5F8C\u306B\u3001\u30DC\u30BF\u30F3\u3092\u3053\u307C\u3057\u305F\u3002",
          en: "Saki spilled the buttons immediately after addressing the box."
        }
      },
      {
        from: "key",
        to: "tin",
        kind: "before",
        text: {
          ja: "\u4E8C\u4EBA\u3067\u30DC\u30BF\u30F3\u3092\u62FE\u3063\u305F\u6642\u3001\u5408\u9375\u306F\u3082\u3046\u53F0\u306B\u3042\u3063\u305F\u3002",
          en: "The shop key was already on the counter when they picked up the buttons."
        }
      },
      {
        from: "tea",
        to: "letter",
        kind: "adjacent",
        text: {
          ja: "\u304A\u8336\u3092\u6DF9\u308C\u305F\u76F4\u5F8C\u306B\u3001\u7D17\u5B63\u306F\u4FBF\u7B8B\u306E\u4E00\u884C\u76EE\u3092\u66F8\u3044\u305F\u3002",
          en: "Saki wrote the first line of the letter immediately after making tea."
        }
      },
      {
        from: "address",
        to: "tea",
        kind: "before",
        text: {
          ja: "\u304A\u8336\u3092\u6DF9\u308C\u305F\u6642\u306B\u306F\u3001\u6BB5\u30DC\u30FC\u30EB\u306B\u3082\u3046\u5B9B\u540D\u304C\u3042\u3063\u305F\u3002",
          en: "The box already had an address on it by the time Saki made tea."
        }
      }
    ],
    solution: ["key", "address", "tin", "tea", "letter", "envelope"],
    ending: {
      ja: "\u624B\u7D19\u306B\u306F\u300C\u91D1\u66DC\u3001\u99C5\u306B\u884C\u304F\u3002\u898B\u9001\u308A\u3063\u3066\u3044\u3046\u3088\u308A\u3001\u79C1\u3082\u96A3\u753A\u307E\u3067\u4E57\u3063\u3066\u3044\u3044\uFF1F\u300D\u3068\u66F8\u3044\u3066\u3042\u3063\u305F\u3002\u91D1\u66DC\u306E\u671D\u3001\u59C9\u59B9\u306F\u6539\u672D\u306E\u624B\u524D\u3067\u843D\u3061\u5408\u3063\u305F\u3002\u5BCC\u7F8E\u306F\u5238\u58F2\u6A5F\u306E\u524D\u3067\u300C\u304A\u59C9\u3061\u3083\u3093\u306F\u3001\u3069\u3053\u307E\u3067\uFF1F\u300D\u3068\u805E\u3044\u305F\u3002",
      en: "The letter said, \u2018I'll be at the station on Friday. Could I ride with you as far as the next town?\u2019 On Friday morning the sisters met at the gates. Fumi stopped by the ticket machine. \u2018How far are you going?\u2019"
    },
    replies: [
      {
        text: { ja: "\u300C\u96A3\u753A\u307E\u3067\u3002\u5E30\u308A\u306E\u5206\u3082\u8CB7\u3046\u300D", en: "\u201CThe next town. I'll get a return.\u201D" },
        reply: {
          ja: "\u5BCC\u7F8E\u306F\u6642\u523B\u8868\u3092\u898B\u4E0A\u3052\u305F\u3002\u300C\u3058\u3083\u3001\u3042\u3093\u307F\u3064\u98DF\u3079\u308B\u6642\u9593\u306F\u3042\u308B\uFF1F\u300D\u3002\u7D17\u5B63\u3082\u96A3\u306B\u4E26\u3093\u3067\u3001\u5E30\u308A\u306E\u5217\u3092\u6307\u3067\u8FFD\u3063\u305F\u3002",
          en: "Fumi looked up at the timetable. \u2018Then do we have time to get something sweet?\u2019 Saki stood beside her and ran a finger down the return times."
        }
      },
      {
        text: { ja: "\u300C\u96A3\u753A\u307E\u3067\u3002\u305D\u306E\u524D\u306B\u304A\u8336\u8CB7\u304A\u3046\u300D", en: "\u201CThe next town. Let's get tea first.\u201D" },
        reply: {
          ja: "\u58F2\u5E97\u3067\u5BCC\u7F8E\u306F\u51B7\u305F\u3044\u304A\u8336\u3092\u4E8C\u672C\u53D6\u3063\u305F\u3002\u300C\u4ECA\u65E5\u306F\u540C\u3058\u306E\u3067\u3044\u3044\uFF1F\u300D\u3002\u7D17\u5B63\u306F\u30DD\u30B1\u30C3\u30C8\u306E\u8C9D\u306E\u30DC\u30BF\u30F3\u3092\u6307\u3067\u3072\u3063\u304F\u308A\u8FD4\u3057\u3066\u3001\u3046\u306A\u305A\u3044\u305F\u3002",
          en: "At the kiosk, Fumi picked up two bottles of cold tea. \u2018Can we have the same today?\u2019 Saki turned the shell button over in her pocket and nodded."
        }
      }
    ]
  }
];
