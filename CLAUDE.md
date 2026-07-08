# CLAUDE.md

Guide Claude Code (claude.ai/code) work with code in this repo.

## What this is

Client-side, dependency-free **vanilla-JS single-page PWA**. Randomly generates quests, dungeon maps, full campaigns for board game *Massive Darkness 2*. No package.json, no framework, no npm, no bundler. Plain `<script>` tags loaded in order by `index.html`. Every top-level object = global singleton (IIFE).

## Running & testing

**No build/lint/test tooling** — no npm/cargo/make scripts exist.

- **Run**: serve repo root over HTTP, open `index.html`. HTTP (not `file://`) required so module scripts load. Any static server works: `python3 -m http.server`. Use `php -S localhost:8000` only if need `worker.php` (Service Worker / offline-cache generator) to run.
- **Test / validate data**: open `tools/tests.html` in browser — manual QA harness (backed by `js/tools.js`) runs data-validation checks like `Tools.testMapConfigs(...)`, `Tools.testQuestsBoss(...)`. No CLI test runner, no single-test filter. Trigger specific `doXxx()` fn on that page.
- **Cache/version bump**: `worker.php` holds de-facto version string (`CACHE = 'mr2-cache-vX.YZ'`). Bump to bust PWA cache after content changes.
- Self-host without PWA/offline: comment out `js/installer.js` include in `index.html`.

## Architecture: plugin/mod system over a seeded generator

Two layers, clean split:

**Engine — `js/`** (global singletons):
- `js/modmanager.js` — heart of plugin system. Every module self-registers via `ModManager.modules.push(fn)`. `ModManager.load({needs, excludes})` does dependency resolution over `provides`/`needs` tags (honors `excludes`), merges every matched module's `content` into single **`resources` bundle keyed by content `type`**. That bundle = compiled game DB for one generation run.
- `js/generator.js` — top-level orchestrator (`rawGenerate`). Decides campaign vs one-shot, manages **seeds** (LCG; same seed → same output), does **retry-until-valid** (up to `ATTEMPT_LIMIT=500`, bumping seed) because map generation can fail.
- `js/questgenerator.js`, `js/mapgenerator.js`, `js/campaigngenerator.js` — three generators, each own seeded RNG. `mapgenerator.js` largest/most complex (tile-placement dungeon algorithm: rooms, doors, spawns, token counting).
- `js/questrenderer.js`, `js/maprenderer.js`, `js/labels.js` — turn `result` object into printable HTML. `Labels` resolves `{...}` placeholder syntax in multilingual (EN/IT) strings — e.g. `{tokensCount.objective}`, `{label.part:capital@5}`, `{symbol.timeToken}`. This resolver closest thing to DSL.
- `js/interface.js` (+ `modules/interface.js`) — UI: die button, settings menu (data-driven from `modules/interface.js`), language switch, URL-hash state/sharing, localStorage flags/counters.

**Data/content — `modules/`** (still `.js`, not JSON — `manifest.json` only PWA manifest). Each file returns array of module objects:
`{ id, needs:[tags], provides:[tags], excludes?, label:{EN,IT}, content:[{type, data}] }`.
Grouped by concern: box tiles (`md1-*`, `md2-*`, `zc-*`), quests (`quests-*`), `maps-default.js` (largest file — tile-layout `mapConfigs`), `campaign*.js`, `boss.js`, `challenges-default.js`, `gamemodes.js`.

## Domain model

- **Quest** (a.k.a. mission): one scenario. Has `versions`; each version carries `rules`, `objective`, `map`, `labels`, `story`, `boss`, `challenges`. Quest `type` = **mission type** enum (`collectBossAndExit`, `keyToBoss`, `finalBoss`, `towerDefense`, `hunt`, `investigation`, …).
- **Campaign**: ordered sequence of missions (`full`, `mini`, `2shots`). Quest opts in via `forCampaign:[...]`. Campaign pages pin specific quest model/version, special rules, rewards, boss, `questFlags`.
- **Tokens** (collectible / prisoner / loot / objective): map pieces defined by `tokensMetadata` (in `modules/md2-hellscape.js`). Counts flow into rule text via placeholders (`{tokensCount.X}`), not hardcoded numbers.
- **rule / objective**: `content` object whose `name`/`summary`/`explanation` each **arrays of `{IT,EN}` phrasing variants**. One variant picked at random (`createRuleFromVersion` in `js/questgenerator.js`).
- `DATABASE.md` = content inventory (quest/box/boss/campaign counts).

## Data flow

1. `index.html` loads engine + all module scripts. Each module self-registers.
2. User clicks die (or shared URL hash restores state). `Interface` builds `{needs, excludes}` requirement from selected settings.
3. `Generator.generate` → `ModManager.load(needs)` compiles `resources` bundle.
4. Seeded RNG drives `CampaignGenerator` → `QuestGenerator` → `MapGenerator`, threading growing `result` object. Invalid map → bump seed, retry.
5. `QuestRenderer` + `MapRenderer` + `Labels` emit multilingual printable HTML. State serializes to URL hash. Counters/flags persist in localStorage.

## Conventions when adding content

- **New content** (quest, box, boss, challenge): add/extend `modules/<category>-<name>.js`, declare `provides`/`needs` (and `excludes` if conflicts), **and add `<script src="modules/...">` to `index.html`** — registration required in both places, script order matters. No engine change needed.
- **Rules text**: use placeholders (`{tokensCount.X}`, `{label.part@N}`, `{symbol.X}`), provide `{IT,EN}` variants. Set `forCampaign` / `forMaps` to control eligibility. Don't hardcode counts.
- **Changing generation logic**: edit `js/` — algorithms in `mapgenerator.js` and `questgenerator.js`.
- **Determinism**: everything keys off seeds. Debug flags: `flags.debugQuest`, `flags.debugRender`, `quest._debug`.

## Read-first files

`README.md` (domain) → `js/modmanager.js` (`needs`/`provides` mental model) → `js/generator.js` (orchestration order) → `js/questgenerator.js` (`createRuleFromVersion`) → `modules/quests-default.js` (canonical data shape) → `modules/md2-hellscape.js` (`tokensMetadata`) → `js/labels.js` + `js/questrenderer.js` (placeholder resolution) → `index.html` (authoritative module load list).