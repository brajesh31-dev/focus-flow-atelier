# Focus Flow Atelier

![Original six-station focus flow study](site/art/flow.svg)

**A fictional interface notebook about actual sequential focus.** Focus Flow Atelier is an original editorial template and a working local demonstration of visual ordering versus document ordering. Six named native sample buttons have independently editable visual and DOM sequences, so you can experience the browser's real keyboard path. It is not a scanning service, WCAG certification tool, assistive-technology emulator, or production pattern for deliberately mismatched designs.

## Contents

- [Live studio](https://brajesh31-dev.github.io/focus-flow-atelier/)
- [Focus flow bench](site/lab.html)
- [Method and official guidance](site/method.html)
- [Model](docs/MODEL.md)
- [Design](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing](docs/TESTING.md)
- [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

## Explore actual focus behavior

The six labels are Title, Summary, Details, Preview, Confirm and Finish. They are fixed invented button names. The sample starts with visual and DOM sequence both following that order. Each is a genuine native button that records a local activation receipt when operated. No sample action submits, stores or sends information.

1. Select the visual sequence and Title. Move later. Summary now appears first visually, but Title remains first in the DOM.
2. Start focus trace. This explicitly moves focus to a visible starting paragraph, which is not in the ordinary Tab sequence. Press Tab six times to visit the actual native sample buttons in DOM order. Shift+Tab goes backward.
3. Notice that the observed path still begins Title, Summary, even though Summary is displayed first. The two-slot mismatch and one reversed pair are permutation receipts, not accessibility failure scores.
4. Align DOM to visual. The actual existing button elements are reinserted in the new DOM order, making Summary the first sample reached by ordinary Tab. Start a new trace to observe this.
5. Undo restores the previous pair of sequences. Align visual to DOM instead to align without changing the source order. Reset restores the opening order and clears history and trace.

| Scenario | DOM sequence start | Visual sequence start | Slot differences | Reversed pairs |
|---|---|---|---:|---:|
| Opening | Title, Summary | Title, Summary | 0 | 0 |
| Title moved later visually | Title, Summary | Summary, Title | 2 | 1 |
| Align DOM to visual | Summary, Title | Summary, Title | 0 | 0 |
| Completely reversed abstract example | Title … Finish | Finish … Title | 6 | 15 |

## Mechanism

The document permutation controls the order the six actual native buttons are appended to their container. The visual permutation controls bounded CSS order selectors through data-slot attributes. No positive tabindex changes sequential navigation; no keyboard handler intercepts Tab or creates a focus trap. The trace logs actual focus events only while explicitly recording. A trace may include pointer or programmatic focus events, so it is called an observed focus trace rather than a pure Tab capture. Each order change clears the trace; Stop ends recording without clearing observed events. At most 24 sample visits are retained.

The site's first ordinary keyboard target is a Skip to content hyperlink targeting a main landmark with tabindex −1. The isolated demonstration contains a separate, explicitly labelled trace-start paragraph. These two distinct navigation examples are exercised in the hosted browser contract.

```mermaid
flowchart LR
 A[Six synthetic control IDs] --> B[DOM permutation]
 A --> C[Visual permutation]
 B --> D[Actual native document order]
 C --> E[Bounded CSS order]
 B --> F[Permutation comparison]
 C --> F
 D --> G[Observed focus events]
 G --> H[Local trace receipt]
 F --> I[Slot differences and reversed pairs]
```

## Run locally

Serve the site directory over local HTTP. Runtime uses no external scripts, accounts, services or persistence. Node 24 runs the dependency-free model suite.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

The independent model oracle checks all 518,400 ordered pairs of six-item permutations and 8,640 adjacent move combinations. The hosted Chromium gate actually tests Tab, Shift+Tab, main skip-link activation, native real DOM order, geometric visual placement, local activation, editing, alignment, undo and reset over four widths and two motion settings. Hosted results and deployment are separately verified, not assumed.

## Scope and official context

W3C WAI explains that focus order need not always match visual order: sequences depend on preserving meaning and operability. Meaningful sequence and bypass blocks are related principles. The local toy counts measure only positional disagreements and pairwise order. No score, site-specific compliance finding, diagnostic of external pages or assistive-technology recording is made. All code, art and labels are independent original work. A public Framer listing supplies only broad quiet editorial hierarchy context. No commercial template copy or license grant is asserted.

## Verified live checkpoint — 2026-12-29

[Source commit 5e7b0c1](https://github.com/brajesh31-dev/focus-flow-atelier/commit/5e7b0c1cbaf7e98e6a5fa0d68ca5152fa373dc25) matched all 32 frozen files (48,261 bytes). [Pages verify and deploy](https://github.com/brajesh31-dev/focus-flow-atelier/actions/runs/52587498886) and [CodeQL](https://github.com/brajesh31-dev/focus-flow-atelier/actions/runs/52587498732) succeeded. Hosted Node passed six tests; Chromium passed all eight width/motion configurations, including actual first-keyboard-target skip link, native Tab and Shift+Tab. CodeQL reported 4/4 JavaScript files and 2/2 GitHub Actions files scanned, both result uploads successful. A separate independent breadth-first shortest-adjacent-swap oracle for 720 permutations compared all 518,400 order pairs, checked 8,640 reorder moves and bounded history, totaling 1,563,881 assertions on the uploaded model.

Direct live verification observed initial zero mismatches and zero reversed pairs, with Title then Summary geometrically left to right. Start moved actual focus to the visible sentinel with tabindex −1. Native Tab recorded Title, Summary, Details, Preview, Confirm, Finish in the real DOM sequence, then Shift+Tab returned to Confirm, recorded as visit seven. Enter activated Confirm locally. Moving Title one visual slot later exchanged their physical positions while retaining actual DOM order; the receipt showed two mismatches and one inversion and cleared the previous trace. Align DOM to visual changed actual button order, restored zero mismatches/inversions, and the next real Tab focused Summary. Undo restored the mismatch and Reset cleared the trace and restored initial alignment. Keyboard activation of the skip link focused main and updated the hash; no positive tabindex was present. Five canonical pages and the custom 404 rendered, original artwork loaded at intrinsic width 640, and no checked horizontal overflow or page-origin console error was observed. About, homepage, 16 topics and Discussions were confirmed; only main, zero open pull requests/issues, and zero displayed code, dependency, malware and secret alerts. This is an educational test checkpoint, not a compliance assessment, certification, or general security guarantee.
