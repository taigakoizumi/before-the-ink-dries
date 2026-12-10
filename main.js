const { ItemView, Notice, Plugin, getLanguage } = require("obsidian");

const VIEW_TYPE = "before-the-ink-dries-desk";
const TEXT = {
  ja: {
    title: "乾く前の手紙",
    description: "ばらばらのメモを並べ直して、あの日の続きを読もう。",
    language: "言語",
    stories: "エピソード",
    completed: "読了",
    clues: "手がかり",
    cards: "メモを並べる",
    instructions: "矢印で、早い出来事から順に並べてください。メモの記号は手がかりの参照に使います。",
    hint: "ヒントをひとつ",
    check: "並びを確かめる",
    undo: "ひとつ戻す",
    replay: "もう一度遊ぶ",
    ending: "その後",
    replyPrompt: "あなたなら、どんな返事を残しますか？",
    next: "次のエピソードへ",
    hintText: (clue) => `ここを見直してみてください。 ${clue}`,
    ready: "手がかりはすべてつながっています。「並びを確かめる」で続きを開けます。",
    mismatch: (count) => `手がかりと合わない箇所が${count}件あります。気になるメモから見直してみてください。`,
    solved: "すべての手がかりがつながりました。",
    up: (mark) => `メモ ${mark} を前へ`,
    down: (mark) => `メモ ${mark} を後ろへ`,
    moved: (mark, position, total) => `メモ ${mark} を ${total} 枚中 ${position} 番目に移動しました。`,
    undone: "ひとつ前の並びに戻しました。",
    readError: "前回の進み具合を読み込めませんでした。",
    writeError: "進み具合を保存できませんでした。このタブでは続けて遊べます。",
    openError: "手紙の机を開けませんでした。",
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
    mismatch: (count) => count === 1
      ? "One clue still needs a look."
      : `${count} clues still need a look.`,
    solved: "All the clues fit.",
    up: (mark) => `Move note ${mark} earlier`,
    down: (mark) => `Move note ${mark} later`,
    moved: (mark, position, total) => `Note ${mark} is now ${position} of ${total}.`,
    undone: "Restored the previous order.",
    readError: "Could not load your previous progress.",
    writeError: "Could not save your progress. You can keep playing in this tab.",
    openError: "Could not open the story desk.",
  },
};

function preferredLanguage() {
  const language = typeof getLanguage === "function" ? getLanguage() : navigator.language;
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
  while (sameOrder(order, story.solution) || (previous && sameOrder(order, previous))) {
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
    language: saved?.language === "ja" || saved?.language === "en"
      ? saved.language
      : preferredLanguage(),
    storyId: STORIES.some((story) => story.id === saved?.storyId)
      ? saved.storyId
      : STORIES[0].id,
    progress: {},
  };
  for (const story of STORIES) {
    const record = saved?.progress?.[story.id];
    const cardIds = new Set(story.cards.map((card) => card.id));
    const order = record?.order;
    if (!Array.isArray(order) || order.length !== cardIds.size ||
        new Set(order).size !== cardIds.size || order.some((id) => !cardIds.has(id))) {
      continue;
    }
    const solved = record.solved === true && sameOrder(order, story.solution);
    const reply = solved && Number.isInteger(record.reply) && story.replies[record.reply]
      ? record.reply
      : null;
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

class StoryDesk extends ItemView {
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
    const storyIndex = STORIES.findIndex((story) => story.id === game.storyId);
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
    make(language, "span", undefined, t.language);
    const select = make(language, "select", "dropdown");
    select.dataset.focus = "language";
    for (const [value, label] of [["ja", "日本語"], ["en", "English"]]) {
      make(select, "option", undefined, label).value = value;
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
        make(tab, "span", "inkdries-story-done", "✓").setAttribute("aria-label", t.completed);
      }
    }

    const scene = make(this.shell, "section", "inkdries-scene");
    const sceneTitle = make(scene, "h2", "inkdries-scene-title", story.title[lang]);
    sceneTitle.dataset.focus = "scene";
    sceneTitle.tabIndex = -1;
    make(scene, "p", "inkdries-premise", story.premise[lang]);

    const layout = make(this.shell, "div", "inkdries-layout");
    const clues = make(layout, "aside", "inkdries-clues");
    make(clues, "h3", undefined, t.clues);
    const list = make(clues, "ul", "inkdries-clue-list");
    for (const clue of story.clues) {
      const item = make(list, "li", "inkdries-clue");
      const references = [marks.get(clue.from), marks.get(clue.to)].sort().join(" · ");
      make(item, "span", "inkdries-clue-refs", references);
      make(item, "span", undefined, clue.text[lang]);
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
    make(board, "h3", undefined, t.cards);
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
      const actions = make(row, "div", "inkdries-card-actions");
      for (const [direction, arrow, label] of [[-1, "↑", t.up(mark)], [1, "↓", t.down(mark)]]) {
        const move = button(actions, "inkdries-move", arrow, `move-${id}-${direction}`, () => {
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
    const heading = make(ending, "h3", undefined, t.ending);
    heading.dataset.focus = "ending";
    heading.tabIndex = -1;
    make(ending, "p", undefined, story.ending[lang]);
    const replies = make(ending, "fieldset", "inkdries-replies");
    make(replies, "legend", undefined, t.replyPrompt);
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
      if (view instanceof StoryDesk && view !== this) view.render();
    }
  }

  announce(message) {
    if (this.announcement) this.announcement.setText(message);
  }
}

class BeforeTheInkDries extends Plugin {
  async onload() {
    let saved;
    try {
      saved = await this.loadData();
    } catch (error) {
      console.error(`[${this.manifest.id}] loadData`, error);
      new Notice(TEXT[preferredLanguage()].readError);
    }
    this.game = restoreGame(saved);
    this.history = new Map();
    this.pendingSave = Promise.resolve();
    this.saveFailed = false;

    this.registerView(VIEW_TYPE, (leaf) => new StoryDesk(leaf, this));
    this.addRibbonIcon("mail-open", TEXT[this.game.language].title, () => this.openDesk());
    this.addCommand({
      id: "open-story-desk",
      name: "Open story desk",
      callback: () => this.openDesk(),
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
        if (!this.saveFailed) new Notice(TEXT[this.game.language].writeError);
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
      new Notice(TEXT[this.game.language].openError);
    } finally {
      this.openingDesk = false;
    }
  }
}

module.exports = BeforeTheInkDries;

// Fictional episodes and their chronological constraints.
const STORIES = [
  {
    id: "last-pudding",
    title: { ja: "最後のプリン", en: "The Last Pudding" },
    premise: {
      ja: "喫茶店の最終営業日。最後の客を見送った千夏は、閉店の支度をしながら四枚のメモを書いた。冷蔵庫にはプリンが一つ残っている。",
      en: "It's the café's last day. After seeing out the final customer, Chinatsu writes four scraps as she closes up. There's one custard pudding left in the fridge."
    },
    cards: [
      {
        id: "sticky-note",
        text: {
          ja: "ふせんを一枚はがして、「お父さんへ」と書いた。いつもの「店長へ」じゃなくて。",
          en: "I peeled off a sticky note and wrote ‘For Dad.’ I usually write ‘For the manager.’"
        }
      },
      {
        id: "blackboard",
        text: {
          ja: "表の黒板を消した。「また明日」のところだけ、二度こすった。",
          en: "I wiped down the blackboard out front. ‘See you tomorrow’ took two passes."
        }
      },
      {
        id: "bell",
        text: {
          ja: "入口のチャイムが鳴った。振り向く前に、「まだいい？」と声がした。",
          en: "The bell over the door rang. Before I could turn around, someone asked, ‘Am I too late?’"
        }
      },
      {
        id: "spoon",
        text: {
          ja: "プリンを出して、皿にスプーンを置いた。お父さんは今日も味見をしたって言うけど、たぶんしてない。",
          en: "I took out the pudding and put a spoon on the plate. Dad says he tasted a batch today. I doubt it."
        }
      }
    ],
    clues: [
      {
        from: "spoon", to: "sticky-note", kind: "adjacent",
        text: {
          ja: "スプーンを置いた直後に、ふせんを書いた。",
          en: "Chinatsu wrote the sticky note immediately after setting out the spoon."
        }
      },
      {
        from: "blackboard", to: "sticky-note", kind: "before",
        text: {
          ja: "ふせんを書いた時には、黒板はもう消してあった。",
          en: "The blackboard had already been wiped when she wrote the sticky note."
        }
      },
      {
        from: "spoon", to: "bell", kind: "before",
        text: {
          ja: "チャイムが鳴った時には、スプーンはもう皿にあった。",
          en: "The spoon was already on the plate when the bell rang."
        }
      }
    ],
    solution: ["blackboard", "spoon", "sticky-note", "bell"],
    ending: {
      ja: "チャイムを鳴らしたのは、黒板を取り込みに出た父だった。「どうぞ、お客さん」と千夏が椅子を引くと、父は腰を下ろして「注文してもいいですか」と聞いた。",
      en: "It was Dad. He'd gone out to bring in the blackboard. ‘Right this way,’ Chinatsu said, pulling out a chair. He sat down. ‘May I order?’"
    },
    replies: [
      {
        text: { ja: "「プリン、おひとつですね」", en: "“One pudding, then?”" },
        reply: {
          ja: "「うん。スプーンは二本で」。千夏は使いかけの伝票をめくって、父の注文を書いた。",
          en: "‘Yes. Two spoons, please.’ Chinatsu turned to a fresh page in the order pad and wrote down her father's order."
        }
      },
      {
        text: { ja: "隣の椅子を引いて座る", en: "Pull up the chair next to him" },
        reply: {
          ja: "父は皿を二人の真ん中に寄せた。「ここ、座ると黒板が見えないんだな」。千夏は引き出しからもう一本スプーンを取った。",
          en: "He slid the plate between them. ‘Huh. You can't see the blackboard from here.’ Chinatsu reached into the drawer for another spoon."
        }
      }
    ]
  },
  {
    id: "count-of-four",
    title: { ja: "四つ数えたら", en: "On the Count of Four" },
    premise: {
      ja: "町内の発表会。練習では歌えるのに、客席に人が入ると宏さんは急に黙る。受付の直は、開演前に一人だけの客席を作ることにした。",
      en: "Hiroshi can sing in rehearsal, but at the neighborhood recital he goes quiet as soon as the audience files in. Nao, who minds the door, sets up an audience of one before the show."
    },
    cards: [
      {
        id: "count",
        text: {
          ja: "椅子に座って「いち、に、さん」と数えた。三で入る約束なのに、宏さんは四まで待った。",
          en: "From the chair, I counted, ‘One, two, three.’ Hiroshi was meant to come in on three. He waited for four."
        }
      },
      {
        id: "sign",
        text: {
          ja: "入口に「まもなく開演」の札を出した。宏さんに「裏返しにしたら家に帰れる？」と聞かれた。",
          en: "I put out the ‘Show starts soon’ sign. Hiroshi asked if he could go home if I turned it over."
        }
      },
      {
        id: "laugh",
        text: {
          ja: "先に笑ったのは宏さん。「今の、もう一回だけやろう」。帰る話はそれきりだった。",
          en: "Hiroshi was the first to laugh. ‘Let's do that one more time.’ Going home didn't come up again."
        }
      },
      {
        id: "tape",
        text: {
          ja: "椅子の脚の位置に養生テープを貼った。「目印？」と聞くから、「うん、私の」と答えた。",
          en: "I marked the chair legs with painter's tape. ‘A mark?’ he asked. ‘Yes. My mark.’"
        }
      },
      {
        id: "chair",
        text: {
          ja: "折りたたみ椅子を一脚出した。私が座れば、宏さんは舞台からいつもの練習と同じ角度でこっちを見られる。",
          en: "I set out a folding chair. From the stage, Hiroshi could look over at me at the same angle he always does in rehearsal."
        }
      }
    ],
    clues: [
      {
        from: "chair", to: "count", kind: "before",
        text: {
          ja: "数え始めた時、椅子はもう出ていた。",
          en: "The chair was already out when Nao started counting."
        }
      },
      {
        from: "sign", to: "chair", kind: "adjacent",
        text: {
          ja: "「まもなく開演」の札を出した直後に、椅子を置いた。",
          en: "Nao set out the chair immediately after putting up the sign."
        }
      },
      {
        from: "count", to: "laugh", kind: "before",
        text: {
          ja: "宏さんが笑ったのは、直が数え始めた後だった。",
          en: "Hiroshi laughed after Nao started counting."
        }
      },
      {
        from: "tape", to: "count", kind: "adjacent",
        text: {
          ja: "養生テープを貼った直後に、直が数え始めた。",
          en: "Nao started counting immediately after putting down the tape."
        }
      }
    ],
    solution: ["sign", "chair", "tape", "count", "laugh"],
    ending: {
      ja: "本番で宏さんはマイクを握り、「今日は四から入ります」と言って、自分で笑った。客席の奥でも、誰かが笑った。終演後、宏さんは養生テープの端を爪で起こしながら「あの椅子、来年も頼むよ」と言った。",
      en: "At showtime Hiroshi took the mic. ‘Today I come in on four,’ he said, and laughed. Someone in the back laughed too. Afterward, he pried up a corner of the tape with his thumbnail. ‘Same chair next year?’"
    },
    replies: [
      {
        text: { ja: "「四から、来年も？」", en: "“On four again next year?”" },
        reply: {
          ja: "「来年は五から入れる曲、探しとく」。返事が早すぎて、直はまた笑った。",
          en: "‘Next year I'll find a song I can start on five.’ He answered so quickly that Nao laughed again."
        }
      },
      {
        text: { ja: "椅子を一緒に片づける", en: "Help him put the chair away" },
        reply: {
          ja: "二人で運ぶには軽すぎる椅子だった。宏さんは片方の脚を持ったまま、来年の曲を小さな声で歌い始めた。",
          en: "The chair was far too light to need two people. Hiroshi held on to his end anyway and began to sing next year's song under his breath."
        }
      }
    ]
  },
  {
    id: "blue-envelope",
    title: { ja: "青い封筒", en: "The Blue Envelope" },
    premise: {
      ja: "姉妹で続けてきた仕立て屋を、金曜で閉める。妹の富美は町を出る。話を聞いてから姉の紗季は、荷造りのことばかり富美に聞いている。",
      en: "On Friday the sisters will close the alterations shop they've run together. Fumi is moving away. Ever since she heard, Saki has asked her little sister about nothing but the packing."
    },
    cards: [
      {
        id: "envelope",
        text: {
          ja: "青い封筒を閉じ、段ボールのいちばん上に置いた。貝のボタンは自分のポケットにしまった。",
          en: "I sealed the blue envelope and put it right on top in the box. The shell button went into my pocket."
        }
      },
      {
        id: "tin",
        text: {
          ja: "缶のボタンを床にこぼした。二人で拾った。富美は貝のボタンだけ、缶に入れずに私の手のひらに置いた。",
          en: "I spilled a tin of buttons. We picked them up together. Fumi dropped one shell button into my palm instead of the tin."
        }
      },
      {
        id: "key",
        text: {
          ja: "富美が店の合鍵を台に置いた。「閉めるの、お姉ちゃんのほうが慣れてるから」。何の話か聞き返せなかった。",
          en: "Fumi put her shop key on the counter. ‘You're better at closing up.’ I couldn't ask which closing she meant."
        }
      },
      {
        id: "letter",
        text: {
          ja: "便箋に「金曜、」と書いて手が止まった。荷造りの話なら、こんなに時間はかからない。",
          en: "I wrote ‘On Friday,’ and stopped. Anything about packing would have been quicker to write."
        }
      },
      {
        id: "address",
        text: {
          ja: "段ボールに富美の新しい宛名を書いた。まだ行ったこともない町の郵便番号を、先に覚えてしまった。",
          en: "I wrote Fumi's new address on a box. I've never been to that town, but I already know its postcode by heart."
        }
      },
      {
        id: "tea",
        text: {
          ja: "お茶を二つ淹れた。富美の湯のみにだけ水を少し足した。熱いのを忘れて飲むから。",
          en: "I made two cups of tea. I added a little cold water to Fumi's. She always drinks before she remembers it's hot."
        }
      }
    ],
    clues: [
      {
        from: "tea", to: "envelope", kind: "before",
        text: {
          ja: "青い封筒を閉じた時には、お茶はもう淹れてあった。",
          en: "The tea was already made when Saki sealed the blue envelope."
        }
      },
      {
        from: "address", to: "tin", kind: "adjacent",
        text: {
          ja: "宛名を書いた直後に、ボタンをこぼした。",
          en: "Saki spilled the buttons immediately after addressing the box."
        }
      },
      {
        from: "key", to: "tin", kind: "before",
        text: {
          ja: "二人でボタンを拾った時、合鍵はもう台にあった。",
          en: "The shop key was already on the counter when they picked up the buttons."
        }
      },
      {
        from: "tea", to: "letter", kind: "adjacent",
        text: {
          ja: "お茶を淹れた直後に、紗季は便箋の一行目を書いた。",
          en: "Saki wrote the first line of the letter immediately after making tea."
        }
      },
      {
        from: "address", to: "tea", kind: "before",
        text: {
          ja: "お茶を淹れた時には、段ボールにもう宛名があった。",
          en: "The box already had an address on it by the time Saki made tea."
        }
      }
    ],
    solution: ["key", "address", "tin", "tea", "letter", "envelope"],
    ending: {
      ja: "手紙には「金曜、駅に行く。見送りっていうより、私も隣町まで乗っていい？」と書いてあった。金曜の朝、姉妹は改札の手前で落ち合った。富美は券売機の前で「お姉ちゃんは、どこまで？」と聞いた。",
      en: "The letter said, ‘I'll be at the station on Friday. Could I ride with you as far as the next town?’ On Friday morning the sisters met at the gates. Fumi stopped by the ticket machine. ‘How far are you going?’"
    },
    replies: [
      {
        text: { ja: "「隣町まで。帰りの分も買う」", en: "“The next town. I'll get a return.”" },
        reply: {
          ja: "富美は時刻表を見上げた。「じゃ、あんみつ食べる時間はある？」。紗季も隣に並んで、帰りの列を指で追った。",
          en: "Fumi looked up at the timetable. ‘Then do we have time to get something sweet?’ Saki stood beside her and ran a finger down the return times."
        }
      },
      {
        text: { ja: "「隣町まで。その前にお茶買おう」", en: "“The next town. Let's get tea first.”" },
        reply: {
          ja: "売店で富美は冷たいお茶を二本取った。「今日は同じのでいい？」。紗季はポケットの貝のボタンを指でひっくり返して、うなずいた。",
          en: "At the kiosk, Fumi picked up two bottles of cold tea. ‘Can we have the same today?’ Saki turned the shell button over in her pocket and nodded."
        }
      }
    ]
  }
];
