# Before the Ink Dries · 乾く前の手紙

> 表の黒板を消した。「また明日」のところだけ、二度こすった。

喫茶店の最終営業日。冷蔵庫に残ったプリンは一つ。閉店の支度をしながら書かれた四枚のメモを、手がかりに沿って並べてみてください。順番が合うと最後の場面が開き、あなたが選ぶ返事で、その後の一幕が変わります。

Three original short stories told through scattered notes. Work out what happened when, then decide how you'd respond. Each order has one solution. Every reply is welcome.

## 遊び方 / Play

1. 左のリボンの封筒アイコンを押すか、コマンドパレットで **Before the Ink Dries: Open story desk** を実行します。
2. 矢印でメモを古い出来事から順に並べます。迷ったときは **ヒントをひとつ** で見直す箇所を表示できます。
3. **並びを確かめる** を押し、続きを読んで返事を選びます。3話は好きな順で開けます。

Open the desk with the envelope ribbon icon or the command above. Move notes with the arrows, from earliest to latest, then check your order. You can switch between Japanese and English in the game. Hint, undo, and replay controls let you play at your own pace.

## 手動インストール / Manual installation

Copy `main.js`, `manifest.json`, and `styles.css` into `.obsidian/plugins/before-the-ink-dries/` in your vault. In **Settings → Community plugins**, refresh the installed list and enable **Before the Ink Dries**. Requires Obsidian 1.8.7 or later.

全編オフラインで動作します。プラグイン専用の `data.json` に、並び順、読了、選んだ返事、表示言語を保存します。Vaultのノートへのアクセス、他のプラグインへの依存、通信、テレメトリーはありません。

The plugin bundles all fictional content and stores progress in its own `data.json`. There are no dependencies on other plugins, network requests, or telemetry.

## 競合調査 / Directory review

2026-12-11に公式ディレクトリの11,480件とGitHubミラー11,479件を全件取得しました。重複を除いた11,480件の名前・ID・説明・公開タグを、ゲーム、物語・推理、時系列に関する多言語の語句で照合しました。候補314件の公開詳細ページと、前日から追加された掲載情報を確認しました。公式ディレクトリは公開検索でプラグインのみに絞り、250件ずつ46ページを取得して、掲載総数と一意なIDの件数が一致することを確認しました。同一の登録名・IDや、同梱の架空メモを並べて人物の続きの場面を開き、プレイヤーの返事で後日談が分岐するプラグインは、公開情報の確認範囲で見つかりませんでした。[公式ディレクトリ](https://community.obsidian.md/plugins) · [調査時点のGitHubミラー](https://github.com/obsidianmd/obsidian-releases/blob/030e1baa31cea3ee3879f17284fb2b18888a4553/community-plugins.json)

| 確認した類似作 | 主な遊び方・用途 |
| --- | --- |
| [Brumalt](https://community.obsidian.md/plugins/brumalt) | 「Order」は手がかりから図形の位置を推理する論理ミニゲーム |
| [Noteline](https://community.obsidian.md/plugins/noteline) | Vault内の既存ノートを時系列上に並べて可視化 |
| [Narrative Canvas](https://community.obsidian.md/plugins/narrative-canvas) | 分岐シナリオの制作と試遊 |
| [Gamebook Press](https://community.obsidian.md/plugins/gamebook-press) | Markdownでゲームブックを執筆して試遊 |

## 作者・サポート / Author and support

[GitHub repository](https://github.com/taigakoizumi/before-the-ink-dries) · [TaigaKoizumi on GitHub](https://github.com/taigakoizumi) · [Buy Me a Coffee](https://buymeacoffee.com/taigakoizumi) · [MIT License](LICENSE)
