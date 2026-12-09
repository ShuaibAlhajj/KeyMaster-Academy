# KeyMaster Academy

[Open KeyMaster Academy](https://shuaibalhajj.github.io/KeyMaster-Academy/)

A static, browser-only typing academy for learning English QWERTY and Arabic 101. KeyMaster focuses on deliberate movement and accuracy, then gradually builds fluency. It does not claim to measure a learner's physical finger use.

## Features

- Independent interface language (English LTR / Arabic RTL) and typing language.
- Eleven sequenced lessons for each language, moving from physical key groups to mixed, longer passages.
- A keyboard explorer that separates physical `KeyboardEvent.code` positions from layout-produced characters and shows Shift output and finger zones.
- Guided typing, free practice, timed practice, accuracy practice, and weak-key drills.
- Live five-character-word-equivalent WPM, attempted-keystroke accuracy, errors, elapsed time, and session history.
- Local progress, per-key error history, streaks, daily goal, theme choice, and JSON backup export.
- Cross-platform shortcut reference for Windows and macOS, with optional self-reported practice tracking.
- Responsive layout, visible focus, semantic controls, and reduced-motion support.

## Screenshots

The application has no screenshot assets committed yet. Open the static site to see the dashboard, keyboard explorer, lesson paths, and practice studio.

## Technology and architecture

No build step, framework, backend, database, or runtime dependency is required.

```text
index.html             App shell and semantic page sections
css/main.css           Design system, responsive layout, RTL, and themes
js/curriculum.js       Curated English and Arabic lessons and shortcut reference
js/keyboard.js         Physical-key map, outputs, and finger zones
js/typing.js           Typing feedback, metrics, and session completion
js/storage.js          Versioned localStorage progress and settings
js/app.js              Navigation, rendering, charts, and UI events
```

### Run locally

Open `index.html` in a modern browser, or serve this directory with any static file server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

### Keyboard layouts

The explorer uses physical key identifiers (`KeyboardEvent.code`) for positions, and stores separate outputs for English QWERTY and a common Arabic 101 mapping. Shift outputs are displayed separately. The browser cannot switch the operating system's input source; select the corresponding OS layout when practising, since `KeyboardEvent.key`/text input reflects the active system and browser. Output variants can differ between operating systems, keyboard hardware, and Arabic layout variants. Arabic diacritics and less common modifier outputs should be verified against the learner's actual system layout before relying on them.

The common Arabic 101 letter positions are based on the QWERTY physical rows: `ذ ض ص ث ق ف غ ع ه خ ح ج د`, `ش س ي ب ل ا ت ن م ك ط`, and `ئ ء ؤ ر لا ى ة و ز ظ`. This is a practical reference, not a guarantee of identical legends or outputs on every keyboard.

## Learning methodology

The curriculum uses a small number of new physical positions per early lesson, then revisits earlier positions in combinations and longer passages. Each lesson needs two consecutive sessions at or above 95% recorded accuracy before it is marked mastered and the next lesson unlocks. This is a product rule—not a validated universal mastery threshold. Accuracy can be affected by keyboard layout configuration and text entry behavior.

Per-key records include attempts, errors, observed accuracy, consecutive successful keystrokes, last practice date, a rule-based difficulty estimate, and a suggested review date. The configurable initial review intervals are same-session, 1, 3, 7, and 14 days; they are heuristic defaults, not scientifically optimal intervals for every learner. Weak-key sessions emphasize keys with repeated observed errors. The application cannot observe actual finger movement, posture, fatigue, or whether the learner used the recommended hand.

The pedagogical choices are informed by these sources; they support general practice principles, not specific claims that this exact course or schedule has been experimentally validated:

1. Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). “The role of deliberate practice in the acquisition of expert performance.” *Psychological Review, 100*(3), 363–406. https://doi.org/10.1037/0033-295X.100.3.363. Supports focused, effortful practice with feedback; it does not establish a universal number of hours or guarantee outcomes.
2. Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). “Distributed practice in verbal recall tasks: A review and quantitative synthesis.” *Psychological Bulletin, 132*(3), 354–380. https://doi.org/10.1037/0033-2909.132.3.354. A large review of spacing effects in verbal recall; it motivates revisiting material over time, but does not prescribe this app's intervals or directly validate typing drills.
3. Roediger, H. L., & Karpicke, J. D. (2006). “Test-enhanced learning: Taking memory tests improves long-term retention.” *Psychological Science, 17*(3), 249–255. https://doi.org/10.1111/j.1467-9280.2006.01693.x. Supports retrieval practice in the studied memory tasks; the app applies the broad idea through recall-based typing and review.
4. Sweller, J. (1988). “Cognitive load during problem solving: Effects on learning.” *Cognitive Science, 12*(2), 257–285. https://doi.org/10.1207/s15516709cog1202_4. Motivates limiting early task complexity; it is not direct evidence for a particular keyboard curriculum.
5. Fitts, P. M., & Posner, M. I. (1967). *Human Performance*. Brooks/Cole. Describes cognitive, associative, and autonomous phases of skill learning. The phases are used as a high-level design lens, not as a diagnostic model of an individual learner.
6. MacKenzie, I. S. (1992). “KSPC (keystrokes per character) as a characteristic of text entry techniques.” *Human Factors, 34*(1), 63–78. https://doi.org/10.1177/001872089203400105. Provides a text-entry efficiency measure and context for keyboard input; it is not evidence that a specific finger mapping is ergonomically optimal.

Product implementation of the principles: progressive key groups reduce early novelty; lessons combine newly introduced keys with older ones; the typing surface highlights each mismatch immediately; per-key mistakes shape weak-key drills; progress is mastery-gated rather than timer-gated; and short sessions can be revisited rather than treated as one continuous marathon.

## Progress and privacy

Data is stored in this browser under the versioned `keymaster-academy-v1` localStorage key. Settings, lesson attempts/mastery, sessions, key-level attempts, streak, and practice time remain on the device. Nothing is sent to a server. Export a JSON backup before clearing site data or changing browsers. The reset action deletes the local profile after confirmation. This is not a multi-user account system and local data can be edited by the device owner.

## GitHub Pages

The included `.github/workflows/pages.yml` publishes the repository root on each push to `main` and on manual workflow dispatch. It uses GitHub's official Pages configure, artifact upload, and deploy actions; there is no project build step. The workflow needs `pages: write` and `id-token: write`, and requests first-time Pages enablement. If repository policy blocks workflow-based enablement, open **Settings → Pages**, choose **GitHub Actions** as the build and deployment source, save, and rerun the workflow.

## Accessibility and known limitations

- Touch-typing instruction is most useful with a physical keyboard. Mobile users can read lessons and explore the UI, but touchscreen text entry does not teach physical finger placement.
- A normal browser cannot identify which finger was used, force a keyboard layout, guarantee OS-specific key output, or reliably intercept every shortcut (browsers reserve some combinations).
- Shortcuts are common starting points; applications and OS versions may override them.
- Shortcut completion is a self-report after practising in another application; the browser does not verify that a system shortcut actually ran.
- English and Arabic curriculum content and the mapped keyboard are intentionally finite first-release coverage. Function, navigation, and keypad keys are reference-only rather than typing exercises; Arabic Shift/diacritic outputs vary by system and require local verification.
- localStorage is per-browser and can be cleared or unavailable in restrictive/private contexts. No sync, account recovery, or cross-device backup exists.
- Speed and accuracy are practice indicators, not assessments of language ability or typing health. Take breaks and stop if typing causes discomfort.

## Future roadmap

Validate all Arabic modifier outputs against OS-specific layout tables; add explicit function/navigation/numpad tutorials; add curriculum content review with Arabic-speaking educators; improve local backup import and restore validation; and conduct usability and accessibility testing with learners across desktop and mobile devices.
