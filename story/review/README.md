# Dialogue review page (Story)

The designer's tool for marking dialogue: https://claude.ai/artifact/JUbu3taLS12YfpRm3M3Qip (slug `8d85f1ff-644d-42df-be74-af63c9d03a85`).

- `extract-dialogue.js` builds `dialogue.json` from the built game (`tools/engine.js`): every `RPG_TEXT` key as it plays after `story/data/*.js` overrides, split into boxes (lines, Wren's choice labels, replies, conditional inserts), each with a stable id `<key>.<path>` (`c<n>` = choice, `t` = its reply or insert).
- Chapters come from the key's prefix (`b1_pro_`, `b1_int_`, `_chN`), then the section header above it in `story/data/book1.js`, then in `rpg/book1.js`. Keys nothing in the maps, NPCs, trainers or other keys points at are marked "not reached".
- `index.html` is the page. Marks save in the page's database, collection `marks`, one doc per box (`id` with non `[A-Za-z0-9_-]` turned to `-`): `{id, key, ch, text, verdict: "clunky"|"wrong"|"good"|"", note, updated}`. A whole-scene note has id `<key>--scene`. Story adds `reply` (what it changed) and `handled` (epoch ms) when it has dealt with a mark; the page shows the reply under the box.

To refresh the page after words change: `bash tools/mk.sh`, run the extractor into a scratch folder, then republish `index.html` and `dialogue.json` to the slug (marks are kept; a mark whose box id moved still carries its `text`).
To read the marks: `db_query` on `marks` for that slug.
