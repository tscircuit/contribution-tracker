# contribution tracker

[contributions.tscircuit.com](https://contributions.tscircuit.com) ・ [tscircuit.com](https://tscircuit.com) ・ [Contribution Overviews](./contribution-overviews/) ・ [Changelogs](./changelogs/)

Generates weekly contribution overviews for tscircuit contributors. Check out all
the [contribution overviews here](./contribution-overviews/)
You can find AI-generated monthly changelogs in the [changelogs directory](./changelogs/)

- All PRs in the tscircuit org are scanned/summarized via an LLM
- The LLM classifies each Diff/PR as into a set of attributes for scoring
- All the PRs, summaries, and classifications are organized into charts and tables for [the website](https://contributions.tscircuit.com)

> Want to run locally? See the [Development Section](#development)

## Contribution scoring and sponsorships

The monthly sponsorship cap is **$200 per contributor**, with a **$300 cap for `mohan-bee`**. The existing tiers determine the payout before the cap; the cap is not a guaranteed payment.

- Credit is based on useful project impact and relevant regression evidence. Standalone bug reproductions can earn at most two stars; genuine docs/test/CI-only repairs can earn at most one.
- Dependency/version adoption, payout bookkeeping, demonstrated no-ops and trivial maintenance receive no points.
- Missing required tests or relevant automated visual snapshots reduces the PR rating by one star level. Nonvisual fixes do not require screenshots. Core changes and regression tests do not receive extra impact multipliers.

Read the [contribution scoring and sponsorship guide](./docs/sponsorship-calculation-explanation.md) for examples, the points table, evidence requirements, review credit, monthly tiers and caps. Individual assessments are recorded in [pr-analysis](./pr-analysis/), and weekly totals appear in [contribution-overviews](./contribution-overviews/) and on [the tracker](https://contributions.tscircuit.com).

## Current Week

<!-- START_CURRENT_WEEK -->

# Contribution Overview 2026-11-24

The current week is shown below. There are 3 major sections:

- [Contributor Overview](#contributor-overview)
- [PRs by Repository](#prs-by-repository)
- [PRs by Contributor](#changes-by-contributor)
- [Scoring & Sponsorship Details](/docs/sponsorship-calculation-explanation.md)

## PRs by Repository

```mermaid
pie
    "tscircuit/circuit-to-svg" : 14
    "tscircuit/jlcsearch" : 1
    "tscircuit/tscircuit-desktop" : 7
    "tscircuit/circuit-json" : 6
    "tscircuit/circuit-json-util" : 2
    "tscircuit/motorcontrol" : 5
    "tscircuit/probe-robot-arm" : 1
    "tscircuit/devices.tscircuit.com" : 1
    "tscircuit/schematic-viewer" : 2
    "tscircuit/tscircuit" : 29
    "tscircuit/jscad-electronics" : 1
    "tscircuit/tscircuit.com" : 54
    "tscircuit/runframe" : 57
    "tscircuit/docs" : 2
    "tscircuit/kicad-to-circuit-json" : 11
    "tscircuit/tscircuit.com-landing" : 2
    "tscircuit/core" : 31
    "tscircuit/circuit-json-to-connectivity-map" : 4
    "tscircuit/tscircuit-autorouter" : 18
    "tscircuit/EEcircuit-engine" : 8
    "tscircuit/ngspice-spice-engine" : 6
    "tscircuit/bus-lanes-solver" : 10
    "tscircuit/circuit-json-to-spice" : 2
    "tscircuit/eval" : 40
    "tscircuit/cli" : 7
    "tscircuit/svg.tscircuit.com" : 16
    "tscircuit/signal-integrity-pipeline" : 25
    "tscircuit/compute-differential-pair-phase-skew" : 10
    "tscircuit/pcb-viewer" : 15
    "tscircuit/circuit-to-canvas" : 12
    "tscircuit/circuit-json-webgpu" : 12
    "tscircuit/tscircuit-pullrequest-deterministic-checks" : 7
    "tscircuit/schematic-trace-solver" : 9
    "tscircuit/test-github-automerge" : 2
    "tscircuit/circuit-json-to-kicad" : 3
    "tscircuit/circuit-json-to-footprinter" : 2
    "tscircuit/altiumts" : 6
    "tscircuit/easyeda-converter" : 1
    "tscircuit/circuit-json-to-gerber" : 2
    "tscircuit/high-density-b01" : 2
    "tscircuit/3d-viewer-placement-editor" : 5
    "tscircuit/3d-viewer" : 1
    "tscircuit/kicadts" : 2
    "tscircuit/altium-to-circuit-json" : 4
    "tscircuit/circuit-json-to-altium" : 12
    "tscircuit/high-density-repair03" : 1
    "tscircuit/contribution-tracker" : 1
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [0hmX](#0hmX) | 19 | 32 | 48 | 153 | 👑👑 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 10 | 12 | 31 | 77 | ⭐⭐⭐ |
| [imrishabh18](#imrishabh18) | 10 | 3 | 7 | 54 | ⭐⭐⭐ |
| [seveibar](#seveibar) | 4 | 6 | 15 | 41 | ⭐⭐ |
| [AnasSarkiz](#AnasSarkiz) | 6 | 2 | 4 | 33 | ⭐⭐ |
| [rushabhcodes](#rushabhcodes) | 0 | 5 | 25 | 23 | ⭐⭐ |
| [MustafaMulla29](#MustafaMulla29) | 1 | 3 | 10 | 21 | ⭐⭐ |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 207 | 12.5 | ⭐⭐ |
| [Abse2001](#Abse2001) | 2 | 0 | 1 | 10 | ⭐ |
| [mohan-bee](#mohan-bee) | 1 | 1 | 1 | 7 | ⭐ |
| [GokulPandi-M](#GokulPandi-M) | 0 | 1 | 1 | 3 |  |
| [tranhoangtu-it](#tranhoangtu-it) | 0 | 1 | 0 | 2 |  |
| [camdi2002](#camdi2002) | 0 | 1 | 0 | 2 |  |
| [hrithik18k](#hrithik18k) | 0 | 0 | 1 | 1 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|
| [0hmX](#0hmX) | 5 | 2 | 5 | 60.0% |
| [imrishabh18](#imrishabh18) | 5 | 1 | 6 | 80.0% |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 3 | 0 | 3 | 100.0% |
| [Abse2001](#Abse2001) | 2 | 0 | 2 | 100.0% |
| [mohan-bee](#mohan-bee) | 1 | 0 | 1 | 100.0% |
| [MustafaMulla29](#MustafaMulla29) | 1 | 1 | 0 | 0.0% |
| [tranhoangtu-it](#tranhoangtu-it) | 1 | 0 | 1 | 100.0% |

<details>
<summary>0hmX SPR PRs (5)</summary>

- [#1234](https://github.com/tscircuit/pcb-viewer/pull/1234) Add a differential pair phase skew toggle to PCBViewer
- [#1244](https://github.com/tscircuit/pcb-viewer/pull/1244) Regenerate phase skew fixtures with core 0.0.2483
- [#1051](https://github.com/tscircuit/circuit-json/pull/1051) Add pcb_differential_pair_phase_skew element
- [#5969](https://github.com/tscircuit/core/pull/5969) Save existing copper crossings as through-pad points
- [#5886](https://github.com/tscircuit/core/pull/5886) Wait for placement and footprints before rendering teardrops

</details>

<details>
<summary>imrishabh18 SPR PRs (5)</summary>

- [#4196](https://github.com/tscircuit/tscircuit-autorouter/pull/4196) Optimize autorouting DRC endpoint lookups and board-edge checks
- [#4192](https://github.com/tscircuit/tscircuit-autorouter/pull/4192) Respect board edges during Pipeline 9 B01 routing
- [#4191](https://github.com/tscircuit/tscircuit-autorouter/pull/4191) Complete Pipeline 9 regional repair before selecting validated routes
- [#4184](https://github.com/tscircuit/tscircuit-autorouter/pull/4184) Keep explicit-width trace pairs when routing a shared net
- [#31](https://github.com/tscircuit/high-density-b01/pull/31) Constrain B01 routing to physical board geometry

</details>

<details>
<summary>ShiboSoftwareDev SPR PRs (3)</summary>

- [#5844](https://github.com/tscircuit/core/pull/5844) Use source-owned connectivity to detect the NEMA8 TVS short
- [#5867](https://github.com/tscircuit/core/pull/5867) fix: warn when voltage overrides peakToPeakVoltage
- [#70](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/70) Preserve intended source nets when attaching PCB references

</details>

<details>
<summary>Abse2001 SPR PRs (2)</summary>

- [#5929](https://github.com/tscircuit/cli/pull/5929) Sign in to CircuitHub with OAuth and renew tokens automatically
- [#31](https://github.com/tscircuit/tscircuit-desktop/pull/31) Add CircuitHub OAuth sign-in and quotes to desktop and web

</details>

<details>
<summary>mohan-bee SPR PRs (1)</summary>

- [#5939](https://github.com/tscircuit/core/pull/5939) Correct internal via directions when reversing PCB routes

</details>

<details>
<summary>MustafaMulla29 SPR PRs (1)</summary>

- [#42](https://github.com/tscircuit/tscircuit-desktop/pull/42) Ship KiCad symbol text placement and unit letters in Desktop

</details>

<details>
<summary>tranhoangtu-it SPR PRs (1)</summary>

- [#5944](https://github.com/tscircuit/cli/pull/5944) fix(build): preserve board design rules in generated .kicad_pro (#4716)

</details>

> Note: AI evaluates PRs and assigns 1-3 star ratings automatically. 4 and 5 star ratings require manual staff review.

## Review Table

[reviews-received-hover]: ## "Number of reviews received for PRs for this contributor"
[approvals-received-hover]: ## "Number of approvals received for PRs this contributor authored"
[rejections-received-hover]: ## "Number of rejections received for PRs this contributor authored"
[prs-opened-hover]: ## "Number of PRs opened by this contributor"
[issues-created-hover]: ## "Number of issues created by this contributor"

| Contributor | Reviews Received | Approvals Received | Rejections Received | Approvals | Rejections Given | PRs Opened | PRs Merged | Issues Created |
|---|---|---|---|---|---|---|---|---|
| [0hmX](#0hmX) | 43 | 13 | 0 | 22 | 0 | 156 | 102 | 0 |
| [5ym](#5ym) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Abse2001](#Abse2001) | 3 | 3 | 0 | 4 | 0 | 22 | 3 | 0 |
| [AJ0070](#AJ0070) | 1 | 0 | 1 | 0 | 0 | 8 | 0 | 0 |
| [AnasSarkiz](#AnasSarkiz) | 9 | 9 | 0 | 2 | 0 | 19 | 12 | 0 |
| [ashtygn](#ashtygn) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [bhatipoglu](#bhatipoglu) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Burapa-J](#Burapa-J) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [camdi2002](#camdi2002) | 0 | 0 | 0 | 0 | 0 | 835 | 1 | 0 |
| [danielneuron](#danielneuron) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [devbox-zero-ops](#devbox-zero-ops) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [draarivpatel-ui](#draarivpatel-ui) | 147 | 0 | 0 | 0 | 0 | 147 | 0 | 0 |
| [Dynamite2003](#Dynamite2003) | 4 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [frds3445](#frds3445) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [GokulPandi-M](#GokulPandi-M) | 5 | 3 | 2 | 0 | 0 | 4 | 2 | 0 |
| [Harshit-149](#Harshit-149) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [houzhongyu](#houzhongyu) | 1 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [hrithik18k](#hrithik18k) | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| [huyvv533](#huyvv533) | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| [iisswwhh](#iisswwhh) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 8 | 7 | 0 | 18 | 3 | 29 | 20 | 0 |
| [kheproct43-ui](#kheproct43-ui) | 0 | 0 | 0 | 0 | 0 | 15 | 0 | 0 |
| [KrishnaX12](#KrishnaX12) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [lazarusneonlab-tech](#lazarusneonlab-tech) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [LeVietXuanKG](#LeVietXuanKG) | 0 | 0 | 0 | 0 | 0 | 7 | 0 | 0 |
| [LFC1Poker](#LFC1Poker) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [mikihirokami-maker](#mikihirokami-maker) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 27 | 0 | 0 |
| [mohan-bee](#mohan-bee) | 3 | 2 | 0 | 0 | 0 | 10 | 3 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 14 | 4 | 1 | 9 | 1 | 24 | 14 | 0 |
| [nanemones](#nanemones) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [NavaneethKSD](#NavaneethKSD) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [ngocsontran208-cyber](#ngocsontran208-cyber) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [RainyMarks](#RainyMarks) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [rushabhcodes](#rushabhcodes) | 32 | 18 | 1 | 3 | 0 | 59 | 30 | 0 |
| [seveibar](#seveibar) | 2 | 0 | 0 | 19 | 1 | 41 | 25 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 28 | 27 | 0 | 10 | 0 | 193 | 53 | 0 |
| [siribi007-del](#siribi007-del) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [sqa2022](#sqa2022) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [tranhoangtu-it](#tranhoangtu-it) | 4 | 1 | 0 | 0 | 0 | 12 | 1 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 246 | 207 | 0 |
| [Uri3lArchangel](#Uri3lArchangel) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [wcy-wcy1](#wcy-wcy1) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [wenayy](#wenayy) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [yaoyanweb](#yaoyanweb) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [z99wE](#z99wE) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [zhitongblog](#zhitongblog) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [zk16k123-svg](#zk16k123-svg) | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |

## Changes by Repository

### [tscircuit/circuit-to-svg](https://github.com/tscircuit/circuit-to-svg)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#1008](https://github.com/tscircuit/circuit-to-svg/pull/1008) | 🐳 Major | ⭐⭐⭐ | seveibar | The Arduino Uno USB interface has seven global labels on adjacent ATmega16U2 pins. Their wire anchors are correct, but the default label frame overlaps the next row. The schematic also marks the oscillator resistor R1 do not populate. These two details are from the full Arduino Uno root sheet. Each row compares KiCads native SVG plot, the released tscircuit rendering, and the combined importer and renderer changes. !KiCad, previous tscircuit render, and fixed tscircuit render of R1 and the seven labels on U3(https:github.comuser-attachmentsassets80102232-da79-47f9-a824-16d22f29f254) Use each labels explicit font size for its text, outline, stroke and bounds, including rotated labels. Labels with no size keep the existing dimensions. Draw a red X over unpopulated schematic components and dim the symbol underneath. Schematic-only designs use their own DNP flag. When that flag is absent, a linked PCB component can supply the placement status. The snapshot uses the resistor, crystal and microcontroller from the Uno importer fixture(https:github.comtscircuitkicad-to-circuit-jsonpull335). The regression measures the gap between all seven outlines, including their strokes, and checks that only R1 receives the cross. It also exercises physical units, all four label orientations, PCB fallback and a symbol with an offset origin.  Before  After   ---  ---   !U3 labels and R1 before(https:raw.githubusercontent.comtscircuitcircuit-to-svgc8fd2cce74dbeb0f86096c1ed68d7fbcc16bc959testssch__snapshots__arduino-uno-label-size-and-dnp.snap.svg)  !U3 labels and R1 after(https:raw.githubusercontent.comtscircuitcircuit-to-svg0b053a111e4b2b6e9e3b3ad553af4f368fb59460testssch__snapshots__arduino-uno-label-size-and-dnp.snap.svg)  Verified locally with all 127 schematic tests, TypeScript and the package build. The linked schema(https:github.comtscircuitcircuit-jsonpull1065) and unit conversion(https:github.comtscircuitcircuit-json-utilpull333) previews are pinned by commit for cross-repository testing. |
| [#987](https://github.com/tscircuit/circuit-to-svg/pull/987) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes argument overflow when rendering large simulation graphs by calculating min and max values in a loop instead of using spread syntax with Math.min and Math.max. |
| [#1001](https://github.com/tscircuit/circuit-to-svg/pull/1001) | 🐙 Minor | ⭐⭐ | 0hmX | Scale phase-skew colors from white to blue or red using the pairs source_bus.max_length_skew. Use 2 mm when the bus or limit is missing. Split segments at the limit so the color stays saturated beyond it. A zero limit gives every nonzero skew full color. |
| [#984](https://github.com/tscircuit/circuit-to-svg/pull/984) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes rendering issues with phase skew fades in SVG by adjusting stroke widths and gradient handling for differential pairs. |
| [#983](https://github.com/tscircuit/circuit-to-svg/pull/983) | 🐙 Minor | ⭐⭐ | 0hmX | Reproduces the phase skew fade seams in SVG rendering to match the KiCad reference, ensuring accurate visual representation of circuit elements. |

<details>
<summary>🐌 Tiny Contributions (9)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#986](https://github.com/tscircuit/circuit-to-svg/pull/986) | 🐌 Tiny | ShiboSoftwareDev | Reproduces the NodeV8 failure when rendering a saved waveform with 200,001 samples, asserting the current failure without changing production code. |
| [#990](https://github.com/tscircuit/circuit-to-svg/pull/990) | 🐌 Tiny | 0hmX | Bump tscircuit to 0.0.3295, which depends on core 0.0.2483 with the phase skew continuity fix |
| [#989](https://github.com/tscircuit/circuit-to-svg/pull/989) | 🐌 Tiny | 0hmX | Bumps tscircuitcore to version 0.0.2483 to fix phase skew continuity issues in circuit rendering, eliminating skew jumps at touching segments. |
| [#975](https://github.com/tscircuit/circuit-to-svg/pull/975) | 🐌 Tiny | 0hmX | Adds functionality to visualize differential pair phase skew in PCB SVGs by coloring skew segments based on their phase relationship, enhancing the representation of signal integrity in PCB designs. |
| [#972](https://github.com/tscircuit/circuit-to-svg/pull/972) | 🐌 Tiny | 0hmX | Update the development dependency to 0.0.562 so the renderer can use the published phase skew element types. |
| [#969](https://github.com/tscircuit/circuit-to-svg/pull/969) | 🐌 Tiny | 0hmX | Removes the differential pair phase skew overlay (showDifferentialPairPhaseSkew, phaseSkewColors) along with its dependency on circuit-json-to-differential-pair-phase-skew. |
| [#973](https://github.com/tscircuit/circuit-to-svg/pull/973) | 🐌 Tiny | 0hmX | Updates the fixture toolchain to tscircuit 0.0.3293, allowing for proper rendering of routed vias with specified dimensions and revised clearance messages. |
| [#970](https://github.com/tscircuit/circuit-to-svg/pull/970) | 🐌 Tiny | 0hmX | Removes the tscircuit-phase-skew-fixtures dev dependency, which was only used for phase skew tests that are being deleted in a separate PR. |
| [#974](https://github.com/tscircuit/circuit-to-svg/pull/974) | 🐌 Tiny | 0hmX | Adds core 0.0.2478 as a development dependency to enable the TSX fixtures to produce stored phase skew segments. |

</details>

### [tscircuit/jlcsearch](https://github.com/tscircuit/jlcsearch)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#667](https://github.com/tscircuit/jlcsearch/pull/667) | 🐳 Major | ⭐⭐⭐ | seveibar | Adds manufacturer filtering to the microcontroller list, allowing users to filter results based on manufacturer names from the catalog. |

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#39](https://github.com/tscircuit/tscircuit-desktop/pull/39) | 🐳 Major | ⭐⭐⭐ | seveibar | Desktop can now open Altium boards, schematic sheets, and projects from the File menu, command palette, or Files panel. Open a .PcbDoc or .SchDoc to preview it as Circuit JSON. The PCB and Schematic tabs follow the projects document references across names and folders. If several sheets match, the tab opens the project list. Same-named companions also work without a project file. Open a .PrjPcb to choose from the projects boards and sheets, including documents in subfolders. Chat targets the selected native file. ASCII files keep their original source and refresh after edits. Compound-binary files open for viewing. Editing one requires an ASCII copy. |
| [#38](https://github.com/tscircuit/tscircuit-desktop/pull/38) | 🐳 Major | ⭐⭐⭐ | seveibar | Desktop can now open a native KiCad design from its File menu, command palette, or workspace file tree. The file opens beside a chat that can edit the original design in its folder. The viewer converts boards, schematics, footprints, symbol libraries, and paired project files to Circuit JSON in a local worker. Source shows the original KiCad text. The preview refreshes after agent changes or when the app regains focus. The Schematic tab opens the associated native schematic from a KiCad board or project. Desktop first checks for a same-named schematic in the folder, then for the root sheet identified by the boards footprint paths. The PCB tab returns to the board, and the active filename follows the selection in both Source and chat. I opened the Arduino Uno PCB through the macOS file picker and verified its traces, pads, and silkscreen in the PCB viewer. Tests cover each native format, switching chat targets, refresh after an edit, and error recovery. A signed-in Codex turn changed the boards revision text from RevC to RevD. The native file differed by exactly one byte, KiCad 10.0.3 exported it successfully, and conversion retained the updated label on bottom copper.  Native KiCad source  PCB preview   ---  ---   !KiCad board source(https:github.comuser-attachmentsassets9a232865-f21e-4c43-80e7-339b9c9a7966)  !Rendered Arduino Uno PCB(https:github.comuser-attachmentsassets67cfab51-c1ce-4274-9bd0-e6a94ed59f42)   PCB with its Schematic tab  Opened native schematic   ---  ---   !PCB with linked schematic(https:github.comuser-attachmentsassets427e65c4-fd3b-4de0-b5c2-72703ace0e88)  !Native Arduino Uno schematic(https:github.comuser-attachmentsassetsb7b9da9c-9728-41d4-ab3f-f15fb2cec09a)  Implemented with GPT-6 in Codex. |
| [#35](https://github.com/tscircuit/tscircuit-desktop/pull/35) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Fixes the issue where saved Circuit JSON files opened as text instead of displaying the schematic and simulation view in the circuit viewer. |
| [#31](https://github.com/tscircuit/tscircuit-desktop/pull/31) | 🐳 Major | ⭐⭐⭐ | Abse2001 | Add CircuitHub OAuth sign-in and manufacturing quotes for completed boards in desktop and browser previews. CircuitHub opens in its own app tab with account settings, named projects, a comparison table and project-local quote history. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#41](https://github.com/tscircuit/tscircuit-desktop/pull/41) | 🐌 Tiny | seveibar | Updates the native KiCad worker to kicad-to-circuit-json 0.0.155 with circuit-json 0.0.564 and circuit-json-util 0.0.137, ensuring proper rendering of global-label font size and do-not-populate flags in standalone schematics. |
| [#36](https://github.com/tscircuit/tscircuit-desktop/pull/36) | 🐌 Tiny | ShiboSoftwareDev | Moves Desktop-owned tests into a dedicated directory, separating them from production source code, while updating imports and CI commands accordingly. |
| [#34](https://github.com/tscircuit/tscircuit-desktop/pull/34) | 🐌 Tiny | ShiboSoftwareDev | Reproduces the issue where completed simulation results cannot be opened after a report edit invalidates the source reuse. |

</details>

### [tscircuit/circuit-json](https://github.com/tscircuit/circuit-json)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#1051](https://github.com/tscircuit/circuit-json/pull/1051) | 🐳 Major | ⭐⭐⭐ | 0hmX | Adds pcb_differential_pair_phase_skew element to store phase skew along routed differential pairs for accurate rendering in KiCad. |
| [#1065](https://github.com/tscircuit/circuit-json/pull/1065) | 🐙 Minor | ⭐⭐ | seveibar | Adds optional font size to schematic net labels and a do-not-place flag for schematic components, preserving important KiCad data when importing. |

<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1069](https://github.com/tscircuit/circuit-json/pull/1069) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#1066](https://github.com/tscircuit/circuit-json/pull/1066) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#1053](https://github.com/tscircuit/circuit-json/pull/1053) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#1068](https://github.com/tscircuit/circuit-json/pull/1068) | 🐌 Tiny | Abse2001 | Adds an optional corner_radius to pcb_solder_paste with shape: rect and shape: rotated_rect. |

</details>

### [tscircuit/circuit-json-util](https://github.com/tscircuit/circuit-json-util)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#333](https://github.com/tscircuit/circuit-json-util/pull/333) | 🐙 Minor | ⭐⭐ | seveibar | Adds functionality to scale net label font sizes with schematic units and bounds, improving the rendering of net labels in KiCad imports. |
| [#326](https://github.com/tscircuit/circuit-json-util/pull/326) | 🐙 Minor | ⭐⭐ | seveibar | Indexes differential-pair measurements and samples phase skew on picked copper, allowing renderers to iterate this index and enabling interactive viewers to query signed differences in millimeters at the nearest picked trace on the active copper layer. |

### [tscircuit/motorcontrol](https://github.com/tscircuit/motorcontrol)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#59](https://github.com/tscircuit/motorcontrol/pull/59) | 🐙 Minor | ⭐⭐ | seveibar | Removes the quarter-turn prompt from the landing page, guided setup, and both downloadable NEMA17 manuals, replacing it with a short 20-step move at existing speed. |

<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#64](https://github.com/tscircuit/motorcontrol/pull/64) | 🐌 Tiny | seveibar | Remove the v4 enclosure for PCB v1.0.57 from the Assets page and the published catalog. This retires the STEP and STL downloads for the plain cover, sticker-pocket cover, and bottom housing. The mechanical README links to the archived exports alongside the original CadQuery source and fit notes. The v1.0.58 flat-top enclosure keeps its cover and spacer downloads. Its listing now also links to the single-label and 60-up PDFs. A redirect preserves existing links to the shared label artwork. Verified the TypeScript checks, a reproducible build of the static assets and dashboard CSS, all 52 Python tests, the native host tests, and the JavaScript dashboard tests. On the Assets preview, all six retired CAD URLs and their catalog return 404. The current flat-top cover and tray both open in the 3D viewer. The shared label files download correctly from their new URLs and the old label links redirect there. |
| [#58](https://github.com/tscircuit/motorcontrol/pull/58) | 🐌 Tiny | seveibar | Follow-up to 57. The LEDs sit about 5.4 mm below the roof, so the top holes only show them from nearly straight above. This adds a notch in the side wall beside each LED so they are visible from the side too. Not printed or test-fitted yet. |
| [#57](https://github.com/tscircuit/motorcontrol/pull/57) | 🐌 Tiny | seveibar | Adds a printable spacer tray and cover for the RP2040 motor-controller PCB v1.0.58 to the Assets page. Nothing has been printed or test-fitted yet. |
| [#61](https://github.com/tscircuit/motorcontrol/pull/61) | 🐌 Tiny | seveibar | Adds a two-piece rear enclosure for the NEMA23 controller marked REV N  PROTOTYPE, v1.4.27. The 56 mm scalloped PCB uses four 4 mm holes on a 50  32 mm rear pattern. The spring clamp and both USB-C ports are accessible with the cover installed. PCB design(https:tscircuit.comimrishabh18nema-23-stepper-controller?version1.4.27pcb) The R2 cover has a continuous 1.8 mm roof over the driver and buzzer and pairs with the R1 tray. The Motorcontrol Assets page includes a print-oriented 3MF with both parts, plus individual STEP and STL downloads and rotatable previews. The CAD source includes the release-specific component envelopes, fastener stack and assembly notes. Mounting and print guide(https:github.comtscircuitmotorcontroltree6ee5f9df746d5c56fac4f6b3d0d1657d905501a8mechanicalnema23-enclosure) !Assembled and exploded views of the enclosure on the NEMA23 motor(https:raw.githubusercontent.comtscircuitmotorcontrol6ee5f9df746d5c56fac4f6b3d0d1657d905501a8docsnema23-enclosureassembly.webp)  Verification Checked the PCB outline, 135 component envelopes, solder tails, screw bores, terminal service access and both USB plug paths. Minimum nominal gap is 0.70 mm at the terminal. The bulk capacitor has 3.0 mm of roof clearance. Reimported both STEP solids and checked that each STL is a single watertight body. The two 3MF objects match the oriented STL meshes vertex for vertex. Bambu Studio sliced the published 3MF with supports off at 0.20 mm on the X1 Carbon PETG HF profile. Estimate for both parts is 40 minutes and 22 g. Ran the asset type checks, static build and Python tests, and opened both WebGL previews at desktop and mobile widths. This is an R2 fit-test assembly. The motors screw engagement, printed fit and temperatures under load need a bench check. |

</details>

### [tscircuit/probe-robot-arm](https://github.com/tscircuit/probe-robot-arm)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#1](https://github.com/tscircuit/probe-robot-arm/pull/1) | 🐙 Minor | ⭐⭐ | seveibar | Rigid Base 3 Adds a compact version of the cylindrical flying-probe arm. Its internal ring and deck are each single-piece, 244 mm diameter prints. The centered parts leave 6 mm on each side of a P2S bed. The 216T ring works with the module-1 12T pinion at 102 mm center distance for an 18:1 reduction. The fixed base relocates the motor and four rollers. The 244 mm square stand, reduced cage footprint and ten mounting positions match the deck. The one-piece cage is 324 mm tall and needs a taller printer.  Checks Sliced both plates of the editable Bambu Studio project with the P2S 0.4 mm preset, a 0.20 mm layer height, Generic PETG and a 3 mm outer brim. Verified solid, bed-oriented STL meshes, the six ring bolt interfaces, ten cage feet and full linear travel. Checked 65 gear phases, nine linear poses, 24 base angles and ten service explosion stages. Loaded all five site views and checked the compact assembly, gearing, navigation and mobile layout in Chromium. Rigid Base 2s rebuilt cage volume also matches its published CAD. Physical printing and testing are pending. |

### [tscircuit/devices.tscircuit.com](https://github.com/tscircuit/devices.tscircuit.com)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#4](https://github.com/tscircuit/devices.tscircuit.com/pull/4) | 🐙 Minor | ⭐⭐ | seveibar | Updates the limit-switch mounting drawing to use released CAD geometry, correcting the model height and ensuring consistent rendering across sheets. |

### [tscircuit/schematic-viewer](https://github.com/tscircuit/schematic-viewer)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#332](https://github.com/tscircuit/schematic-viewer/pull/332) | 🐌 Tiny | seveibar | Updates the schematic viewer to use the KiCad label size and DNP renderer, marking unpopulated components with a red cross and updating dependencies for schema and unit conversion. |
| [#328](https://github.com/tscircuit/schematic-viewer/pull/328) | 🐌 Tiny | ShiboSoftwareDev | Update schematic-viewers exact circuit-to-svg dependency from 0.0.445 to the published 0.0.469 release containing the large-waveform fix. Also align circuit-json to 0.0.562 and tscircuitcircuit-json-util to 0.0.135. |

</details>

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (29)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6655](https://github.com/tscircuit/tscircuit/pull/6655) | 🐌 Tiny | seveibar | A native KiCad schematic opened with tscircuit now keeps its label sizes and shows a cross on do-not-populate symbols. |
| [#6637](https://github.com/tscircuit/tscircuit/pull/6637) | 🐌 Tiny | ShiboSoftwareDev | Updates core and eval dependencies to newer versions and excludes a specific helper from synchronization to resolve dependency issues. |
| [#6653](https://github.com/tscircuit/tscircuit/pull/6653) | 🐌 Tiny | 0hmX | Updates the circuit-to-svg dependency from version 0.0.463 to 0.0.472 to expose the PCB renderer that draws stored differential pair phase skew. |
| [#6663](https://github.com/tscircuit/tscircuit/pull/6663) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6661](https://github.com/tscircuit/tscircuit/pull/6661) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6660](https://github.com/tscircuit/tscircuit/pull/6660) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli package from version 0.1.2491 to 0.1.2492 |
| [#6659](https://github.com/tscircuit/tscircuit/pull/6659) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6658](https://github.com/tscircuit/tscircuit/pull/6658) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6656](https://github.com/tscircuit/tscircuit/pull/6656) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6649](https://github.com/tscircuit/tscircuit/pull/6649) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli package to version 0.1.2490 in package.json |
| [#6647](https://github.com/tscircuit/tscircuit/pull/6647) | 🐌 Tiny | tscircuitbot | Updates the versions of several dependencies in the package.json file. |
| [#6639](https://github.com/tscircuit/tscircuit/pull/6639) | 🐌 Tiny | tscircuitbot | Updates the versions of tscircuitcore from 0.0.2480 to 0.0.2483, tscircuitrunframe from 0.0.3338 to 0.0.3344, and circuit-json-to-spice from 0.0.50 to 0.0.51, ensuring compatibility with the schematic-viewer and other dependencies. |
| [#6654](https://github.com/tscircuit/tscircuit/pull/6654) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6652](https://github.com/tscircuit/tscircuit/pull/6652) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6651](https://github.com/tscircuit/tscircuit/pull/6651) | 🐌 Tiny | tscircuitbot | Updates various package dependencies to their latest versions in package.json |
| [#6648](https://github.com/tscircuit/tscircuit/pull/6648) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6646](https://github.com/tscircuit/tscircuit/pull/6646) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6645](https://github.com/tscircuit/tscircuit/pull/6645) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6644](https://github.com/tscircuit/tscircuit/pull/6644) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6643](https://github.com/tscircuit/tscircuit/pull/6643) | 🐌 Tiny | tscircuitbot | Updates the version of the tscircuiteval and tscircuitrunframe packages in package.json |
| [#6642](https://github.com/tscircuit/tscircuit/pull/6642) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6641](https://github.com/tscircuit/tscircuit/pull/6641) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6640](https://github.com/tscircuit/tscircuit/pull/6640) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3294 to 0.0.3295 in package.json |
| [#6638](https://github.com/tscircuit/tscircuit/pull/6638) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6631](https://github.com/tscircuit/tscircuit/pull/6631) | 🐌 Tiny | tscircuitbot | Bumps tscircuitcore from 0.0.2473 to 0.0.2475 and updates tscircuitrunframe from 0.0.3333 to 0.0.3334, ensuring all package versions are verified and CI gates are met. |
| [#6636](https://github.com/tscircuit/tscircuit/pull/6636) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6635](https://github.com/tscircuit/tscircuit/pull/6635) | 🐌 Tiny | tscircuitbot | Updates the versions of tscircuitcore and tscircuiteval packages, and synchronizes the ngspice-spice-engine version. |
| [#6632](https://github.com/tscircuit/tscircuit/pull/6632) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6662](https://github.com/tscircuit/tscircuit/pull/6662) | 🐌 Tiny | MustafaMulla29 | Updates KiCad symbol text placement and unit letters in tscircuit to align with KiCads rendering, specifically for multi-unit parts. |

</details>

### [tscircuit/jscad-electronics](https://github.com/tscircuit/jscad-electronics)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#519](https://github.com/tscircuit/jscad-electronics/pull/519) | 🐌 Tiny | seveibar | Implements five vendor-neutral mechanical dimensions for USB-C connectors, enhancing the rendering of the shell, cavity, and tongue based on specified measurements. |

</details>

### [tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#6142](https://github.com/tscircuit/tscircuit.com/pull/6142) | 🐳 Major | ⭐⭐⭐ | 0hmX | Adds a section to the server-rendered package page that provides usage instructions for the tscircuit CLI, including commands for cloning and adding packages. |

<details>
<summary>🐌 Tiny Contributions (53)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6151](https://github.com/tscircuit/tscircuit.com/pull/6151) | 🐌 Tiny | seveibar | Add Shop beside Docs in the shared desktop and mobile navigation and in the Explore footer. Both links open the tscircuit storefront at https:shop.tscircuit.com. |
| [#6144](https://github.com/tscircuit/tscircuit.com/pull/6144) | 🐌 Tiny | 0hmX | Bumps circuit-json to version 0.0.563 to resolve build failures in Vercel caused by an export issue with the previous version. |
| [#6164](https://github.com/tscircuit/tscircuit.com/pull/6164) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3361 to 0.0.3362 |
| [#6162](https://github.com/tscircuit/tscircuit.com/pull/6162) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3359 to 0.0.3360 in package.json |
| [#6161](https://github.com/tscircuit/tscircuit.com/pull/6161) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package version from 0.0.1870 to 0.0.1871 in package.json |
| [#6159](https://github.com/tscircuit/tscircuit.com/pull/6159) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1869 to 0.0.1870 |
| [#6163](https://github.com/tscircuit/tscircuit.com/pull/6163) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3360 to 0.0.3361 |
| [#6160](https://github.com/tscircuit/tscircuit.com/pull/6160) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3358 to 0.0.3359 |
| [#6158](https://github.com/tscircuit/tscircuit.com/pull/6158) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6157](https://github.com/tscircuit/tscircuit.com/pull/6157) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1868 to 0.0.1869 |
| [#6155](https://github.com/tscircuit/tscircuit.com/pull/6155) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6147](https://github.com/tscircuit/tscircuit.com/pull/6147) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1865 to 0.0.1866 |
| [#6153](https://github.com/tscircuit/tscircuit.com/pull/6153) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1867 to 0.0.1868 |
| [#6148](https://github.com/tscircuit/tscircuit.com/pull/6148) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3352 to 0.0.3353 |
| [#6146](https://github.com/tscircuit/tscircuit.com/pull/6146) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3351 to 0.0.3352 |
| [#6145](https://github.com/tscircuit/tscircuit.com/pull/6145) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1864 to 0.0.1865 in the package.json file. |
| [#6140](https://github.com/tscircuit/tscircuit.com/pull/6140) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3350 to 0.0.3351 |
| [#6135](https://github.com/tscircuit/tscircuit.com/pull/6135) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package to version 0.0.3348 in package.json |
| [#6132](https://github.com/tscircuit/tscircuit.com/pull/6132) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3345 to 0.0.3346 in package.json |
| [#6122](https://github.com/tscircuit/tscircuit.com/pull/6122) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6154](https://github.com/tscircuit/tscircuit.com/pull/6154) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6152](https://github.com/tscircuit/tscircuit.com/pull/6152) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package to version 0.0.3355 |
| [#6150](https://github.com/tscircuit/tscircuit.com/pull/6150) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3353 to 0.0.3354 |
| [#6149](https://github.com/tscircuit/tscircuit.com/pull/6149) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1866 to 0.0.1867 in the package.json file. |
| [#6139](https://github.com/tscircuit/tscircuit.com/pull/6139) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3349 to 0.0.3350 in package.json |
| [#6138](https://github.com/tscircuit/tscircuit.com/pull/6138) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package version from 0.0.1863 to 0.0.1864 in package.json |
| [#6137](https://github.com/tscircuit/tscircuit.com/pull/6137) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6136](https://github.com/tscircuit/tscircuit.com/pull/6136) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1862 to 0.0.1863 in the package.json file. |
| [#6134](https://github.com/tscircuit/tscircuit.com/pull/6134) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3346 to 0.0.3347 in package.json |
| [#6131](https://github.com/tscircuit/tscircuit.com/pull/6131) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package version from 0.0.1860 to 0.0.1861 in package.json |
| [#6130](https://github.com/tscircuit/tscircuit.com/pull/6130) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3344 to 0.0.3345 |
| [#6128](https://github.com/tscircuit/tscircuit.com/pull/6128) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package version from 0.0.1859 to 0.0.1860 |
| [#6127](https://github.com/tscircuit/tscircuit.com/pull/6127) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3342 to 0.0.3343 |
| [#6126](https://github.com/tscircuit/tscircuit.com/pull/6126) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package to version 0.0.3342 |
| [#6125](https://github.com/tscircuit/tscircuit.com/pull/6125) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6124](https://github.com/tscircuit/tscircuit.com/pull/6124) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package to version 0.0.3341 in the package.json file. |
| [#6121](https://github.com/tscircuit/tscircuit.com/pull/6121) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6120](https://github.com/tscircuit/tscircuit.com/pull/6120) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6119](https://github.com/tscircuit/tscircuit.com/pull/6119) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package version from 0.0.1855 to 0.0.1856 in package.json |
| [#6118](https://github.com/tscircuit/tscircuit.com/pull/6118) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3337 to 0.0.3338 |
| [#6117](https://github.com/tscircuit/tscircuit.com/pull/6117) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1854 to 0.0.1855 |
| [#6133](https://github.com/tscircuit/tscircuit.com/pull/6133) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1861 to 0.0.1862 |
| [#6129](https://github.com/tscircuit/tscircuit.com/pull/6129) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6123](https://github.com/tscircuit/tscircuit.com/pull/6123) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1857 to 0.0.1858 |
| [#6110](https://github.com/tscircuit/tscircuit.com/pull/6110) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6116](https://github.com/tscircuit/tscircuit.com/pull/6116) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3336 to 0.0.3337 |
| [#6115](https://github.com/tscircuit/tscircuit.com/pull/6115) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1853 to 0.0.1854 |
| [#6114](https://github.com/tscircuit/tscircuit.com/pull/6114) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package from version 0.0.3335 to 0.0.3336 |
| [#6113](https://github.com/tscircuit/tscircuit.com/pull/6113) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3334 to 0.0.3335 in package.json |
| [#6112](https://github.com/tscircuit/tscircuit.com/pull/6112) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1852 to 0.0.1853 |
| [#6111](https://github.com/tscircuit/tscircuit.com/pull/6111) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe package version from 0.0.3333 to 0.0.3334 in package.json |
| [#6165](https://github.com/tscircuit/tscircuit.com/pull/6165) | 🐌 Tiny | imrishabh18 | Raises the site headers stacking layer to 115 while a navigation dropdown is open to ensure the dropdown is clickable above the 3D viewer. |
| [#6109](https://github.com/tscircuit/tscircuit.com/pull/6109) | 🐌 Tiny | imrishabh18 | Applies the package tab palette to the System page picker bar, native dropdown, and surrounding viewer panel for consistent theming. |

</details>

### [tscircuit/runframe](https://github.com/tscircuit/runframe)


<details>
<summary>🐌 Tiny Contributions (57)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6570](https://github.com/tscircuit/runframe/pull/6570) | 🐌 Tiny | seveibar | Aligns the root Circuit JSON override and unit conversion package with the viewer to preserve explicit net label sizes and do-not-populate flags in the standalone bundle. |
| [#6542](https://github.com/tscircuit/runframe/pull/6542) | 🐌 Tiny | ShiboSoftwareDev | Updates the SPICE netlist exporter to circuit-json-to-spice 0.0.52, retaining current sources without a wave shape. |
| [#6538](https://github.com/tscircuit/runframe/pull/6538) | 🐌 Tiny | ShiboSoftwareDev | Updates the schematic viewer from version 2.0.111 to 2.0.112 and circuit-json from version 0.0.556 to 0.0.562 to ensure compatibility with the viewers dependencies. |
| [#6582](https://github.com/tscircuit/runframe/pull/6582) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6581](https://github.com/tscircuit/runframe/pull/6581) | 🐌 Tiny | tscircuitbot | Updates the tscircuit3d-viewer package to version 0.0.654 |
| [#6580](https://github.com/tscircuit/runframe/pull/6580) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6579](https://github.com/tscircuit/runframe/pull/6579) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-kicad package version from 0.0.281 to 0.0.282 in package.json |
| [#6577](https://github.com/tscircuit/runframe/pull/6577) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6576](https://github.com/tscircuit/runframe/pull/6576) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1870 to 0.0.1871 in the package.json file. |
| [#6574](https://github.com/tscircuit/runframe/pull/6574) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1869 to 0.0.1870 |
| [#6573](https://github.com/tscircuit/runframe/pull/6573) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6572](https://github.com/tscircuit/runframe/pull/6572) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1868 to 0.0.1869 |
| [#6575](https://github.com/tscircuit/runframe/pull/6575) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6571](https://github.com/tscircuit/runframe/pull/6571) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6561](https://github.com/tscircuit/runframe/pull/6561) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1866 to 0.0.1867 |
| [#6548](https://github.com/tscircuit/runframe/pull/6548) | 🐌 Tiny | tscircuitbot | Updates the tscircuitpcb-viewer package to version 1.11.453 in package.json |
| [#6541](https://github.com/tscircuit/runframe/pull/6541) | 🐌 Tiny | tscircuitbot | Updates the package version from v0.0.3344 to v0.0.3345 in package.json |
| [#6534](https://github.com/tscircuit/runframe/pull/6534) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1858 to 0.0.1859 in the package.json file. |
| [#6569](https://github.com/tscircuit/runframe/pull/6569) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6568](https://github.com/tscircuit/runframe/pull/6568) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1867 to 0.0.1868 |
| [#6566](https://github.com/tscircuit/runframe/pull/6566) | 🐌 Tiny | tscircuitbot | Updates the tscircuitpcb-viewer package from version 1.11.454 to 1.11.455 |
| [#6564](https://github.com/tscircuit/runframe/pull/6564) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6563](https://github.com/tscircuit/runframe/pull/6563) | 🐌 Tiny | tscircuitbot | Updates the tscircuitpcb-viewer package to version 1.11.454 in package.json |
| [#6562](https://github.com/tscircuit/runframe/pull/6562) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6560](https://github.com/tscircuit/runframe/pull/6560) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6559](https://github.com/tscircuit/runframe/pull/6559) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1865 to 0.0.1866 |
| [#6558](https://github.com/tscircuit/runframe/pull/6558) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6557](https://github.com/tscircuit/runframe/pull/6557) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1864 to 0.0.1865 in the project dependencies. |
| [#6556](https://github.com/tscircuit/runframe/pull/6556) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6555](https://github.com/tscircuit/runframe/pull/6555) | 🐌 Tiny | tscircuitbot | Updates the version of the circuit-json-to-gerber package from 0.0.124 to 0.0.125 in package.json |
| [#6554](https://github.com/tscircuit/runframe/pull/6554) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6553](https://github.com/tscircuit/runframe/pull/6553) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1863 to 0.0.1864 |
| [#6551](https://github.com/tscircuit/runframe/pull/6551) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6550](https://github.com/tscircuit/runframe/pull/6550) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1862 to 0.0.1863 |
| [#6549](https://github.com/tscircuit/runframe/pull/6549) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6547](https://github.com/tscircuit/runframe/pull/6547) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6546](https://github.com/tscircuit/runframe/pull/6546) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1861 to 0.0.1862 in the package.json file. |
| [#6544](https://github.com/tscircuit/runframe/pull/6544) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1860 to 0.0.1861 in the package.json file. |
| [#6543](https://github.com/tscircuit/runframe/pull/6543) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6540](https://github.com/tscircuit/runframe/pull/6540) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1859 to 0.0.1860 |
| [#6536](https://github.com/tscircuit/runframe/pull/6536) | 🐌 Tiny | tscircuitbot | Updates the tscircuitschematic-viewer package from version 2.0.110 to 2.0.111 |
| [#6532](https://github.com/tscircuit/runframe/pull/6532) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1857 to 0.0.1858 |
| [#6531](https://github.com/tscircuit/runframe/pull/6531) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6530](https://github.com/tscircuit/runframe/pull/6530) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1856 to 0.0.1857 |
| [#6529](https://github.com/tscircuit/runframe/pull/6529) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6528](https://github.com/tscircuit/runframe/pull/6528) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1855 to 0.0.1856 |
| [#6527](https://github.com/tscircuit/runframe/pull/6527) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6526](https://github.com/tscircuit/runframe/pull/6526) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1854 to 0.0.1855 |
| [#6533](https://github.com/tscircuit/runframe/pull/6533) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6539](https://github.com/tscircuit/runframe/pull/6539) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6522](https://github.com/tscircuit/runframe/pull/6522) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6525](https://github.com/tscircuit/runframe/pull/6525) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6524](https://github.com/tscircuit/runframe/pull/6524) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1853 to 0.0.1854 in the package.json file. |
| [#6523](https://github.com/tscircuit/runframe/pull/6523) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6521](https://github.com/tscircuit/runframe/pull/6521) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1852 to 0.0.1853 |
| [#6520](https://github.com/tscircuit/runframe/pull/6520) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6519](https://github.com/tscircuit/runframe/pull/6519) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval package from version 0.0.1851 to 0.0.1852 |

</details>

### [tscircuit/docs](https://github.com/tscircuit/docs)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1058](https://github.com/tscircuit/docs/pull/1058) | 🐌 Tiny | seveibar | Documents the wire harness drawing API that landed in tscircuitcore5792, providing a guide with ten examples and reference pages for four new elements. |
| [#1061](https://github.com/tscircuit/docs/pull/1061) | 🐌 Tiny | seveibar | Adds a Shop link to the documentation navbar and footer, directing users to the shop website. |

</details>

### [tscircuit/kicad-to-circuit-json](https://github.com/tscircuit/kicad-to-circuit-json)


<details>
<summary>🐌 Tiny Contributions (11)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#335](https://github.com/tscircuit/kicad-to-circuit-json/pull/335) | 🐌 Tiny | seveibar | Fixes KiCad global label size retention and ensures do-not-populate flag is preserved during import. |
| [#358](https://github.com/tscircuit/kicad-to-circuit-json/pull/358) | 🐌 Tiny | MustafaMulla29 | Updates the drawing libraries used for rendering tests, ensuring that the visual output matches the current capabilities of the tscircuit library without altering the underlying Circuit JSON output. |
| [#341](https://github.com/tscircuit/kicad-to-circuit-json/pull/341) | 🐌 Tiny | MustafaMulla29 | Fixes the representation of multi-unit symbols in KiCad by appending the unit suffix to the Reference text, ensuring it aligns with KiCads drawing standards. |
| [#342](https://github.com/tscircuit/kicad-to-circuit-json/pull/342) | 🐌 Tiny | MustafaMulla29 | Fixes the placement of KiCad pin names and numbers to align with KiCads own positioning rules, ensuring accurate representation in the schematic export. |
| [#340](https://github.com/tscircuit/kicad-to-circuit-json/pull/340) | 🐌 Tiny | MustafaMulla29 | Fixes incorrect placement of KiCad pin names when the pin name offset is set to 0, ensuring they are rendered beside the pin as intended. |
| [#339](https://github.com/tscircuit/kicad-to-circuit-json/pull/339) | 🐌 Tiny | MustafaMulla29 | Fixes the issue where multi-unit symbols in KiCad are imported with the same reference label, preventing differentiation between units. |
| [#337](https://github.com/tscircuit/kicad-to-circuit-json/pull/337) | 🐌 Tiny | MustafaMulla29 | Fixes KiCad symbol export to correctly write field text for rotated and mirrored symbols according to KiCads specifications. |
| [#336](https://github.com/tscircuit/kicad-to-circuit-json/pull/336) | 🐌 Tiny | MustafaMulla29 | Fixes incorrect rendering of KiCad symbol field text for rotated and mirrored symbols, ensuring text is displayed correctly according to its justification and rotation. |
| [#347](https://github.com/tscircuit/kicad-to-circuit-json/pull/347) | 🐌 Tiny | rushabhcodes | Preserves KiCad buses and bus entries as schematic drawing paths, ensuring accurate representation of bus segments and entries during import. |
| [#346](https://github.com/tscircuit/kicad-to-circuit-json/pull/346) | 🐌 Tiny | rushabhcodes | Reproduces the issue of lost bus segments and entries in the Olimex ESP32-PoE schematic during conversion, ensuring all 50 bus segments and 44 bus entries are retained in the output. |
| [#345](https://github.com/tscircuit/kicad-to-circuit-json/pull/345) | 🐌 Tiny | rushabhcodes | Updates kicadts from 0.0.64 to 0.0.66 to pick up the merged Olimex bus and bus-entry parser fixes. |

</details>

### [tscircuit/tscircuit.com-landing](https://github.com/tscircuit/tscircuit.com-landing)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#81](https://github.com/tscircuit/tscircuit.com-landing/pull/81) | 🐌 Tiny | seveibar | Moves the Explore more boards link beside the physically verified hardware heading, removes the separate Featured boards gallery, and updates the gallery with new images and links for specific boards. |
| [#80](https://github.com/tscircuit/tscircuit.com-landing/pull/80) | 🐌 Tiny | seveibar | Adds a Shop link beside Docs in the desktop navigation and mobile menu and in the Product footer, linking to the tscircuit storefront. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#5897](https://github.com/tscircuit/core/pull/5897) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Fixes routing failures by ensuring bus length references are honored and timing references are kept separate from bus membership in the H616 TSX circuit. |
| [#5844](https://github.com/tscircuit/core/pull/5844) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Fixes autorouting failure by ensuring that source-owned connectivity is preserved during routing, preventing accidental copper contact with the TVS ground pad. |
| [#5886](https://github.com/tscircuit/core/pull/5886) | 🐳 Major | ⭐⭐⭐ | 0hmX | Waits for placement checks and both footprint-loading phases before rendering teardrops, ensuring traces receive their requested teardrops after deferred routing completes. |
| [#5879](https://github.com/tscircuit/core/pull/5879) | 🐳 Major | ⭐⭐⭐ | 0hmX | Stores phase skew records for differential pairs after routing and trace teardrops are complete, ensuring accurate rendering of phase skew in PCB designs. |
| [#5899](https://github.com/tscircuit/core/pull/5899) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | Exports permanent terminal pairs for traces with an explicit width, allowing for better autorouting behavior and trace management. |
| [#5948](https://github.com/tscircuit/core/pull/5948) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | Bus-lanes now matches DDR bus lengths without taking away the escape via of any pad that a later routing phase still has to reach. |
| [#5757](https://github.com/tscircuit/core/pull/5757) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Reproduces a bug where a saved VM route incorrectly connects to the TVS ground pad instead of the intended VM net, leading to missed short diagnostics. |
| [#5867](https://github.com/tscircuit/core/pull/5867) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Emit a warning when both voltage and peakToPeakVoltage are set, indicating that voltage takes precedence and peakToPeakVoltage is ignored. |
| [#5949](https://github.com/tscircuit/core/pull/5949) | 🐙 Minor | ⭐⭐ | 0hmX | Updates the phase-skew calculator to store samples at most 0.1 mm apart in the PCB differential pair phase skew calculations. |
| [#5937](https://github.com/tscircuit/core/pull/5937) | 🐙 Minor | ⭐⭐ | 0hmX | Pins compute-differential-pair-phase-skew to ba2c1bd, the head of library PR 20, for review and moves the pin to the library merge commit once 18, 19 and 20 land. |
| [#5906](https://github.com/tscircuit/core/pull/5906) | 🐙 Minor | ⭐⭐ | 0hmX | Pins the compute-differential-pair-phase-skew library to a specific commit to ensure continuity in differential pair phase skew across all joints. |
| [#5898](https://github.com/tscircuit/core/pull/5898) | 🐙 Minor | ⭐⭐ | imrishabh18 | Reproduces a bug where autorouting incorrectly applies the widest trace width to a shared net instead of respecting individual trace width requests. |
| [#5972](https://github.com/tscircuit/core/pull/5972) | 🐙 Minor | ⭐⭐ | rushabhcodes | Fixes incorrect naming of ports in error messages when a port is missing in an explicit child selector, ensuring accurate identification of components and their available ports. |
| [#5973](https://github.com/tscircuit/core/pull/5973) | 🐙 Minor | ⭐⭐ | rushabhcodes | Fixes error reporting for missing ports by accurately identifying the intended component instead of the parent selector, improving diagnostic messages for users. |
| [#5868](https://github.com/tscircuit/core/pull/5868) | 🐙 Minor | ⭐⭐ | AnasSarkiz | Fixes the default center of standalone boards without an explicit pcbX, pcbY, or boardAnchorPosition, correcting the emitted center and offsets for L-shaped outlines. |
| [#5939](https://github.com/tscircuit/core/pull/5939) | 🐙 Minor | ⭐⭐ | mohan-bee | Fixes incorrect via directions when reversing PCB routes, ensuring proper layer alignment for routed vias. |

<details>
<summary>🐌 Tiny Contributions (15)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#5896](https://github.com/tscircuit/core/pull/5896) | 🐌 Tiny | ShiboSoftwareDev | Add the complete H616 DDR circuit as ordinary TSX using the existing bus and trace APIs. The repro preserves all 53 native nets and 384 pads, starts with no saved copper and uses one built-in bus-lanes phase.  Check on Core main  Result   ---  ---   Full H616 routing  Fails before routing   Focused clockdata matching  5.059 mm spread; declared limit 0.5 mm   Custom callbacks or solver-input edits  None  The tests use test.failing to record the current behavior. The stacked fix 5897(https:github.comtscircuitcorepull5897) enables the same tests and replaces these generated Core snapshots. Validation: both repros fail for the expected routingmatching errors on Core main with its pinned solver. No dependency, API or schema changes. |
| [#5921](https://github.com/tscircuit/core/pull/5921) | 🐌 Tiny | ShiboSoftwareDev | Bump tscircuitngspice-spice-engine to 0.0.30 (engine runtime 1.7.13) and circuit-json-to-spice to 0.0.52, including merged engine residualcomparator recovery fixes and preserving current sources without a wave shape. |
| [#5911](https://github.com/tscircuit/core/pull/5911) | 🐌 Tiny | ShiboSoftwareDev | Reproduces the issue of ignored DC offset in a square current source simulation by adding a comprehensive test case without changing production code. |
| [#5904](https://github.com/tscircuit/core/pull/5904) | 🐌 Tiny | ShiboSoftwareDev | Updates the development dependency of the ngspice engine to version 0.0.29, ensuring compatibility with the selected EEcircuit version 1.7.9 and its performance fix. |
| [#5912](https://github.com/tscircuit/core/pull/5912) | 🐌 Tiny | ShiboSoftwareDev | Fixes the DC offset issue in square current sources by updating the dependency to circuit-json-to-spice version 0.0.51, ensuring correct voltage levels in simulations. |
| [#5891](https://github.com/tscircuit/core/pull/5891) | 🐌 Tiny | ShiboSoftwareDev | Update tscircuitngspice-spice-engine from 0.0.26 to published 0.0.28, which includes the fixes for transient resampling and TI VALUE XOR handling. This keeps cores simulation tests and the shared dependency pin on the corrected adapter. |
| [#5971](https://github.com/tscircuit/core/pull/5971) | 🐌 Tiny | 0hmX | Regenerates snapshots for the pcbPack collision contrast and ngspice half-bridge tests due to layout changes, while all numeric assertions pass. |
| [#5876](https://github.com/tscircuit/core/pull/5876) | 🐌 Tiny | 0hmX | Adds the phase skew library as compute-differential-pair-phase-skew, the repos new name, pinned to the librarys main at 440d441, which includes the Circuit JSON output and the package rename. Add it to noExternal so published core bundles the library. |
| [#5884](https://github.com/tscircuit/core/pull/5884) | 🐌 Tiny | 0hmX | Adds a two-pad TSX reproduction that includes a known-failing regression test and PCB snapshot for autorouted traces with teardrops after placement checks. |
| [#5881](https://github.com/tscircuit/core/pull/5881) | 🐌 Tiny | 0hmX | Removes the circuit-json entry from overrides in package.json, allowing dependencies to manage their own circuit-json versions without forcing a single version across all dependencies. |
| [#5875](https://github.com/tscircuit/core/pull/5875) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency to version 0.0.562 to enable core to write the released PCB phase skew element and bumps the dev pin. |
| [#5924](https://github.com/tscircuit/core/pull/5924) | 🐌 Tiny | imrishabh18 | Updates the pinned tscircuitcapacity-autorouter dependency from version 0.0.1156 to 0.0.1165, which includes a fix for explicitly sized trace pairs on a shared net. |
| [#5979](https://github.com/tscircuit/core/pull/5979) | 🐌 Tiny | AnasSarkiz | Fixes snapshot test failures by adjusting the dependency version of flatten-jscore to ensure compatibility with regenerated snapshots. |
| [#5928](https://github.com/tscircuit/core/pull/5928) | 🐌 Tiny | AnasSarkiz | Updates the dependency for tscircuitbus-lanes-solver to version 0.0.68, which modifies the behavior of multi-terminal net terminations to join an escaped through via on the branch terminals layer. |
| [#5869](https://github.com/tscircuit/core/pull/5869) | 🐌 Tiny | AnasSarkiz | Reproduces a bug where the board outline emits incorrect center coordinates, asserting known-bad behavior for testing purposes. |

</details>

### [tscircuit/circuit-json-to-connectivity-map](https://github.com/tscircuit/circuit-json-to-connectivity-map)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#73](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/73) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Attaches copper to declared internal connections for jumpers and vias, ensuring proper ownership and compatibility without altering the Circuit JSON specification. |
| [#74](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/74) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes the issue where a closed jumpers copper bridge is left unassigned, causing false short reports in the connectivity map. |
| [#70](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/70) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes the issue where VM and GND nets were incorrectly merged through PCB endpoints, ensuring they remain separate for accurate physical copper checks. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#69](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/69) | 🐌 Tiny | ShiboSoftwareDev | Reproduces a bug where VM and GND nets are incorrectly merged in the connectivity map, using a simplified two-component circuit sample to demonstrate the issue. |

</details>

### [tscircuit/tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#4177](https://github.com/tscircuit/tscircuit-autorouter/pull/4177) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Fixes autorouting failure for i.MX6 DDR signals by adjusting high-density routing iterations and improving connection success rates. |
| [#4171](https://github.com/tscircuit/tscircuit-autorouter/pull/4171) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Selects the prepared BGA routing at the start of the existing high-density solver to improve routing efficiency and connection rates for BGA packages. |
| [#4196](https://github.com/tscircuit/tscircuit-autorouter/pull/4196) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | Optimizes autorouting by reducing repeated searches and geometry calculations during trace continuity and board-edge clearance checks. |
| [#4192](https://github.com/tscircuit/tscircuit-autorouter/pull/4192) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | Enforces board outline and copper-to-edge clearance during routing in Pipeline 9 B01. |
| [#4191](https://github.com/tscircuit/tscircuit-autorouter/pull/4191) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | This PR implements a new repair selection process in Pipeline 9 that evaluates and selects the best routing results after regional repairs, ensuring that the final output has minimal DRC errors. |
| [#4184](https://github.com/tscircuit/tscircuit-autorouter/pull/4184) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | Allows traces with explicit widths to maintain their requested widths on shared nets, ensuring proper routing behavior in complex connections. |
| [#4173](https://github.com/tscircuit/tscircuit-autorouter/pull/4173) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | Fixes the A13 contact repair by allowing the via to move clear of both RAM pads, reducing DRC errors and improving clearance. |
| [#4172](https://github.com/tscircuit/tscircuit-autorouter/pull/4172) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | Fixes via-to-pad clearance violations caused by joint repair on the A13 circuit, ensuring compliance with clearance requirements. |
| [#4193](https://github.com/tscircuit/tscircuit-autorouter/pull/4193) | 🐙 Minor | ⭐⭐ | imrishabh18 | Add the standard relaxed DRC SVG snapshot to the existing SRJ33 sample 3 regression. |
| [#4189](https://github.com/tscircuit/tscircuit-autorouter/pull/4189) | 🐙 Minor | ⭐⭐ | imrishabh18 | Adds tests for DDR3 routing for Allwinner H3 and Zynq boards, including new test cases and a handoff file for routing verification. |

<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4198](https://github.com/tscircuit/tscircuit-autorouter/pull/4198) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#4197](https://github.com/tscircuit/tscircuit-autorouter/pull/4197) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#4190](https://github.com/tscircuit/tscircuit-autorouter/pull/4190) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#4188](https://github.com/tscircuit/tscircuit-autorouter/pull/4188) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#4194](https://github.com/tscircuit/tscircuit-autorouter/pull/4194) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#4182](https://github.com/tscircuit/tscircuit-autorouter/pull/4182) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#4181](https://github.com/tscircuit/tscircuit-autorouter/pull/4181) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#4183](https://github.com/tscircuit/tscircuit-autorouter/pull/4183) | 🐌 Tiny | imrishabh18 | Reproduces the behavior of width spreading from an ordered path to its net in the autorouting system, ensuring that multiple connections can be routed with specified trace widths. |

</details>

### [tscircuit/EEcircuit-engine](https://github.com/tscircuit/EEcircuit-engine)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#18](https://github.com/tscircuit/EEcircuit-engine/pull/18) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Preserves product rounding residuals in the TPS54320 switching model by replacing software FMA with Dekkers TwoProduct transform for normal range operands, improving performance without altering tolerances or public APIs. |
| [#14](https://github.com/tscircuit/EEcircuit-engine/pull/14) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Reduces asynchronous overhead in SPICE simulations by modifying input handling to improve performance without changing the public Simulation API or numerical solver. |
| [#19](https://github.com/tscircuit/EEcircuit-engine/pull/19) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes a failure in the cascaded TI startup simulation by recovering comparator branches after a minimum-timestep Newton iteration failure, allowing for successful completion of simulations that previously aborted. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#16](https://github.com/tscircuit/EEcircuit-engine/pull/16) | 🐌 Tiny | ShiboSoftwareDev | The Desktop power-tree startup aborts near 100 ns. A three-stage reduction still reproduces it: 24 V  LMZM33602  TPS82130  TPS82084, with an explicit 44.2 k timing resistor and no external load. The requested window is 100 s; ngspice stops at 0.100264 s with Timestep too small. The snapshot shows the input circuit and the actual completed portion of the requested window. The voltage labels are design targets, not measured outputs. This isolates early convergence; it does not validate final regulation. The regression passes by snapshotting current behavior, without asserting that simulation must fail. Stacked fix 19 updates the same snapshot naturally. The standalone fixture retains the compatibility-normalized TI model definitions; those account for most added lines. No solver or API changes are proposed here. Validation: snapshot generation and repeat comparison passed; existing transient numerical regressions passed; the complete behavioral regression helper passed against published 1.7.9 and the baseline build; TypeScript, focused ESLint, and Vite build passed. A 30-second test guard prevents an unresolved promise from exiting successfully without assertions. The validated fix is stacked in 19. It preserves successful trapGear buck traces bit-for-bit and also completes the three- and four-stage chains through 1 ms. Beforeafter images and verification details are in the fix PR. The repository does not currently trigger build workflows on pull requests. |
| [#23](https://github.com/tscircuit/EEcircuit-engine/pull/23) | 🐌 Tiny | ShiboSoftwareDev | Updates the GitHub Packages release workflow to ensure the main version is correctly updated after a successful publish, preventing versioning issues with pver. |
| [#22](https://github.com/tscircuit/EEcircuit-engine/pull/22) | 🐌 Tiny | ShiboSoftwareDev | Sets the manifest and root package-lock version to 1.7.11 to allow for fresh version selection during publication, without changing dependencies or runtime code. |
| [#17](https://github.com/tscircuit/EEcircuit-engine/pull/17) | 🐌 Tiny | ShiboSoftwareDev | Adds a test to snapshot the TPS54320 startup waveform using both trapezoidal and Gear integration methods, ensuring accurate waveform representation and validation of simulation results. |
| [#13](https://github.com/tscircuit/EEcircuit-engine/pull/13) | 🐌 Tiny | ShiboSoftwareDev | Reproduces the TPS54320 buck converter startup waveform and isolates input pauses during command execution in simulation tests. |

</details>

### [tscircuit/ngspice-spice-engine](https://github.com/tscircuit/ngspice-spice-engine)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#52](https://github.com/tscircuit/ngspice-spice-engine/pull/52) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Fixes the resampling cost in dense transient interpolation by implementing a binary search for timestamp interpolation, reducing the number of source timestamp reads significantly. |
| [#54](https://github.com/tscircuit/ngspice-spice-engine/pull/54) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes incorrect output behavior in ngspice for boolean expressions using VALUE syntax, aligning with TIs XOR rule for the TPS8208485 models. |
| [#53](https://github.com/tscircuit/ngspice-spice-engine/pull/53) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes incorrect handling of XOR logic in PSpice VALUE expressions by reproducing the issue with a comprehensive test and providing a truth table simulation. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#58](https://github.com/tscircuit/ngspice-spice-engine/pull/58) | 🐌 Tiny | ShiboSoftwareDev | Updates the simulation runtime URL to tscircuiteecircuit-engine 1.7.13, including merged WASM product residual and comparator recovery fixes. |
| [#57](https://github.com/tscircuit/ngspice-spice-engine/pull/57) | 🐌 Tiny | ShiboSoftwareDev | Pins the EEcircuit engine runtime URL to version 1.7.9, incorporating performance fixes from the command-loop and solver callback. |
| [#51](https://github.com/tscircuit/ngspice-spice-engine/pull/51) | 🐌 Tiny | ShiboSoftwareDev | Adds a deterministic RC-response reproduction that records roughly two million timestamp reads for 2,001 output samples and captures the waveform and read count in a visual snapshot, asserting existing inefficient behavior without changing production code. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#252](https://github.com/tscircuit/bus-lanes-solver/pull/252) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Routes local terminations before the main package links, joins their escapes into the exported paths, and recovers ordinary range matching with bends that fit the available clearance. |
| [#270](https://github.com/tscircuit/bus-lanes-solver/pull/270) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | Fixes routing issue by allowing a termination branch to join a primary terminals escaped through via on the branch terminals layer, eliminating the need for an additional via. |
| [#278](https://github.com/tscircuit/bus-lanes-solver/pull/278) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | Fixes autorouting failure by addressing the issue where the U11 addresscommand bus places net 26s length tuning in the empty middle band of RAM0s ball grid, causing two RAM0 pads to lose their via sites. |
| [#297](https://github.com/tscircuit/bus-lanes-solver/pull/297) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes the issue where length-only differential pairs were blocking the existing clearance-bend tuning retry by checking their coupling constraints before disabling that retry. |
| [#249](https://github.com/tscircuit/bus-lanes-solver/pull/249) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | The router could connect H616 but could not satisfy its length-matching rules. This fix uses the lengths of clocks routed earlier when tuning the other signals, and handles rules that compare signals with their groups average length. If the tuning cannot fit on one crowded trace, it tries another route or spreads the added length across traces. Clock termination branches stay connected, and the original board constraints and routing budget are preserved. |
| [#279](https://github.com/tscircuit/bus-lanes-solver/pull/279) | 🐙 Minor | ⭐⭐ | AnasSarkiz | Fixes the issue where pending pads lose their via sites during length tuning, ensuring that at least one via site is retained for each pending pad. |

<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#296](https://github.com/tscircuit/bus-lanes-solver/pull/296) | 🐌 Tiny | ShiboSoftwareDev | Reproduces DDR length tuning blocked by length-only differential pairs, using the real 50-lane capture and native pads. The passing regression test records the failure on main; no solver code changes. The PCB export preserves the captured 0.28 mm via copper and 0.15 mm drill diameters. |
| [#255](https://github.com/tscircuit/bus-lanes-solver/pull/255) | 🐌 Tiny | ShiboSoftwareDev | Add the unchanged 53-net H616 input with all 384 native pads, no supplied copper and default solver options. Main exhausts routing without a completed board. |
| [#248](https://github.com/tscircuit/bus-lanes-solver/pull/248) | 🐌 Tiny | ShiboSoftwareDev | Reproduces the real H616 control phase emitted by Core, ensuring that 28 requested control signals match clock paths already routed with 22 data signals, while maintaining unchanged geometry, timing limits, and supplied copper. |
| [#269](https://github.com/tscircuit/bus-lanes-solver/pull/269) | 🐌 Tiny | AnasSarkiz | Adds a test and fixture to reproduce the failure of the i.MX6 DRAM_DATA8 routing due to a missing via beside its escape via. |

</details>

### [tscircuit/circuit-json-to-spice](https://github.com/tscircuit/circuit-json-to-spice)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#107](https://github.com/tscircuit/circuit-json-to-spice/pull/107) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes the omission of current sources with a DC bias when wave shape is unset, ensuring they are exported correctly in SPICE format. |
| [#106](https://github.com/tscircuit/circuit-json-to-spice/pull/106) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes the omission of current sources without a wave shape in the simulation output, ensuring correct DC current retention in SPICE exports. |

### [tscircuit/eval](https://github.com/tscircuit/eval)


<details>
<summary>🐌 Tiny Contributions (40)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6150](https://github.com/tscircuit/eval/pull/6150) | 🐌 Tiny | ShiboSoftwareDev | Bump tscircuitngspice-spice-engine to 0.0.30 and circuit-json-to-spice to 0.0.52, including engine residualcomparator recovery fixes and preserving current sources without a wave shape. |
| [#6133](https://github.com/tscircuit/eval/pull/6133) | 🐌 Tiny | ShiboSoftwareDev | Pins the ngspice adapter used by eval to version 0.0.29, ensuring compatibility with EEcircuit 1.7.9 and its performance fix. |
| [#6121](https://github.com/tscircuit/eval/pull/6121) | 🐌 Tiny | ShiboSoftwareDev | Pins the tscircuitngspice-spice-engine dependency to version 0.0.28 for local simulation imports and integration tests, ensuring compatibility with recent fixes for transient resampling and TI VALUE XOR handling. |
| [#6185](https://github.com/tscircuit/eval/pull/6185) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6184](https://github.com/tscircuit/eval/pull/6184) | 🐌 Tiny | tscircuitbot | Updates the version of the tscircuitcore package from 0.0.2492 to 0.0.2493 in package.json |
| [#6181](https://github.com/tscircuit/eval/pull/6181) | 🐌 Tiny | tscircuitbot | Updates the version of tscircuitcore from 0.0.2491 to 0.0.2492 and tscircuitbus-lanes-solver from 0.0.68 to 0.0.69 in package.json |
| [#6188](https://github.com/tscircuit/eval/pull/6188) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6187](https://github.com/tscircuit/eval/pull/6187) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6182](https://github.com/tscircuit/eval/pull/6182) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6178](https://github.com/tscircuit/eval/pull/6178) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6177](https://github.com/tscircuit/eval/pull/6177) | 🐌 Tiny | tscircuitbot | Updates the version of tscircuitcore and compute-differential-pair-phase-skew in package.json |
| [#6172](https://github.com/tscircuit/eval/pull/6172) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6171](https://github.com/tscircuit/eval/pull/6171) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6169](https://github.com/tscircuit/eval/pull/6169) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6168](https://github.com/tscircuit/eval/pull/6168) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6166](https://github.com/tscircuit/eval/pull/6166) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6157](https://github.com/tscircuit/eval/pull/6157) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6156](https://github.com/tscircuit/eval/pull/6156) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6154](https://github.com/tscircuit/eval/pull/6154) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6153](https://github.com/tscircuit/eval/pull/6153) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6151](https://github.com/tscircuit/eval/pull/6151) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6149](https://github.com/tscircuit/eval/pull/6149) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6148](https://github.com/tscircuit/eval/pull/6148) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6146](https://github.com/tscircuit/eval/pull/6146) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6140](https://github.com/tscircuit/eval/pull/6140) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6139](https://github.com/tscircuit/eval/pull/6139) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6136](https://github.com/tscircuit/eval/pull/6136) | 🐌 Tiny | tscircuitbot | Updates the version of tscircuitcore to 0.0.2479 and downgrades tscircuitngspice-spice-engine to 0.0.28 in package.json |
| [#6165](https://github.com/tscircuit/eval/pull/6165) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6161](https://github.com/tscircuit/eval/pull/6161) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6143](https://github.com/tscircuit/eval/pull/6143) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6145](https://github.com/tscircuit/eval/pull/6145) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6142](https://github.com/tscircuit/eval/pull/6142) | 🐌 Tiny | tscircuitbot | Updates package dependencies to their latest versions |
| [#6134](https://github.com/tscircuit/eval/pull/6134) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6160](https://github.com/tscircuit/eval/pull/6160) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6137](https://github.com/tscircuit/eval/pull/6137) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6132](https://github.com/tscircuit/eval/pull/6132) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6131](https://github.com/tscircuit/eval/pull/6131) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6129](https://github.com/tscircuit/eval/pull/6129) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6128](https://github.com/tscircuit/eval/pull/6128) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#6122](https://github.com/tscircuit/eval/pull/6122) | 🐌 Tiny | tscircuitbot | Automated package update |

</details>

### [tscircuit/cli](https://github.com/tscircuit/cli)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#5929](https://github.com/tscircuit/cli/pull/5929) | 🐳 Major | ⭐⭐⭐ | Abse2001 | CircuitHub replaced the 24-hour CLI session token with OAuth 2.1 sign-in and long-lived refresh tokens (their guide(https:api.circuithub.comdocsgetting-startedyour-own-program)). This moves tsci auth add-provider circuithub and the CircuitHub quote commands over to it, so users sign in once instead of every day. |
| [#5944](https://github.com/tscircuit/cli/pull/5944) | 🐙 Minor | ⭐⭐ | tranhoangtu-it | Fixes the issue where board design rules such as min_track_width and min_copper_edge_clearance were not preserved in the generated .kicad_pro file by replacing a hardcoded JSON scaffold with a converter that retains these settings. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#5924](https://github.com/tscircuit/cli/pull/5924) | 🐌 Tiny | ShiboSoftwareDev | Updates the engine module URL and versioned temporary-cache filename to tscircuiteecircuit-engine 1.7.13, including merged WASM product residual and comparator recovery fixes. |
| [#5949](https://github.com/tscircuit/cli/pull/5949) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#5930](https://github.com/tscircuit/cli/pull/5930) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#5927](https://github.com/tscircuit/cli/pull/5927) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#5926](https://github.com/tscircuit/cli/pull/5926) | 🐌 Tiny | tscircuitbot | Updates the easyeda package version from 0.0.391 to 0.0.392 in package.json |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (16)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3022](https://github.com/tscircuit/svg.tscircuit.com/pull/3022) | 🐌 Tiny | ShiboSoftwareDev | Pins the SPICE runtime dependencies to specific versions for improved stability and performance. |
| [#3031](https://github.com/tscircuit/svg.tscircuit.com/pull/3031) | 🐌 Tiny | ShiboSoftwareDev | Updates the SPICE simulation dependencies to their latest versions for improved functionality and compatibility. |
| [#3041](https://github.com/tscircuit/svg.tscircuit.com/pull/3041) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3304 to 0.0.3305 in package.json |
| [#3040](https://github.com/tscircuit/svg.tscircuit.com/pull/3040) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3303 to 0.0.3304 in package.json |
| [#3039](https://github.com/tscircuit/svg.tscircuit.com/pull/3039) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3302 to 0.0.3303 in package.json |
| [#3038](https://github.com/tscircuit/svg.tscircuit.com/pull/3038) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3301 to 0.0.3302 in package.json |
| [#3037](https://github.com/tscircuit/svg.tscircuit.com/pull/3037) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3300 to 0.0.3301 in package.json |
| [#3035](https://github.com/tscircuit/svg.tscircuit.com/pull/3035) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3298 to 0.0.3300 in package.json |
| [#3034](https://github.com/tscircuit/svg.tscircuit.com/pull/3034) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3297 to 0.0.3298 in package.json |
| [#3033](https://github.com/tscircuit/svg.tscircuit.com/pull/3033) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3296 to 0.0.3297 in package.json |
| [#3032](https://github.com/tscircuit/svg.tscircuit.com/pull/3032) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3295 to 0.0.3296 in package.json |
| [#3030](https://github.com/tscircuit/svg.tscircuit.com/pull/3030) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3294 to 0.0.3295 in package.json |
| [#3029](https://github.com/tscircuit/svg.tscircuit.com/pull/3029) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3293 to 0.0.3294 in package.json |
| [#3028](https://github.com/tscircuit/svg.tscircuit.com/pull/3028) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3292 to 0.0.3293 in package.json |
| [#3027](https://github.com/tscircuit/svg.tscircuit.com/pull/3027) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3291 to 0.0.3292 in package.json |
| [#3025](https://github.com/tscircuit/svg.tscircuit.com/pull/3025) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3290 to 0.0.3291 in package.json |

</details>

### [tscircuit/signal-integrity-pipeline](https://github.com/tscircuit/signal-integrity-pipeline)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#162](https://github.com/tscircuit/signal-integrity-pipeline/pull/162) | 🐳 Major | ⭐⭐⭐ | 0hmX | Adds SI Workbench to Cosmos and replaces the lite Channel Inspector. The SIWorkbench group opens on Home, where you can open Circuit JSON, reopen recent files, or choose a sample. Default loads the built-in parallel bus. DDR loads the included AM3352 DDR3 sample board and shows download progress. Run bun install --frozen-lockfile and bun run dev. With ngspice on PATH, press F5 to run the selected channel simulation. Built on 154 (splitall16-topology-snapshots).  New concepts The Board Viewer and Project Explorer share copper selection and simulation roles. The stackup, IBIS and stimulus editors update the loaded design in memory. The 2D Board Viewer uses tscircuits retained WebGPU renderer for pads, vias, pours, and silkscreen. A light copper overlay shows scope roles without changing layer colors. The layer selector controls which enabled layer is on top. Workbench reports why it switches to pcb-viewers Canvas engine if WebGPU encounters a problem. The Workbench runs the six routed stages with the Cosmos renderers loopback solver API. Completed captures supply driver and receiver probes to the Oscilloscope. The Vite dev server streams the sample board or the SI_DDR3_BOARD override through a fixed loopback route. Vendor IBIS files are loaded from the local model directory.  Verification Typecheck, formatting, changed-file lint, module and vocabulary checks, and 22 focused tests passed. Headless Chrome verified the Cosmos page order, both Home sample cards, automatic loading on Default and DDR, download progress for the 83 MB local board, and the setup dialog for a missing board. The synthetic sample was also verified through a completed ngspice run earlier in the PR. For the 2D change, typecheck, formatting, changed-file lint, module and vocabulary checks, 13 focused tests, the Vite build, and the Node and Bun package smoke tests passed. Headless Chrome verified WebGPU on Classic, Luna, Dark, and the local DDR sample. It also verified Canvas rendering with WebGPU disabled, layer visibility, linked copper picking, pan, zoom, Fit, Hide far, and PNG export.  Known gaps External IBIS loading and board-wide design rule checks are future work. The receiver-as-aggressor pipeline rule is pending. Both copper-scope editors accept any finite positive radius supported by the routed pipeline. |
| [#100](https://github.com/tscircuit/signal-integrity-pipeline/pull/100) | 🐳 Major | ⭐⭐⭐ | 0hmX | Add TransientChannelSimulationPlanSolver to prepare frozen inputs for route sectioning and IBIS binding, along with the transient-channel-simulation-plan.json manifest. Pins tscircuitsolver-utils and its graphics-debug peer. Follows the merged 99 and includes the lower-layer commits from 163.  New concepts Ideal source groups. Unrouted traces, named nets, and internal pin ties connect source contacts. Each group gets one SPICE node. The reference group gets node 0. A named net can span several physical traces and ideal junctions. Trace contacts. Each extracted trace keeps both physical source port IDs for sectioning and binding. Binding checks for an alternate path around each trace and series passive, reports the ports and traces involved, and distinguishes physical loops from ideal bypasses. It also validates contacts inferred from receiver paths. Receiver paths. Channel planning and binding share a graph of traces, ideal connections, and series passives. Rail shunts and differential terminations stay outside receiver paths. Stage snapshots. Sectioning and binding share a frozen board. The manifest records simulation IDs and hashes of captured IBIS assets. The plan drawing shows scoped copper, numbered traces, receiver paths and topology diagnostics. It preserves pour clearances and displays incomplete and branched paths. Core-rendered TSX regressions cover these cases and separate channels whose display labels coincide. Planning rejects a PRBS capture when its literal bit string exceeds the supported string size. |
| [#104](https://github.com/tscircuit/signal-integrity-pipeline/pull/104) | 🐳 Major | ⭐⭐⭐ | 0hmX | compileBuffers passes validated IBIS bytes, board pin bindings, and the run definition directly to convertIbisModelToSpice. The pipeline records source hashes, publishes assembly evidence, and checks that merged package rail pins share a board net during planning. Stacked on 103. The dependency is pinned to ibis-to-spice 10. This PR waits for that draft to merge and release so the commit pin can be replaced with the release.  New concepts Coupled package model. The converter stamps local lumped RLC matrices in the vendor package. Merged rail pins share a package branch. Planning checks their board net and records capacitance sign conversion with the source hash. Switching schedule. The converter schedules measured coefficients at each transition and records any settled waveform tails it truncates. The pipeline writes this evidence with the compiled SPICE source hash.  Test snapshots !Coupled package with mutual capacitance at the board and die ends(https:raw.githubusercontent.comtscircuitsignal-integrity-pipeline401fcf56e9f05efa73fffde72b1c360cec3d3d46testsbuffers__snapshots__coupled-package.snap.svg) !Measured waveform cutoff and scheduled pullup and pulldown coefficients(https:raw.githubusercontent.comtscircuitsignal-integrity-pipeline401fcf56e9f05efa73fffde72b1c360cec3d3d46testsbuffers__snapshots__switching-waveform.snap.svg) Pipeline tests cover source validation, vendor package assembly from TSX, and lossless merged rails in ngspice. |
| [#110](https://github.com/tscircuit/signal-integrity-pipeline/pull/110) | 🐳 Major | ⭐⭐⭐ | 0hmX | Add runnable TSX examples for single-ended, differential, coupled and DDR3 write simulations. The examples give reviewers progressively larger routed problems to inspect. Stacked on 109. The stage renderer can also draw the address and command channel simulation when given a local DDR3 board.  New concepts Routed examples cover one channel, physical differential termination, and traffic and crosstalk on shared copper. DDR3 declarations attach TSX channels and IBIS references to the supplied boards existing components and ports. Headless runners export numbered stage drawings and record DDR3 compilation and capture evidence or failure details. Rebased onto the Bun and Biome tooling PRs at the bottom of the stack. The headless render and DDR3 runners pass no simulation deadline. |
| [#109](https://github.com/tscircuit/signal-integrity-pipeline/pull/109) | 🐳 Major | ⭐⭐⭐ | 0hmX | Draw routed sections, field extraction, buffer bindings, network cells and waveforms so reviewers can inspect the board as the pipeline advances. Stacked on 108(https:github.comtscircuitsignal-integrity-pipelinepull108). The debugger can draw the initial board, preview an upcoming stage and revisit a retained stage.  New concepts Route camera and pane keep the same board region and net colors across stages. Unrolled strips show where sections, cells and coupling sit along each net. Board picture aligns the physical PCB SVG and transparent solver overlay at any output size. Field overlay pairs the selected copper cut with its impedance-colored cross-section. Waveform pane links board probes to transient curves, eye traces, threshold bands and a far-end envelope. Rebased onto the Bun and Biome tooling PRs at the bottom of the stack. The shared route camera and unrolled length pane build on 100s plan drawing. The rejected plan SVG reflects the new scope-radius diagnostic.  Generated with Claude Code(https:claude.comclaude-code) |
| [#163](https://github.com/tscircuit/signal-integrity-pipeline/pull/163) | 🐳 Major | ⭐⭐⭐ | 0hmX | Rejects unit strings and other schema conversions where the pipeline reads canonical Circuit JSON, while removing inherited run caps to allow native ngspice runs to finish without restrictions. |
| [#112](https://github.com/tscircuit/signal-integrity-pipeline/pull/112) | 🐳 Major | ⭐⭐⭐ | 0hmX | Adds a local Cosmos site for stepping through the routed pipeline on TSX fixtures and uploaded or pasted Circuit JSON. Stacked on 111. |
| [#103](https://github.com/tscircuit/signal-integrity-pipeline/pull/103) | 🐳 Major | ⭐⭐⭐ | 0hmX | Calculate per-unit-length resistance, inductance, conductance and capacitance (RLGC) from the sections produced by CopperGeometryExtractionSolver. The solver publishes the matrices, pair coupling decisions and material provenance. |
| [#101](https://github.com/tscircuit/signal-integrity-pipeline/pull/101) | 🐳 Major | ⭐⭐⭐ | 0hmX | CopperGeometryExtractionSolver reads one PCB trace per step and publishes CopperGeometry for field extraction. It models scoped traces, vias, reference pours, and pad contacts. Stacked on 100. |
| [#108](https://github.com/tscircuit/signal-integrity-pipeline/pull/108) | 🐳 Major | ⭐⭐⭐ | 0hmX | Connect the six routed solvers through RoutedPipelineSolver so callers can inspect each stage and collect the compiled decks, captures and artifacts. |
| [#105](https://github.com/tscircuit/signal-integrity-pipeline/pull/105) | 🐳 Major | ⭐⭐⭐ | 0hmX | Add ChannelNetlistSolver. It builds the SPICE netlist for one routed channel: it allocates electrical nodes for the channels ports, sources and probes, compiles one IBIS buffer per step, and binds each buffers SPICE pins to source ports. The output is a frozen ChannelNetlist plus its artifacts (native-ibis-assembly.json, electrical-node-map.json). |
| [#102](https://github.com/tscircuit/signal-integrity-pipeline/pull/102) | 🐳 Major | ⭐⭐⭐ | 0hmX | Adds functions that calculate per-unit-length resistance, inductance, conductance and capacitance (RLGC) matrices from a cross-section. Analytic references cover microstrip and stripline, including layered dielectrics and conductor loss. |
| [#176](https://github.com/tscircuit/signal-integrity-pipeline/pull/176) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes the modeling of selected zero-ohm resistors to ensure they are treated as ideal connections, preventing failures in SPICE generation and maintaining proper connectivity in simulations. |
| [#171](https://github.com/tscircuit/signal-integrity-pipeline/pull/171) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes the DDR3 support test to validate copper search gaps by ensuring they are finite and positive, removing invalid inputs from the test. |
| [#107](https://github.com/tscircuit/signal-integrity-pipeline/pull/107) | 🐙 Minor | ⭐⭐ | 0hmX | Add RouteTransientSolver to run the routed deck through the injected ngspice adapter, enabling the capture of raw voltage vectors after validation. |
| [#154](https://github.com/tscircuit/signal-integrity-pipeline/pull/154) | 🐙 Minor | ⭐⭐ | 0hmX | Adds PCB SVG snapshots for routed copper checks, displaying verdicts for various topology fixture boards. |
| [#106](https://github.com/tscircuit/signal-integrity-pipeline/pull/106) | 🐙 Minor | ⭐⭐ | 0hmX | Add RouteNetworkSolver to assemble routed geometry, field coefficients and electrical bindings into an ngspice deck. |
| [#167](https://github.com/tscircuit/signal-integrity-pipeline/pull/167) | 🐙 Minor | ⭐⭐ | camdi2002 | Fixes the calculation of transverse spacing in routeOblique cross-sections to use the closest-approach method for synthetic wire offsets. |

<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#172](https://github.com/tscircuit/signal-integrity-pipeline/pull/172) | 🐌 Tiny | 0hmX | Reproduces a failure in channel netlist generation when a zero-ohm jumper is used, ensuring that the two pads share a SPICE node while retaining separate endpoints for routed traces. |
| [#174](https://github.com/tscircuit/signal-integrity-pipeline/pull/174) | 🐌 Tiny | 0hmX | Updates DDR3 write declarations to use fast AM335x 9 mA strobe models that match voltage, drive strength, and termination, ensuring proper timing at 800 Mbps. |
| [#173](https://github.com/tscircuit/signal-integrity-pipeline/pull/173) | 🐌 Tiny | 0hmX | Reproduces a failure in the DDR3 write strobe edges test by rendering the full-board write fixtures shared TSX declarations and compiling its channel netlist with locked vendor IBIS inputs, marking the failure as expected for CI. |
| [#170](https://github.com/tscircuit/signal-integrity-pipeline/pull/170) | 🐌 Tiny | 0hmX | Updates the release process to set package.json version from the latest git tag and removes test gating for releases, allowing for smoother versioning and releases. |
| [#168](https://github.com/tscircuit/signal-integrity-pipeline/pull/168) | 🐌 Tiny | 0hmX | Renames the last two routed pipeline stages to standard circuit-simulation terms, updating all relevant files and documentation accordingly. |
| [#169](https://github.com/tscircuit/signal-integrity-pipeline/pull/169) | 🐌 Tiny | 0hmX | Fixes release job failures due to missing vendor IBIS models and ngspice, ensuring successful execution of tests in the CI pipeline. |
| [#111](https://github.com/tscircuit/signal-integrity-pipeline/pull/111) | 🐌 Tiny | 0hmX | Adds fixed-reference tests for field extraction, loss, IBIS packages and routed simulation, with the sources and tolerances recorded in the tests. Stacked on 110. |

</details>

### [tscircuit/compute-differential-pair-phase-skew](https://github.com/tscircuit/compute-differential-pair-phase-skew)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#18](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/18) | 🐳 Major | ⭐⭐⭐ | 0hmX | Computes running phase skew from pad to pad along each measured differential pair, allowing for interpolation of phase skew across uncoupled fanouts and enforcing bus length limits. |
| [#20](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/20) | 🐳 Major | ⭐⭐⭐ | 0hmX | Measures pad phase skew across the pair, allowing for accurate representation of phase differences when pads are staggered or positioned differently. |
| [#14](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/14) | 🐳 Major | ⭐⭐⭐ | 0hmX | Emit a pcb_differential_pair_phase_skew element for each measurable pair so viewers can draw the results directly. Stacked on 12. |
| [#22](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/22) | 🐙 Minor | ⭐⭐ | 0hmX | Adds optional sample_spacing_mm to getDifferentialPairPhaseSkew for consumers that want stored interpolated values along the trace, preserving original boundaries and gaps. |
| [#16](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/16) | 🐙 Minor | ⭐⭐ | 0hmX | Implements a continuous phase skew interpolation at the junctions of coupled runs in PCB designs, ensuring smooth transitions and accurate phase skew representation. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#19](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/19) | 🐌 Tiny | 0hmX | Adds a TSX reproduction where DNs source pad sits 1 mm closer to the coupled run than DPs, like a DDR DQS fanout, and introduces a negativeSourcePadX option to stagger the source pads in the PairBoard component. |
| [#15](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/15) | 🐌 Tiny | 0hmX | Add the KiCad forum board as a TSX fixture rendered through core and snapshot its phase skew overlay. The continuity assertion reproduces four jumps across the two traces and is marked as an expected failure. |
| [#12](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/12) | 🐌 Tiny | 0hmX | Raises the peer minimum version of circuit-json to 0.0.562, which includes the PCB phase skew element. |
| [#9](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/9) | 🐌 Tiny | 0hmX | Renames the package to compute-differential-pair-phase-skew to match the repo, updating the package.json name, repository URL, README, and tarball name in the release workflow. |
| [#11](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/11) | 🐌 Tiny | 0hmX | Updates the circuit-json development dependency to version 0.0.562 to prepare for upcoming phase skew changes using the released PCB element schema. |

</details>

### [tscircuit/pcb-viewer](https://github.com/tscircuit/pcb-viewer)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#1234](https://github.com/tscircuit/pcb-viewer/pull/1234) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a toggle to enable or disable the display of differential pair phase skew in the PCBViewer, allowing users to see where a trace leads or lags its partner, along with a tooltip indicating the phase skew measurement when hovering over traces. |
| [#1272](https://github.com/tscircuit/pcb-viewer/pull/1272) | 🐙 Minor | ⭐⭐ | 0hmX | Keeps phase skew coloring on the hovered differential pair trace in the Canvas overlay, ensuring consistent visual representation during hover interactions. |
| [#1271](https://github.com/tscircuit/pcb-viewer/pull/1271) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes the issue where hovering over a differential pair trace on the Canvas renderer hides the skew coloring, causing it to be drawn in plain hover copper instead. |

<details>
<summary>🐌 Tiny Contributions (12)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1263](https://github.com/tscircuit/pcb-viewer/pull/1263) | 🐌 Tiny | 0hmX | Recomputes the phase skew elements in the AM3352 DDR Track A fixture with compute-differential-pair-phase-skew20. Pad fanouts now ramp from the skew measured across the pair at each pad, instead of jumping to the first coupled value or showing no overlay. Traces and every other element are unchanged, and no dependencies are bumped. |
| [#1249](https://github.com/tscircuit/pcb-viewer/pull/1249) | 🐌 Tiny | 0hmX | Updates the project dependencies to use tscircuit0.0.3301 and tscircuitcore0.0.2491, incorporating a pad-to-pad phase skew fix and ensuring compatibility with existing locked versions. |
| [#1274](https://github.com/tscircuit/pcb-viewer/pull/1274) | 🐌 Tiny | 0hmX | Keeps skew coloring on the hovered differential pair trace in the WebGPU renderer, aligning it with the Canvas renderers behavior. |
| [#1248](https://github.com/tscircuit/pcb-viewer/pull/1248) | 🐌 Tiny | 0hmX | Bumps tscircuitcircuit-json-util from 0.0.120 to 0.0.135 to resolve export issues with convertSchematicLengthUnits in core 0.0.2483. |
| [#1239](https://github.com/tscircuit/pcb-viewer/pull/1239) | 🐌 Tiny | 0hmX | Stacked on 1234. Adds the tuning-bump and KiCad forum Cosmos examples with the overlay enabled, plus their TSX sources. The tuning-bump example shares the browser regressions board data from 1234. Both boards are generated with core 0.0.2483 from 1249. |
| [#1236](https://github.com/tscircuit/pcb-viewer/pull/1236) | 🐌 Tiny | 0hmX | Updates the circuit-to-canvas and circuit-json-webgpu dependencies to their latest versions, which include enhancements to the differential pair phase skew overlay functionality. |
| [#1233](https://github.com/tscircuit/pcb-viewer/pull/1233) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency to version 0.0.563, which moves zod back to devDependencies without requiring code changes. |
| [#1268](https://github.com/tscircuit/pcb-viewer/pull/1268) | 🐌 Tiny | 0hmX | Stacked on https:github.comtscircuitpcb-viewerpull1274, so the fixture opens with the Canvas and WebGPU hover fixes. Follows 1234, which is merged into main. Uses the approved overlays original whiteredblue palette. Keep the AM3352 fixture and regeneration tooling separate from the overlay implementation that 1234 merged. Download the published AM3352 DDR Track A v0.0.17 source and assets, then render using the published Core 0.0.2491, which retains pad-to-pad fanout coverage without extra interval samples. The three DDR pair declarations live in with-ddr-phase-skew.tsx, separate from the imported board source. Check in the PCB-view Circuit JSON and a fixture that opens it with skew enabled. The file retains all PCB and source records and omits the schematic records, which the PCB Viewer does not use. The existing Cosmos entry forwards to the fixture under testsfixtures. Refresh the Canvas snapshot with the new fixture. The generator only runs when invoked explicitly. sh fixturetestsfixturesdifferential-pair-phase-skewam3352-ddr-track-a bun fixtureregenerate-board.ts fixtuream3352-ddr-track-a.circuit.json  Verified 747 routed traces and that the overlay reaches all 12 trace endpoints across CK, DQS0, and DQS1. The Canvas browser snapshot test and TypeScript passed locally. !Regenerated AM3352 DDR phase skew across all three pairs(https:raw.githubusercontent.comtscircuitpcb-viewer09a746b10f7c0625d1bc95bc7f8f93e323fb5341tests__snapshots__ddr-phase-skew.png) |
| [#1278](https://github.com/tscircuit/pcb-viewer/pull/1278) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#1269](https://github.com/tscircuit/pcb-viewer/pull/1269) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#1258](https://github.com/tscircuit/pcb-viewer/pull/1258) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#1257](https://github.com/tscircuit/pcb-viewer/pull/1257) | 🐌 Tiny | GokulPandi-M | Fixes rendering issue in the WebGPU renderer for differential strobes pcb_differential_pair_phase_skew record, allowing proper display of DDR3L byte-lane boards. |

</details>

### [tscircuit/circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#364](https://github.com/tscircuit/circuit-to-canvas/pull/364) | 🐙 Minor | ⭐⭐ | 0hmX | Scale phase-skew intensity linearly to each pairs source_bus.max_length_skew. Use 2 mm if the bus or limit is missing. Split segments at the limit so the color stays saturated beyond it. With a zero limit, all nonzero skew is fully saturated. |
| [#353](https://github.com/tscircuit/circuit-to-canvas/pull/353) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes rendering issues at trace joints by ensuring gradient strokes are drawn correctly over joint discs, improving visual fidelity in PCB designs. |
| [#356](https://github.com/tscircuit/circuit-to-canvas/pull/356) | 🐙 Minor | ⭐⭐ | 0hmX | Bumps the tscircuitcore dependency to version 0.0.2483 to address continuous phase skew at touching coupled runs and refreshes the fade and KiCad forum snapshots, eliminating endpoint jumps in the forum fixture. |
| [#347](https://github.com/tscircuit/circuit-to-canvas/pull/347) | 🐙 Minor | ⭐⭐ | 0hmX | Adds functionality to draw differential pair phase skew on Canvas copper, allowing users to visualize phase skew in traces with color gradients based on skew measurements. |
| [#346](https://github.com/tscircuit/circuit-to-canvas/pull/346) | 🐙 Minor | ⭐⭐ | 0hmX | Adds functionality to emit differential pair phase skew measurements from the core during fixture board rendering. |
| [#345](https://github.com/tscircuit/circuit-to-canvas/pull/345) | 🐙 Minor | ⭐⭐ | 0hmX | Adds the tscircuit package as a dependency to enable runtime modules for Canvas fixtures in the Core. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#357](https://github.com/tscircuit/circuit-to-canvas/pull/357) | 🐌 Tiny | 0hmX | Bump tscircuit to 0.0.3295 to pick up the release that includes the phase skew continuity fix |
| [#352](https://github.com/tscircuit/circuit-to-canvas/pull/352) | 🐌 Tiny | 0hmX | Reproduces the phase skew seams on Canvas as seen in the KiCad forum, focusing on the overlay and zero crossing. |
| [#343](https://github.com/tscircuit/circuit-to-canvas/pull/343) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency to version 0.0.562 to support PCB phase-skew elements in Canvas rendering. |
| [#344](https://github.com/tscircuit/circuit-to-canvas/pull/344) | 🐌 Tiny | 0hmX | Updates the dependency version of format-si-unit to 0.0.12 for the TSX fixture runtime, enabling the import of formatMm. |
| [#359](https://github.com/tscircuit/circuit-to-canvas/pull/359) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#355](https://github.com/tscircuit/circuit-to-canvas/pull/355) | 🐌 Tiny | tscircuitbot | Automated package update |

</details>

### [tscircuit/circuit-json-webgpu](https://github.com/tscircuit/circuit-json-webgpu)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#153](https://github.com/tscircuit/circuit-json-webgpu/pull/153) | 🐙 Minor | ⭐⭐ | 0hmX | Keeps the phase skew coloring on hovered differential pair traces, aligning the rendering behavior with the overlay and fixing a rendering inconsistency. |
| [#149](https://github.com/tscircuit/circuit-json-webgpu/pull/149) | 🐙 Minor | ⭐⭐ | 0hmX | Matches the circuit-to-canvas change. Both traces fade linearly from white to blue or red as absolute skew approaches their source buss max_length_skew. A missing bus or limit uses 2 mm. A zero limit gives any nonzero skew full color. Custom palettes follow the same rule. |
| [#154](https://github.com/tscircuit/circuit-json-webgpu/pull/154) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes the rendering issue where hovering a differential pair trace incorrectly displays it in plain hover copper instead of its skew coloring. |
| [#145](https://github.com/tscircuit/circuit-json-webgpu/pull/145) | 🐙 Minor | ⭐⭐ | 0hmX | Bumps tscircuitcore to version 0.0.2483 and regenerates WebGPU forum snapshots to eliminate phase skew value jumps at touching runs. |
| [#142](https://github.com/tscircuit/circuit-json-webgpu/pull/142) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes rendering issues with phase skew fades and hover highlights in WebGPU, ensuring accurate visual representation of traces and joints. |
| [#134](https://github.com/tscircuit/circuit-json-webgpu/pull/134) | 🐙 Minor | ⭐⭐ | 0hmX | Adds functionality to visualize differential pair phase skew in WebGPU, allowing users to see trace performance variations through color gradients. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#144](https://github.com/tscircuit/circuit-json-webgpu/pull/144) | 🐌 Tiny | 0hmX | Updates the tscircuitcircuit-json-util dependency to version 0.0.135 to align with core version 0.0.2483, which includes a fix for phase skew at touching coupled runs. |
| [#146](https://github.com/tscircuit/circuit-json-webgpu/pull/146) | 🐌 Tiny | 0hmX | Bump tscircuit to 0.0.3295, which depends on core 0.0.2483 and carries the phase skew interpolation fix. |
| [#141](https://github.com/tscircuit/circuit-json-webgpu/pull/141) | 🐌 Tiny | 0hmX | Reproduces rendering issues with phase skew seams and hover highlights in WebGPU, ensuring accurate visual representation during interactions. |
| [#139](https://github.com/tscircuit/circuit-json-webgpu/pull/139) | 🐌 Tiny | 0hmX | Updates the tscircuitcore dependency to version 0.0.2478 to enable TSX fixtures to emit phase-skew records. |
| [#133](https://github.com/tscircuit/circuit-json-webgpu/pull/133) | 🐌 Tiny | 0hmX | Bump the tscircuit devDependency from 0.0.3031 to 0.0.3293, addressing compatibility issues with core 0.0.2217. |
| [#132](https://github.com/tscircuit/circuit-json-webgpu/pull/132) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency to version 0.0.562 to enable typing of phase skew records emitted by core. |

</details>

### [tscircuit/tscircuit-pullrequest-deterministic-checks](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#13](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/13) | 🐙 Minor | ⭐⭐ | 0hmX | Warns on added JavaScriptTypeScript division or divisor lines using zero literals, lengthssizes, common distancemagnitude calls, or same-file const aliases of those values. |
| [#12](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/12) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a deterministic error to block pull requests that define multiple top-level functions in a single file, ensuring each function is in its own file. |
| [#9](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/9) | 🐙 Minor | ⭐⭐ | 0hmX | Adds an advisory warning for TypeScript function annotations that explicitly accept or return undefined, encouraging better handling of absence at the caller level. |
| [#8](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/8) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a blocking deterministic check to prevent new PrimitiveComponent subclasses in subcircuit inflators within the tscircuitcore target, ensuring reuse or centralization of deferred restoration work. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#11](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/11) | 🐌 Tiny | 0hmX | Adds a warning to review the wording, commands, and examples before requesting review when a README file is changed, added, deleted, or renamed. |
| [#6](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/6) | 🐌 Tiny | 0hmX | Adds schemaredeclared-shared-shape, a non-blocking check scoped to tscircuitcircuit-json that warns when a new or edited top-level TypeScript type or Zod object matches the shape of an unchanged export from srccommon |
| [#7](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/7) | 🐌 Tiny | 0hmX | Adds a warning-only schemamissing-measurement-unit rule for added TypeScript number and direct Zod number() fields in Circuit JSON, checking for numeric property names without units. |

</details>

### [tscircuit/schematic-trace-solver](https://github.com/tscircuit/schematic-trace-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#1489](https://github.com/tscircuit/schematic-trace-solver/pull/1489) | 🐳 Major | ⭐⭐⭐ | MustafaMulla29 | Fixes U_REGs ground connection on the wireless split keyboard power sheet by ensuring SW_NODE2 trace does not overlap with the GND connector, allowing for proper routing without visual confusion. |
| [#1463](https://github.com/tscircuit/schematic-trace-solver/pull/1463) | 🐳 Major | ⭐⭐⭐ | mohan-bee | Reduces the time taken to check for overlapping net labels by only considering labels that actually overlap, improving performance significantly. |
| [#1490](https://github.com/tscircuit/schematic-trace-solver/pull/1490) | 🐙 Minor | ⭐⭐ | MustafaMulla29 | Fixes the displayVcom label on the wireless split keyboard processor sheet by preventing its connector from passing through other pins, ensuring proper label placement and avoiding collisions with unconnected pins. |
| [#1488](https://github.com/tscircuit/schematic-trace-solver/pull/1488) | 🐙 Minor | ⭐⭐ | MustafaMulla29 | Fixes the bend in R_BAT_ENs ground trace on the wireless split keyboard debug sheet by restoring simplified label detours after the label is drawn inline. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1492](https://github.com/tscircuit/schematic-trace-solver/pull/1492) | 🐌 Tiny | tscircuitbot | Updates the package version from v0.0.250 to v0.0.252 in package.json for GitHub Packages. |
| [#1487](https://github.com/tscircuit/schematic-trace-solver/pull/1487) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.249 to 0.0.250 in package.json for jscdn. |
| [#1465](https://github.com/tscircuit/schematic-trace-solver/pull/1465) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.248 to 0.0.249 in package.json for GitHub Packages. |
| [#1486](https://github.com/tscircuit/schematic-trace-solver/pull/1486) | 🐌 Tiny | MustafaMulla29 | Adds full-sheet schematic trace solver repros for three sheets of rushabhcodeswireless-split-keyboard 0.4.4 (left half, left.circuit.tsx). |
| [#1462](https://github.com/tscircuit/schematic-trace-solver/pull/1462) | 🐌 Tiny | mohan-bee | Adds a test to count the number of reads performed by the solver when checking non-overlapping net labels on traces, ensuring reproducibility in CI without relying on wall-clock time. |

</details>

### [tscircuit/test-github-automerge](https://github.com/tscircuit/test-github-automerge)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#122](https://github.com/tscircuit/test-github-automerge/pull/122) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcircuit-json-util package from version 0.0.135 to 0.0.136 in the development dependencies. |
| [#120](https://github.com/tscircuit/test-github-automerge/pull/120) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcircuit-json-util package to version 0.0.135 in the development dependencies. |

</details>

### [tscircuit/circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#966](https://github.com/tscircuit/circuit-json-to-kicad/pull/966) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#962](https://github.com/tscircuit/circuit-json-to-kicad/pull/962) | 🐌 Tiny | rushabhcodes | Fixes unkeyed source traces by preserving KiCad ratsnest connections and allocating fallback nets for unassigned connections. |
| [#961](https://github.com/tscircuit/circuit-json-to-kicad/pull/961) | 🐌 Tiny | rushabhcodes | Reproduces 31 with three unrouted resistors and two unkeyed source traces sharing a port, verifying that their exported pads must share one nonzero net while the independent control net stays intact. |

</details>

### [tscircuit/circuit-json-to-footprinter](https://github.com/tscircuit/circuit-json-to-footprinter)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#143](https://github.com/tscircuit/circuit-json-to-footprinter/pull/143) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#142](https://github.com/tscircuit/circuit-json-to-footprinter/pull/142) | 🐌 Tiny | rushabhcodes | Updates the dependencies for tscircuitfootprinter and circuit-json to match the required versions for tscircuit 0.0.3300, removing the need for workaround dependency pins. |

</details>

### [tscircuit/altiumts](https://github.com/tscircuit/altiumts)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#282](https://github.com/tscircuit/altiumts/pull/282) | 🐙 Minor | ⭐⭐ | rushabhcodes | Fixes binary export rejection of solder mask fields by preserving native pad solder mask expansion settings in binary PCBs. |
| [#279](https://github.com/tscircuit/altiumts/pull/279) | 🐙 Minor | ⭐⭐ | rushabhcodes | Fixes the binary PCB writers rejection of layer hole offsets, enabling the export of off-center drills while ensuring visual reproduction accuracy. |

<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#288](https://github.com/tscircuit/altiumts/pull/288) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#287](https://github.com/tscircuit/altiumts/pull/287) | 🐌 Tiny | tscircuitbot | Automated package update |
| [#281](https://github.com/tscircuit/altiumts/pull/281) | 🐌 Tiny | rushabhcodes | Reproduces the binary writer rejecting native pad solder-mask expansion fields. |
| [#278](https://github.com/tscircuit/altiumts/pull/278) | 🐌 Tiny | rushabhcodes | Reproduces the issue of rejected PCB drill offsets in binary serialization and provides a visual snapshot of the input and rejection result. |

</details>

### [tscircuit/easyeda-converter](https://github.com/tscircuit/easyeda-converter)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#670](https://github.com/tscircuit/easyeda-converter/pull/670) | 🐙 Minor | ⭐⭐ | GokulPandi-M | Reproduces the issue where the converter drops the paste opening for the ESP32-C3FH4X Wi-Fi chip, ensuring the correct paste opening size is maintained during import. |

### [tscircuit/circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#282](https://github.com/tscircuit/circuit-json-to-gerber/pull/282) | 🐙 Minor | ⭐⭐ | MustafaMulla29 | Fixes the handling of pill solder paste rotation by integrating it into the aperture geometry, ensuring consistent rendering without the need for load rotation commands. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#281](https://github.com/tscircuit/circuit-json-to-gerber/pull/281) | 🐌 Tiny | MustafaMulla29 | Reproduces the bug where rotated pill solder paste is incorrectly rendered across fine-pitch pads, providing a comprehensive test case for the issue. |

</details>

### [tscircuit/high-density-b01](https://github.com/tscircuit/high-density-b01)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#31](https://github.com/tscircuit/high-density-b01/pull/31) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | Constrain B01 routing to respect physical board geometry and edge clearance requirements during routing operations. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#32](https://github.com/tscircuit/high-density-b01/pull/32) | 🐌 Tiny | imrishabh18 | Captures the current route with via copper crossing the physical board edge. |

</details>

### [tscircuit/3d-viewer-placement-editor](https://github.com/tscircuit/3d-viewer-placement-editor)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#5](https://github.com/tscircuit/3d-viewer-placement-editor/pull/5) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | Changes Replace the build-time viewer bridge with the public CadViewport API from tscircuit3d-viewer1152. Use the viewport for component transforms, board geometry, overlays, projection changes, and frame subscriptions. The placement editor owns its gestures and edit history. Keep the standalone browser bundle compatible with host apps by excluding Node-only compiler paths. React and React DOM remain the only runtime peers. Use tscircuit3d-viewer0.0.655 from npm, which ships the public CadViewport API.  Verification Passed the frozen-lockfile install, formatting, type check, six unit tests, package build, and Cosmos export. Chrome smoke-tested the exported RP2040 Shapr3D fixture, including inline history and projection changes on the same canvas. Installed the packed viewer in a standalone React 19 and Vite Plus host. The host passed type checking, production bundling, and Chrome smoke tests covering simultaneous viewers, rotation and translation, draft callbacks, composer handoff, and remounting. Verified embedded Manifold when the hosts content security policy allows it and JSCAD fallback under the stricter policy. Neither path requested a separate WASM asset. The packed archive is 13.74 MB with source maps. |
| [#4](https://github.com/tscircuit/3d-viewer-placement-editor/pull/4) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | The placement viewer tints a component and its selection outline red when the entire component clears the PCB perimeter, handling various edge cases and ensuring accurate visual feedback during component movements. |
| [#3](https://github.com/tscircuit/3d-viewer-placement-editor/pull/3) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | What changed 03-history  Shapr3D is the only example in the Cosmos catalog. It opens the bundled RP2040 motor controller v1.0.57 with five editable placement operations. Start fresh opens an empty history on the same board. The history sidebar supports editing parameters inside expanded History steps, reordering and grouping steps, suppression, deletion, duplication, breakpoints, and merging. Replaying a step updates the 3D placement, the draft passed to the host, and the review prompt. Undo and Redo restore the step tree and its placement together. The viewer exposes this layout through historyLayoutshapr3d. The fixture uses the optional initialHistory prop to stage its sample operations by PCB component ID. This also removes the unused Show grid toolbar button.  Try it Run bun run cosmos and open 03-history  Shapr3D. Click Move J1 or its chevron. Change X (mm) in the expanded row, click Apply, then open Review prompt to see the absolute target. Choose Delete step followed by Undo deletion to restore it. Inserting a breakpoint after Rotate BZ1 pauses the three later steps. The example follows the classic Shapr3D History cards illustrated in the manual(https:support.shapr3d.comhcen-usarticle_attachments11017077131036page80). Open the Cosmos fixture(https:circuit-json-3d-placement-viewer-git-feat-shap-f3d492-tscircuit.vercel.app?fixture7B22path223A22src2Fexamples2F03-history.fixture.tsx222C22name223A22Shapr3D227D)  Verification bun run format:check, bun run typecheck, bun test (6 tests), bun run build, and bun run cosmos-export passed locally. Verified at 640 px and 1280 px that Move J1 expands inside History. Applying X  15.9 mm updated the AI prompt, Undo restored 17.15 mm, and Escape discarded a Y edit. Also checked group and individual inputs, rotation, board side, and a board resize edited to 46 mm from its history row. Verified deletion and undo, breakpoint replay, Start fresh, and the direct link to the sole Cosmos fixture with its five sample operations. |
| [#1](https://github.com/tscircuit/3d-viewer-placement-editor/pull/1) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | Changes Add a Bun, React Cosmos, and Vite project with Sensor hub and RP2040 motor controller fixtures, plus the four placement history layouts. Stage component moves, rotations, and side flips on the existing 3D scene. Include group selection, movement arrows, collision guides, and editable history. Export CircuitJson3dPlacementViewer with typed draft and prompt callbacks for a future tscircuit desktop viewer tab. Drafts preserve the original Circuit JSON. Migrate the viewer implementation to strict TypeScript. Give placement state and history explicit types, and separate viewport gestures from camera control, picking, and guide drawing.  Verification bun run format:check, bun run typecheck, bun test, bun run build, and bun run cosmos-export. Chrome smoke checks for the exported Cosmos site, including group movement, rotation, flipping, prompt copy, undo and redo, history, and the RP2040 render. Chrome smoke checks for independent React embeds, draft and prompt callbacks, and remounting with React Strict Mode. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/3d-viewer-placement-editor/pull/2) | 🐌 Tiny | imrishabh18 | Moves renderer dependencies to devDependencies, bundles them in the package, and replaces tsup.config.ts with a build command in package.json. |

</details>

### [tscircuit/3d-viewer](https://github.com/tscircuit/3d-viewer)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1152](https://github.com/tscircuit/3d-viewer/pull/1152) | 🐌 Tiny | imrishabh18 | Motivation The Circuit JSON placement viewer needs a supported way to preview edits in the live CAD scene. This gives it an upstream API it can adopt in place of its build-time source bridge.  Changes Expose a typed CadViewport through onViewportReady for JSCAD, Manifold, and pre-rendered GLB scenes. Pick by pcb_component_id, look up component and board geometry, and apply temporary world-space transforms. Late-loading models receive the active preview and an empty transform map restores the loaded poses. Switch camera projection in place. Let hosts attach overlays, subscribe to frames, request a redraw, and opt into demand rendering. Add opt-in external input mode so the host can own its pointer and keyboard interactions. The renderer continues to own the WebGL canvas and geometry lifetime. Use the effective field of view when fitting the camera and dragging section planes. Preserve perspective zoom and the far clipping distance in saved camera sessions. Older sessions use unit zoom and the cameras default clipping distance.  Verification bun run format:check, bunx tsc --noEmit, bun run build, and bun run test:node-bundle. bun test passed all 262 unit tests. |

</details>

### [tscircuit/kicadts](https://github.com/tscircuit/kicadts)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#124](https://github.com/tscircuit/kicadts/pull/124) | 🐙 Minor | ⭐⭐ | rushabhcodes | Fixes the issue where valid Olimex schematic bus entries were rejected as duplicated fields due to incorrect handling of singleton fields in the bus and bus entry parser. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#123](https://github.com/tscircuit/kicadts/pull/123) | 🐌 Tiny | rushabhcodes | Olimex ESP32-PoE Rev M2 fails to parse with bus_entry does not support repeated child tokens: at, size, stroke, uuid, even though each field occurs once. Adds the unmodified Olimex schematic, its license and provenance, and two test.failing regressions. All 44 bus entries and 50 buses are extracted without changing their coordinates, stroke settings, or UUIDs. The passing controls cover the source geometry, both entry directions, genuinely duplicated singleton fields, and malformed sizes. The failing tests also cover round-trip preservation and the schematic collection API. Tracked visual snapshots: source geometry and current import failure. These are focused bus geometry views, not renders of the complete schematic. Update them with BUN_UPDATE_SNAPSHOTS1 bun test testssexprreprosKicadSchOlimexBus.test.ts. |

</details>

### [tscircuit/altium-to-circuit-json](https://github.com/tscircuit/altium-to-circuit-json)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#260](https://github.com/tscircuit/altium-to-circuit-json/pull/260) | 🐌 Tiny | rushabhcodes | Fixes zero-length schematic wire segments from merging separate named nets into one imported source trace. |
| [#259](https://github.com/tscircuit/altium-to-circuit-json/pull/259) | 🐌 Tiny | rushabhcodes | Reproduces a bug where duplicate wire vertex shorts in the SimpleFOC Mini schematic cause incorrect net connections, adding tests to validate the issue. |
| [#257](https://github.com/tscircuit/altium-to-circuit-json/pull/257) | 🐌 Tiny | rushabhcodes | Fixes the issue where TI LaunchPad U102 imported its mode-0 body and six pins despite the component selecting DISPLAYMODE1, ensuring consistent selection of active parts and display modes for component pins, bodies, and inherited records. |
| [#256](https://github.com/tscircuit/altium-to-circuit-json/pull/256) | 🐌 Tiny | rushabhcodes | Reproduces a bug where TI MSP-EXP430G2ET LaunchPads U102 component incorrectly selects Altium display mode 1, leading to disconnection of all six imported pins from original wires. |

</details>

### [tscircuit/circuit-json-to-altium](https://github.com/tscircuit/circuit-json-to-altium)


<details>
<summary>🐌 Tiny Contributions (12)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#200](https://github.com/tscircuit/circuit-json-to-altium/pull/200) | 🐌 Tiny | rushabhcodes | Fixes drill offset loss for TI PMP23595 terminals during Altium export by converting board-coordinate offsets to local coordinates and ensuring correct offsets are written to copper-layer entries. |
| [#233](https://github.com/tscircuit/circuit-json-to-altium/pull/233) | 🐌 Tiny | rushabhcodes | Fixes the export of NEMA17 boards USB-C polygon pads to preserve their contours and openings, ensuring accurate representation in the PCB design. |
| [#232](https://github.com/tscircuit/circuit-json-to-altium/pull/232) | 🐌 Tiny | rushabhcodes | Reproduces the issue of overlapping squares for NEMA17 USB-C polygon pads and adds tests to validate their contours and positions. |
| [#230](https://github.com/tscircuit/circuit-json-to-altium/pull/230) | 🐌 Tiny | rushabhcodes | Fixes the issue where the NEMA17 boards DATA and PWR labels lose their knockout backgrounds during export by preserving native inverted-text fields and their uniform 0.18 mm border margins. |
| [#229](https://github.com/tscircuit/circuit-json-to-altium/pull/229) | 🐌 Tiny | rushabhcodes | Reproduces the issue where NEMA17 boards DATA and PWR knockout labels export as ordinary text, losing their 0.18 mm borders, by adding comprehensive tests for the knockout text rendering. |
| [#199](https://github.com/tscircuit/circuit-json-to-altium/pull/199) | 🐌 Tiny | rushabhcodes | Reproduces lost drill offsets for the TI PMP23595 power board by replacing synthetic fixtures with the actual board and preserving drill offsets in the test import adapter. |
| [#202](https://github.com/tscircuit/circuit-json-to-altium/pull/202) | 🐌 Tiny | rushabhcodes | Preserve SMT pad solder-mask coverage and explicit margins when exporting to Altium. |
| [#201](https://github.com/tscircuit/circuit-json-to-altium/pull/201) | 🐌 Tiny | rushabhcodes | Fixes the issue where SMT solder-mask margins are lost when exporting the SimpleFOC Mini board back to Altium. |
| [#215](https://github.com/tscircuit/circuit-json-to-altium/pull/215) | 🐌 Tiny | rushabhcodes | Reserves declared and allocated PCB net names to ensure uniqueness, preventing naming collisions during net generation. |
| [#213](https://github.com/tscircuit/circuit-json-to-altium/pull/213) | 🐌 Tiny | rushabhcodes | Allocates unique filenames for schematic documents to prevent overwriting and collisions when generating files from distinct source paths. |
| [#212](https://github.com/tscircuit/circuit-json-to-altium/pull/212) | 🐌 Tiny | rushabhcodes | Fixes filename collisions that cause the NEMA17 schematic to be overwritten and ensures all schematic files are preserved during extraction. |
| [#214](https://github.com/tscircuit/circuit-json-to-altium/pull/214) | 🐌 Tiny | rushabhcodes | Fixes duplicate naming of distinct nets on the NEMA17 board during export, ensuring unique net names in the output. |

</details>

### [tscircuit/high-density-repair03](https://github.com/tscircuit/high-density-repair03)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#227](https://github.com/tscircuit/high-density-repair03/pull/227) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | Modifies the via movement logic in the TraceContactRepairSolver to continue moving vias even after a same-count move, ensuring that vias can clear pads effectively during autorouting. |

### [tscircuit/contribution-tracker](https://github.com/tscircuit/contribution-tracker)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#430](https://github.com/tscircuit/contribution-tracker/pull/430) | 🐌 Tiny | hrithik18k | Updates the Open Collective profile URL for the user hrithik18k in the sponsorship profiles JSON file. |

</details>

## Changes by Contributor

### [seveibar](https://github.com/seveibar)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#1008](https://github.com/tscircuit/circuit-to-svg/pull/1008) | 🐳 Major | ⭐⭐⭐ | The Arduino Uno USB interface has seven global labels on adjacent ATmega16U2 pins. Their wire anchors are correct, but the default label frame overlaps the next row. The schematic also marks the oscillator resistor R1 do not populate. These two details are from the full Arduino Uno root sheet. Each row compares KiCads native SVG plot, the released tscircuit rendering, and the combined importer and renderer changes. !KiCad, previous tscircuit render, and fixed tscircuit render of R1 and the seven labels on U3(https:github.comuser-attachmentsassets80102232-da79-47f9-a824-16d22f29f254) Use each labels explicit font size for its text, outline, stroke and bounds, including rotated labels. Labels with no size keep the existing dimensions. Draw a red X over unpopulated schematic components and dim the symbol underneath. Schematic-only designs use their own DNP flag. When that flag is absent, a linked PCB component can supply the placement status. The snapshot uses the resistor, crystal and microcontroller from the Uno importer fixture(https:github.comtscircuitkicad-to-circuit-jsonpull335). The regression measures the gap between all seven outlines, including their strokes, and checks that only R1 receives the cross. It also exercises physical units, all four label orientations, PCB fallback and a symbol with an offset origin.  Before  After   ---  ---   !U3 labels and R1 before(https:raw.githubusercontent.comtscircuitcircuit-to-svgc8fd2cce74dbeb0f86096c1ed68d7fbcc16bc959testssch__snapshots__arduino-uno-label-size-and-dnp.snap.svg)  !U3 labels and R1 after(https:raw.githubusercontent.comtscircuitcircuit-to-svg0b053a111e4b2b6e9e3b3ad553af4f368fb59460testssch__snapshots__arduino-uno-label-size-and-dnp.snap.svg)  Verified locally with all 127 schematic tests, TypeScript and the package build. The linked schema(https:github.comtscircuitcircuit-jsonpull1065) and unit conversion(https:github.comtscircuitcircuit-json-utilpull333) previews are pinned by commit for cross-repository testing. |
| [#667](https://github.com/tscircuit/jlcsearch/pull/667) | 🐳 Major | ⭐⭐⭐ | Adds manufacturer filtering to the microcontroller list, allowing users to filter results based on manufacturer names from the catalog. |
| [#39](https://github.com/tscircuit/tscircuit-desktop/pull/39) | 🐳 Major | ⭐⭐⭐ | Desktop can now open Altium boards, schematic sheets, and projects from the File menu, command palette, or Files panel. Open a .PcbDoc or .SchDoc to preview it as Circuit JSON. The PCB and Schematic tabs follow the projects document references across names and folders. If several sheets match, the tab opens the project list. Same-named companions also work without a project file. Open a .PrjPcb to choose from the projects boards and sheets, including documents in subfolders. Chat targets the selected native file. ASCII files keep their original source and refresh after edits. Compound-binary files open for viewing. Editing one requires an ASCII copy. |
| [#38](https://github.com/tscircuit/tscircuit-desktop/pull/38) | 🐳 Major | ⭐⭐⭐ | Desktop can now open a native KiCad design from its File menu, command palette, or workspace file tree. The file opens beside a chat that can edit the original design in its folder. The viewer converts boards, schematics, footprints, symbol libraries, and paired project files to Circuit JSON in a local worker. Source shows the original KiCad text. The preview refreshes after agent changes or when the app regains focus. The Schematic tab opens the associated native schematic from a KiCad board or project. Desktop first checks for a same-named schematic in the folder, then for the root sheet identified by the boards footprint paths. The PCB tab returns to the board, and the active filename follows the selection in both Source and chat. I opened the Arduino Uno PCB through the macOS file picker and verified its traces, pads, and silkscreen in the PCB viewer. Tests cover each native format, switching chat targets, refresh after an edit, and error recovery. A signed-in Codex turn changed the boards revision text from RevC to RevD. The native file differed by exactly one byte, KiCad 10.0.3 exported it successfully, and conversion retained the updated label on bottom copper.  Native KiCad source  PCB preview   ---  ---   !KiCad board source(https:github.comuser-attachmentsassets9a232865-f21e-4c43-80e7-339b9c9a7966)  !Rendered Arduino Uno PCB(https:github.comuser-attachmentsassets67cfab51-c1ce-4274-9bd0-e6a94ed59f42)   PCB with its Schematic tab  Opened native schematic   ---  ---   !PCB with linked schematic(https:github.comuser-attachmentsassets427e65c4-fd3b-4de0-b5c2-72703ace0e88)  !Native Arduino Uno schematic(https:github.comuser-attachmentsassetsb7b9da9c-9728-41d4-ab3f-f15fb2cec09a)  Implemented with GPT-6 in Codex. |
| [#1065](https://github.com/tscircuit/circuit-json/pull/1065) | 🐙 Minor | ⭐⭐ | Adds optional font size to schematic net labels and a do-not-place flag for schematic components, preserving important KiCad data when importing. |
| [#333](https://github.com/tscircuit/circuit-json-util/pull/333) | 🐙 Minor | ⭐⭐ | Adds functionality to scale net label font sizes with schematic units and bounds, improving the rendering of net labels in KiCad imports. |
| [#326](https://github.com/tscircuit/circuit-json-util/pull/326) | 🐙 Minor | ⭐⭐ | Indexes differential-pair measurements and samples phase skew on picked copper, allowing renderers to iterate this index and enabling interactive viewers to query signed differences in millimeters at the nearest picked trace on the active copper layer. |
| [#59](https://github.com/tscircuit/motorcontrol/pull/59) | 🐙 Minor | ⭐⭐ | Removes the quarter-turn prompt from the landing page, guided setup, and both downloadable NEMA17 manuals, replacing it with a short 20-step move at existing speed. |
| [#1](https://github.com/tscircuit/probe-robot-arm/pull/1) | 🐙 Minor | ⭐⭐ | Rigid Base 3 Adds a compact version of the cylindrical flying-probe arm. Its internal ring and deck are each single-piece, 244 mm diameter prints. The centered parts leave 6 mm on each side of a P2S bed. The 216T ring works with the module-1 12T pinion at 102 mm center distance for an 18:1 reduction. The fixed base relocates the motor and four rollers. The 244 mm square stand, reduced cage footprint and ten mounting positions match the deck. The one-piece cage is 324 mm tall and needs a taller printer.  Checks Sliced both plates of the editable Bambu Studio project with the P2S 0.4 mm preset, a 0.20 mm layer height, Generic PETG and a 3 mm outer brim. Verified solid, bed-oriented STL meshes, the six ring bolt interfaces, ten cage feet and full linear travel. Checked 65 gear phases, nine linear poses, 24 base angles and ten service explosion stages. Loaded all five site views and checked the compact assembly, gearing, navigation and mobile layout in Chromium. Rigid Base 2s rebuilt cage volume also matches its published CAD. Physical printing and testing are pending. |
| [#4](https://github.com/tscircuit/devices.tscircuit.com/pull/4) | 🐙 Minor | ⭐⭐ | Updates the limit-switch mounting drawing to use released CAD geometry, correcting the model height and ensuring consistent rendering across sheets. |

<details>
<summary>🐌 Tiny Contributions (15)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#332](https://github.com/tscircuit/schematic-viewer/pull/332) | 🐌 Tiny | Updates the schematic viewer to use the KiCad label size and DNP renderer, marking unpopulated components with a red cross and updating dependencies for schema and unit conversion. |
| [#6655](https://github.com/tscircuit/tscircuit/pull/6655) | 🐌 Tiny | A native KiCad schematic opened with tscircuit now keeps its label sizes and shows a cross on do-not-populate symbols. |
| [#519](https://github.com/tscircuit/jscad-electronics/pull/519) | 🐌 Tiny | Implements five vendor-neutral mechanical dimensions for USB-C connectors, enhancing the rendering of the shell, cavity, and tongue based on specified measurements. |
| [#6151](https://github.com/tscircuit/tscircuit.com/pull/6151) | 🐌 Tiny | Add Shop beside Docs in the shared desktop and mobile navigation and in the Explore footer. Both links open the tscircuit storefront at https:shop.tscircuit.com. |
| [#6570](https://github.com/tscircuit/runframe/pull/6570) | 🐌 Tiny | Aligns the root Circuit JSON override and unit conversion package with the viewer to preserve explicit net label sizes and do-not-populate flags in the standalone bundle. |
| [#1058](https://github.com/tscircuit/docs/pull/1058) | 🐌 Tiny | Documents the wire harness drawing API that landed in tscircuitcore5792, providing a guide with ten examples and reference pages for four new elements. |
| [#1061](https://github.com/tscircuit/docs/pull/1061) | 🐌 Tiny | Adds a Shop link to the documentation navbar and footer, directing users to the shop website. |
| [#335](https://github.com/tscircuit/kicad-to-circuit-json/pull/335) | 🐌 Tiny | Fixes KiCad global label size retention and ensures do-not-populate flag is preserved during import. |
| [#81](https://github.com/tscircuit/tscircuit.com-landing/pull/81) | 🐌 Tiny | Moves the Explore more boards link beside the physically verified hardware heading, removes the separate Featured boards gallery, and updates the gallery with new images and links for specific boards. |
| [#80](https://github.com/tscircuit/tscircuit.com-landing/pull/80) | 🐌 Tiny | Adds a Shop link beside Docs in the desktop navigation and mobile menu and in the Product footer, linking to the tscircuit storefront. |
| [#64](https://github.com/tscircuit/motorcontrol/pull/64) | 🐌 Tiny | Remove the v4 enclosure for PCB v1.0.57 from the Assets page and the published catalog. This retires the STEP and STL downloads for the plain cover, sticker-pocket cover, and bottom housing. The mechanical README links to the archived exports alongside the original CadQuery source and fit notes. The v1.0.58 flat-top enclosure keeps its cover and spacer downloads. Its listing now also links to the single-label and 60-up PDFs. A redirect preserves existing links to the shared label artwork. Verified the TypeScript checks, a reproducible build of the static assets and dashboard CSS, all 52 Python tests, the native host tests, and the JavaScript dashboard tests. On the Assets preview, all six retired CAD URLs and their catalog return 404. The current flat-top cover and tray both open in the 3D viewer. The shared label files download correctly from their new URLs and the old label links redirect there. |
| [#58](https://github.com/tscircuit/motorcontrol/pull/58) | 🐌 Tiny | Follow-up to 57. The LEDs sit about 5.4 mm below the roof, so the top holes only show them from nearly straight above. This adds a notch in the side wall beside each LED so they are visible from the side too. Not printed or test-fitted yet. |
| [#57](https://github.com/tscircuit/motorcontrol/pull/57) | 🐌 Tiny | Adds a printable spacer tray and cover for the RP2040 motor-controller PCB v1.0.58 to the Assets page. Nothing has been printed or test-fitted yet. |
| [#61](https://github.com/tscircuit/motorcontrol/pull/61) | 🐌 Tiny | Adds a two-piece rear enclosure for the NEMA23 controller marked REV N  PROTOTYPE, v1.4.27. The 56 mm scalloped PCB uses four 4 mm holes on a 50  32 mm rear pattern. The spring clamp and both USB-C ports are accessible with the cover installed. PCB design(https:tscircuit.comimrishabh18nema-23-stepper-controller?version1.4.27pcb) The R2 cover has a continuous 1.8 mm roof over the driver and buzzer and pairs with the R1 tray. The Motorcontrol Assets page includes a print-oriented 3MF with both parts, plus individual STEP and STL downloads and rotatable previews. The CAD source includes the release-specific component envelopes, fastener stack and assembly notes. Mounting and print guide(https:github.comtscircuitmotorcontroltree6ee5f9df746d5c56fac4f6b3d0d1657d905501a8mechanicalnema23-enclosure) !Assembled and exploded views of the enclosure on the NEMA23 motor(https:raw.githubusercontent.comtscircuitmotorcontrol6ee5f9df746d5c56fac4f6b3d0d1657d905501a8docsnema23-enclosureassembly.webp)  Verification Checked the PCB outline, 135 component envelopes, solder tails, screw bores, terminal service access and both USB plug paths. Minimum nominal gap is 0.70 mm at the terminal. The bulk capacitor has 3.0 mm of roof clearance. Reimported both STEP solids and checked that each STL is a single watertight body. The two 3MF objects match the oriented STL meshes vertex for vertex. Bambu Studio sliced the published 3MF with supports off at 0.20 mm on the X1 Carbon PETG HF profile. Estimate for both parts is 40 minutes and 22 g. Ran the asset type checks, static build and Python tests, and opened both WebGL previews at desktop and mobile widths. This is an R2 fit-test assembly. The motors screw engagement, printed fit and temperatures under load need a bench check. |
| [#41](https://github.com/tscircuit/tscircuit-desktop/pull/41) | 🐌 Tiny | Updates the native KiCad worker to kicad-to-circuit-json 0.0.155 with circuit-json 0.0.564 and circuit-json-util 0.0.137, ensuring proper rendering of global-label font size and do-not-populate flags in standalone schematics. |

</details>

### [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5897](https://github.com/tscircuit/core/pull/5897) | 🐳 Major | ⭐⭐⭐ | Fixes routing failures by ensuring bus length references are honored and timing references are kept separate from bus membership in the H616 TSX circuit. |
| [#5844](https://github.com/tscircuit/core/pull/5844) | 🐳 Major | ⭐⭐⭐ | Fixes autorouting failure by ensuring that source-owned connectivity is preserved during routing, preventing accidental copper contact with the TVS ground pad. |
| [#73](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/73) | 🐳 Major | ⭐⭐⭐ | Attaches copper to declared internal connections for jumpers and vias, ensuring proper ownership and compatibility without altering the Circuit JSON specification. |
| [#4177](https://github.com/tscircuit/tscircuit-autorouter/pull/4177) | 🐳 Major | ⭐⭐⭐ | Fixes autorouting failure for i.MX6 DDR signals by adjusting high-density routing iterations and improving connection success rates. |
| [#4171](https://github.com/tscircuit/tscircuit-autorouter/pull/4171) | 🐳 Major | ⭐⭐⭐ | Selects the prepared BGA routing at the start of the existing high-density solver to improve routing efficiency and connection rates for BGA packages. |
| [#18](https://github.com/tscircuit/EEcircuit-engine/pull/18) | 🐳 Major | ⭐⭐⭐ | Preserves product rounding residuals in the TPS54320 switching model by replacing software FMA with Dekkers TwoProduct transform for normal range operands, improving performance without altering tolerances or public APIs. |
| [#14](https://github.com/tscircuit/EEcircuit-engine/pull/14) | 🐳 Major | ⭐⭐⭐ | Reduces asynchronous overhead in SPICE simulations by modifying input handling to improve performance without changing the public Simulation API or numerical solver. |
| [#52](https://github.com/tscircuit/ngspice-spice-engine/pull/52) | 🐳 Major | ⭐⭐⭐ | Fixes the resampling cost in dense transient interpolation by implementing a binary search for timestamp interpolation, reducing the number of source timestamp reads significantly. |
| [#252](https://github.com/tscircuit/bus-lanes-solver/pull/252) | 🐳 Major | ⭐⭐⭐ | Routes local terminations before the main package links, joins their escapes into the exported paths, and recovers ordinary range matching with bends that fit the available clearance. |
| [#35](https://github.com/tscircuit/tscircuit-desktop/pull/35) | 🐳 Major | ⭐⭐⭐ | Fixes the issue where saved Circuit JSON files opened as text instead of displaying the schematic and simulation view in the circuit viewer. |
| [#5757](https://github.com/tscircuit/core/pull/5757) | 🐙 Minor | ⭐⭐ | Reproduces a bug where a saved VM route incorrectly connects to the TVS ground pad instead of the intended VM net, leading to missed short diagnostics. |
| [#5867](https://github.com/tscircuit/core/pull/5867) | 🐙 Minor | ⭐⭐ | Emit a warning when both voltage and peakToPeakVoltage are set, indicating that voltage takes precedence and peakToPeakVoltage is ignored. |
| [#987](https://github.com/tscircuit/circuit-to-svg/pull/987) | 🐙 Minor | ⭐⭐ | Fixes argument overflow when rendering large simulation graphs by calculating min and max values in a loop instead of using spread syntax with Math.min and Math.max. |
| [#74](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/74) | 🐙 Minor | ⭐⭐ | Fixes the issue where a closed jumpers copper bridge is left unassigned, causing false short reports in the connectivity map. |
| [#70](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/70) | 🐙 Minor | ⭐⭐ | Fixes the issue where VM and GND nets were incorrectly merged through PCB endpoints, ensuring they remain separate for accurate physical copper checks. |
| [#107](https://github.com/tscircuit/circuit-json-to-spice/pull/107) | 🐙 Minor | ⭐⭐ | Fixes the omission of current sources with a DC bias when wave shape is unset, ensuring they are exported correctly in SPICE format. |
| [#106](https://github.com/tscircuit/circuit-json-to-spice/pull/106) | 🐙 Minor | ⭐⭐ | Fixes the omission of current sources without a wave shape in the simulation output, ensuring correct DC current retention in SPICE exports. |
| [#19](https://github.com/tscircuit/EEcircuit-engine/pull/19) | 🐙 Minor | ⭐⭐ | Fixes a failure in the cascaded TI startup simulation by recovering comparator branches after a minimum-timestep Newton iteration failure, allowing for successful completion of simulations that previously aborted. |
| [#54](https://github.com/tscircuit/ngspice-spice-engine/pull/54) | 🐙 Minor | ⭐⭐ | Fixes incorrect output behavior in ngspice for boolean expressions using VALUE syntax, aligning with TIs XOR rule for the TPS8208485 models. |
| [#53](https://github.com/tscircuit/ngspice-spice-engine/pull/53) | 🐙 Minor | ⭐⭐ | Fixes incorrect handling of XOR logic in PSpice VALUE expressions by reproducing the issue with a comprehensive test and providing a truth table simulation. |
| [#297](https://github.com/tscircuit/bus-lanes-solver/pull/297) | 🐙 Minor | ⭐⭐ | Fixes the issue where length-only differential pairs were blocking the existing clearance-bend tuning retry by checking their coupling constraints before disabling that retry. |
| [#249](https://github.com/tscircuit/bus-lanes-solver/pull/249) | 🐙 Minor | ⭐⭐ | The router could connect H616 but could not satisfy its length-matching rules. This fix uses the lengths of clocks routed earlier when tuning the other signals, and handles rules that compare signals with their groups average length. If the tuning cannot fit on one crowded trace, it tries another route or spreads the added length across traces. Clock termination branches stay connected, and the original board constraints and routing budget are preserved. |

<details>
<summary>🐌 Tiny Contributions (31)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#328](https://github.com/tscircuit/schematic-viewer/pull/328) | 🐌 Tiny | Update schematic-viewers exact circuit-to-svg dependency from 0.0.445 to the published 0.0.469 release containing the large-waveform fix. Also align circuit-json to 0.0.562 and tscircuitcircuit-json-util to 0.0.135. |
| [#6637](https://github.com/tscircuit/tscircuit/pull/6637) | 🐌 Tiny | Updates core and eval dependencies to newer versions and excludes a specific helper from synchronization to resolve dependency issues. |
| [#5896](https://github.com/tscircuit/core/pull/5896) | 🐌 Tiny | Add the complete H616 DDR circuit as ordinary TSX using the existing bus and trace APIs. The repro preserves all 53 native nets and 384 pads, starts with no saved copper and uses one built-in bus-lanes phase.  Check on Core main  Result   ---  ---   Full H616 routing  Fails before routing   Focused clockdata matching  5.059 mm spread; declared limit 0.5 mm   Custom callbacks or solver-input edits  None  The tests use test.failing to record the current behavior. The stacked fix 5897(https:github.comtscircuitcorepull5897) enables the same tests and replaces these generated Core snapshots. Validation: both repros fail for the expected routingmatching errors on Core main with its pinned solver. No dependency, API or schema changes. |
| [#5921](https://github.com/tscircuit/core/pull/5921) | 🐌 Tiny | Bump tscircuitngspice-spice-engine to 0.0.30 (engine runtime 1.7.13) and circuit-json-to-spice to 0.0.52, including merged engine residualcomparator recovery fixes and preserving current sources without a wave shape. |
| [#5911](https://github.com/tscircuit/core/pull/5911) | 🐌 Tiny | Reproduces the issue of ignored DC offset in a square current source simulation by adding a comprehensive test case without changing production code. |
| [#5904](https://github.com/tscircuit/core/pull/5904) | 🐌 Tiny | Updates the development dependency of the ngspice engine to version 0.0.29, ensuring compatibility with the selected EEcircuit version 1.7.9 and its performance fix. |
| [#5912](https://github.com/tscircuit/core/pull/5912) | 🐌 Tiny | Fixes the DC offset issue in square current sources by updating the dependency to circuit-json-to-spice version 0.0.51, ensuring correct voltage levels in simulations. |
| [#5891](https://github.com/tscircuit/core/pull/5891) | 🐌 Tiny | Update tscircuitngspice-spice-engine from 0.0.26 to published 0.0.28, which includes the fixes for transient resampling and TI VALUE XOR handling. This keeps cores simulation tests and the shared dependency pin on the corrected adapter. |
| [#986](https://github.com/tscircuit/circuit-to-svg/pull/986) | 🐌 Tiny | Reproduces the NodeV8 failure when rendering a saved waveform with 200,001 samples, asserting the current failure without changing production code. |
| [#69](https://github.com/tscircuit/circuit-json-to-connectivity-map/pull/69) | 🐌 Tiny | Reproduces a bug where VM and GND nets are incorrectly merged in the connectivity map, using a simplified two-component circuit sample to demonstrate the issue. |
| [#6150](https://github.com/tscircuit/eval/pull/6150) | 🐌 Tiny | Bump tscircuitngspice-spice-engine to 0.0.30 and circuit-json-to-spice to 0.0.52, including engine residualcomparator recovery fixes and preserving current sources without a wave shape. |
| [#6133](https://github.com/tscircuit/eval/pull/6133) | 🐌 Tiny | Pins the ngspice adapter used by eval to version 0.0.29, ensuring compatibility with EEcircuit 1.7.9 and its performance fix. |
| [#6121](https://github.com/tscircuit/eval/pull/6121) | 🐌 Tiny | Pins the tscircuitngspice-spice-engine dependency to version 0.0.28 for local simulation imports and integration tests, ensuring compatibility with recent fixes for transient resampling and TI VALUE XOR handling. |
| [#6542](https://github.com/tscircuit/runframe/pull/6542) | 🐌 Tiny | Updates the SPICE netlist exporter to circuit-json-to-spice 0.0.52, retaining current sources without a wave shape. |
| [#6538](https://github.com/tscircuit/runframe/pull/6538) | 🐌 Tiny | Updates the schematic viewer from version 2.0.111 to 2.0.112 and circuit-json from version 0.0.556 to 0.0.562 to ensure compatibility with the viewers dependencies. |
| [#5924](https://github.com/tscircuit/cli/pull/5924) | 🐌 Tiny | Updates the engine module URL and versioned temporary-cache filename to tscircuiteecircuit-engine 1.7.13, including merged WASM product residual and comparator recovery fixes. |
| [#3022](https://github.com/tscircuit/svg.tscircuit.com/pull/3022) | 🐌 Tiny | Pins the SPICE runtime dependencies to specific versions for improved stability and performance. |
| [#3031](https://github.com/tscircuit/svg.tscircuit.com/pull/3031) | 🐌 Tiny | Updates the SPICE simulation dependencies to their latest versions for improved functionality and compatibility. |
| [#16](https://github.com/tscircuit/EEcircuit-engine/pull/16) | 🐌 Tiny | The Desktop power-tree startup aborts near 100 ns. A three-stage reduction still reproduces it: 24 V  LMZM33602  TPS82130  TPS82084, with an explicit 44.2 k timing resistor and no external load. The requested window is 100 s; ngspice stops at 0.100264 s with Timestep too small. The snapshot shows the input circuit and the actual completed portion of the requested window. The voltage labels are design targets, not measured outputs. This isolates early convergence; it does not validate final regulation. The regression passes by snapshotting current behavior, without asserting that simulation must fail. Stacked fix 19 updates the same snapshot naturally. The standalone fixture retains the compatibility-normalized TI model definitions; those account for most added lines. No solver or API changes are proposed here. Validation: snapshot generation and repeat comparison passed; existing transient numerical regressions passed; the complete behavioral regression helper passed against published 1.7.9 and the baseline build; TypeScript, focused ESLint, and Vite build passed. A 30-second test guard prevents an unresolved promise from exiting successfully without assertions. The validated fix is stacked in 19. It preserves successful trapGear buck traces bit-for-bit and also completes the three- and four-stage chains through 1 ms. Beforeafter images and verification details are in the fix PR. The repository does not currently trigger build workflows on pull requests. |
| [#23](https://github.com/tscircuit/EEcircuit-engine/pull/23) | 🐌 Tiny | Updates the GitHub Packages release workflow to ensure the main version is correctly updated after a successful publish, preventing versioning issues with pver. |
| [#22](https://github.com/tscircuit/EEcircuit-engine/pull/22) | 🐌 Tiny | Sets the manifest and root package-lock version to 1.7.11 to allow for fresh version selection during publication, without changing dependencies or runtime code. |
| [#17](https://github.com/tscircuit/EEcircuit-engine/pull/17) | 🐌 Tiny | Adds a test to snapshot the TPS54320 startup waveform using both trapezoidal and Gear integration methods, ensuring accurate waveform representation and validation of simulation results. |
| [#13](https://github.com/tscircuit/EEcircuit-engine/pull/13) | 🐌 Tiny | Reproduces the TPS54320 buck converter startup waveform and isolates input pauses during command execution in simulation tests. |
| [#58](https://github.com/tscircuit/ngspice-spice-engine/pull/58) | 🐌 Tiny | Updates the simulation runtime URL to tscircuiteecircuit-engine 1.7.13, including merged WASM product residual and comparator recovery fixes. |
| [#57](https://github.com/tscircuit/ngspice-spice-engine/pull/57) | 🐌 Tiny | Pins the EEcircuit engine runtime URL to version 1.7.9, incorporating performance fixes from the command-loop and solver callback. |
| [#51](https://github.com/tscircuit/ngspice-spice-engine/pull/51) | 🐌 Tiny | Adds a deterministic RC-response reproduction that records roughly two million timestamp reads for 2,001 output samples and captures the waveform and read count in a visual snapshot, asserting existing inefficient behavior without changing production code. |
| [#296](https://github.com/tscircuit/bus-lanes-solver/pull/296) | 🐌 Tiny | Reproduces DDR length tuning blocked by length-only differential pairs, using the real 50-lane capture and native pads. The passing regression test records the failure on main; no solver code changes. The PCB export preserves the captured 0.28 mm via copper and 0.15 mm drill diameters. |
| [#255](https://github.com/tscircuit/bus-lanes-solver/pull/255) | 🐌 Tiny | Add the unchanged 53-net H616 input with all 384 native pads, no supplied copper and default solver options. Main exhausts routing without a completed board. |
| [#248](https://github.com/tscircuit/bus-lanes-solver/pull/248) | 🐌 Tiny | Reproduces the real H616 control phase emitted by Core, ensuring that 28 requested control signals match clock paths already routed with 22 data signals, while maintaining unchanged geometry, timing limits, and supplied copper. |
| [#36](https://github.com/tscircuit/tscircuit-desktop/pull/36) | 🐌 Tiny | Moves Desktop-owned tests into a dedicated directory, separating them from production source code, while updating imports and CI commands accordingly. |
| [#34](https://github.com/tscircuit/tscircuit-desktop/pull/34) | 🐌 Tiny | Reproduces the issue where completed simulation results cannot be opened after a report edit invalidates the source reuse. |

</details>

### [0hmX](https://github.com/0hmX)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#1051](https://github.com/tscircuit/circuit-json/pull/1051) | 🐳 Major | ⭐⭐⭐ | Adds pcb_differential_pair_phase_skew element to store phase skew along routed differential pairs for accurate rendering in KiCad. |
| [#5886](https://github.com/tscircuit/core/pull/5886) | 🐳 Major | ⭐⭐⭐ | Waits for placement checks and both footprint-loading phases before rendering teardrops, ensuring traces receive their requested teardrops after deferred routing completes. |
| [#5879](https://github.com/tscircuit/core/pull/5879) | 🐳 Major | ⭐⭐⭐ | Stores phase skew records for differential pairs after routing and trace teardrops are complete, ensuring accurate rendering of phase skew in PCB designs. |
| [#6142](https://github.com/tscircuit/tscircuit.com/pull/6142) | 🐳 Major | ⭐⭐⭐ | Adds a section to the server-rendered package page that provides usage instructions for the tscircuit CLI, including commands for cloning and adding packages. |
| [#162](https://github.com/tscircuit/signal-integrity-pipeline/pull/162) | 🐳 Major | ⭐⭐⭐ | Adds SI Workbench to Cosmos and replaces the lite Channel Inspector. The SIWorkbench group opens on Home, where you can open Circuit JSON, reopen recent files, or choose a sample. Default loads the built-in parallel bus. DDR loads the included AM3352 DDR3 sample board and shows download progress. Run bun install --frozen-lockfile and bun run dev. With ngspice on PATH, press F5 to run the selected channel simulation. Built on 154 (splitall16-topology-snapshots).  New concepts The Board Viewer and Project Explorer share copper selection and simulation roles. The stackup, IBIS and stimulus editors update the loaded design in memory. The 2D Board Viewer uses tscircuits retained WebGPU renderer for pads, vias, pours, and silkscreen. A light copper overlay shows scope roles without changing layer colors. The layer selector controls which enabled layer is on top. Workbench reports why it switches to pcb-viewers Canvas engine if WebGPU encounters a problem. The Workbench runs the six routed stages with the Cosmos renderers loopback solver API. Completed captures supply driver and receiver probes to the Oscilloscope. The Vite dev server streams the sample board or the SI_DDR3_BOARD override through a fixed loopback route. Vendor IBIS files are loaded from the local model directory.  Verification Typecheck, formatting, changed-file lint, module and vocabulary checks, and 22 focused tests passed. Headless Chrome verified the Cosmos page order, both Home sample cards, automatic loading on Default and DDR, download progress for the 83 MB local board, and the setup dialog for a missing board. The synthetic sample was also verified through a completed ngspice run earlier in the PR. For the 2D change, typecheck, formatting, changed-file lint, module and vocabulary checks, 13 focused tests, the Vite build, and the Node and Bun package smoke tests passed. Headless Chrome verified WebGPU on Classic, Luna, Dark, and the local DDR sample. It also verified Canvas rendering with WebGPU disabled, layer visibility, linked copper picking, pan, zoom, Fit, Hide far, and PNG export.  Known gaps External IBIS loading and board-wide design rule checks are future work. The receiver-as-aggressor pipeline rule is pending. Both copper-scope editors accept any finite positive radius supported by the routed pipeline. |
| [#100](https://github.com/tscircuit/signal-integrity-pipeline/pull/100) | 🐳 Major | ⭐⭐⭐ | Add TransientChannelSimulationPlanSolver to prepare frozen inputs for route sectioning and IBIS binding, along with the transient-channel-simulation-plan.json manifest. Pins tscircuitsolver-utils and its graphics-debug peer. Follows the merged 99 and includes the lower-layer commits from 163.  New concepts Ideal source groups. Unrouted traces, named nets, and internal pin ties connect source contacts. Each group gets one SPICE node. The reference group gets node 0. A named net can span several physical traces and ideal junctions. Trace contacts. Each extracted trace keeps both physical source port IDs for sectioning and binding. Binding checks for an alternate path around each trace and series passive, reports the ports and traces involved, and distinguishes physical loops from ideal bypasses. It also validates contacts inferred from receiver paths. Receiver paths. Channel planning and binding share a graph of traces, ideal connections, and series passives. Rail shunts and differential terminations stay outside receiver paths. Stage snapshots. Sectioning and binding share a frozen board. The manifest records simulation IDs and hashes of captured IBIS assets. The plan drawing shows scoped copper, numbered traces, receiver paths and topology diagnostics. It preserves pour clearances and displays incomplete and branched paths. Core-rendered TSX regressions cover these cases and separate channels whose display labels coincide. Planning rejects a PRBS capture when its literal bit string exceeds the supported string size. |
| [#104](https://github.com/tscircuit/signal-integrity-pipeline/pull/104) | 🐳 Major | ⭐⭐⭐ | compileBuffers passes validated IBIS bytes, board pin bindings, and the run definition directly to convertIbisModelToSpice. The pipeline records source hashes, publishes assembly evidence, and checks that merged package rail pins share a board net during planning. Stacked on 103. The dependency is pinned to ibis-to-spice 10. This PR waits for that draft to merge and release so the commit pin can be replaced with the release.  New concepts Coupled package model. The converter stamps local lumped RLC matrices in the vendor package. Merged rail pins share a package branch. Planning checks their board net and records capacitance sign conversion with the source hash. Switching schedule. The converter schedules measured coefficients at each transition and records any settled waveform tails it truncates. The pipeline writes this evidence with the compiled SPICE source hash.  Test snapshots !Coupled package with mutual capacitance at the board and die ends(https:raw.githubusercontent.comtscircuitsignal-integrity-pipeline401fcf56e9f05efa73fffde72b1c360cec3d3d46testsbuffers__snapshots__coupled-package.snap.svg) !Measured waveform cutoff and scheduled pullup and pulldown coefficients(https:raw.githubusercontent.comtscircuitsignal-integrity-pipeline401fcf56e9f05efa73fffde72b1c360cec3d3d46testsbuffers__snapshots__switching-waveform.snap.svg) Pipeline tests cover source validation, vendor package assembly from TSX, and lossless merged rails in ngspice. |
| [#110](https://github.com/tscircuit/signal-integrity-pipeline/pull/110) | 🐳 Major | ⭐⭐⭐ | Add runnable TSX examples for single-ended, differential, coupled and DDR3 write simulations. The examples give reviewers progressively larger routed problems to inspect. Stacked on 109. The stage renderer can also draw the address and command channel simulation when given a local DDR3 board.  New concepts Routed examples cover one channel, physical differential termination, and traffic and crosstalk on shared copper. DDR3 declarations attach TSX channels and IBIS references to the supplied boards existing components and ports. Headless runners export numbered stage drawings and record DDR3 compilation and capture evidence or failure details. Rebased onto the Bun and Biome tooling PRs at the bottom of the stack. The headless render and DDR3 runners pass no simulation deadline. |
| [#109](https://github.com/tscircuit/signal-integrity-pipeline/pull/109) | 🐳 Major | ⭐⭐⭐ | Draw routed sections, field extraction, buffer bindings, network cells and waveforms so reviewers can inspect the board as the pipeline advances. Stacked on 108(https:github.comtscircuitsignal-integrity-pipelinepull108). The debugger can draw the initial board, preview an upcoming stage and revisit a retained stage.  New concepts Route camera and pane keep the same board region and net colors across stages. Unrolled strips show where sections, cells and coupling sit along each net. Board picture aligns the physical PCB SVG and transparent solver overlay at any output size. Field overlay pairs the selected copper cut with its impedance-colored cross-section. Waveform pane links board probes to transient curves, eye traces, threshold bands and a far-end envelope. Rebased onto the Bun and Biome tooling PRs at the bottom of the stack. The shared route camera and unrolled length pane build on 100s plan drawing. The rejected plan SVG reflects the new scope-radius diagnostic.  Generated with Claude Code(https:claude.comclaude-code) |
| [#163](https://github.com/tscircuit/signal-integrity-pipeline/pull/163) | 🐳 Major | ⭐⭐⭐ | Rejects unit strings and other schema conversions where the pipeline reads canonical Circuit JSON, while removing inherited run caps to allow native ngspice runs to finish without restrictions. |
| [#112](https://github.com/tscircuit/signal-integrity-pipeline/pull/112) | 🐳 Major | ⭐⭐⭐ | Adds a local Cosmos site for stepping through the routed pipeline on TSX fixtures and uploaded or pasted Circuit JSON. Stacked on 111. |
| [#103](https://github.com/tscircuit/signal-integrity-pipeline/pull/103) | 🐳 Major | ⭐⭐⭐ | Calculate per-unit-length resistance, inductance, conductance and capacitance (RLGC) from the sections produced by CopperGeometryExtractionSolver. The solver publishes the matrices, pair coupling decisions and material provenance. |
| [#101](https://github.com/tscircuit/signal-integrity-pipeline/pull/101) | 🐳 Major | ⭐⭐⭐ | CopperGeometryExtractionSolver reads one PCB trace per step and publishes CopperGeometry for field extraction. It models scoped traces, vias, reference pours, and pad contacts. Stacked on 100. |
| [#108](https://github.com/tscircuit/signal-integrity-pipeline/pull/108) | 🐳 Major | ⭐⭐⭐ | Connect the six routed solvers through RoutedPipelineSolver so callers can inspect each stage and collect the compiled decks, captures and artifacts. |
| [#105](https://github.com/tscircuit/signal-integrity-pipeline/pull/105) | 🐳 Major | ⭐⭐⭐ | Add ChannelNetlistSolver. It builds the SPICE netlist for one routed channel: it allocates electrical nodes for the channels ports, sources and probes, compiles one IBIS buffer per step, and binds each buffers SPICE pins to source ports. The output is a frozen ChannelNetlist plus its artifacts (native-ibis-assembly.json, electrical-node-map.json). |
| [#102](https://github.com/tscircuit/signal-integrity-pipeline/pull/102) | 🐳 Major | ⭐⭐⭐ | Adds functions that calculate per-unit-length resistance, inductance, conductance and capacitance (RLGC) matrices from a cross-section. Analytic references cover microstrip and stripline, including layered dielectrics and conductor loss. |
| [#18](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/18) | 🐳 Major | ⭐⭐⭐ | Computes running phase skew from pad to pad along each measured differential pair, allowing for interpolation of phase skew across uncoupled fanouts and enforcing bus length limits. |
| [#20](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/20) | 🐳 Major | ⭐⭐⭐ | Measures pad phase skew across the pair, allowing for accurate representation of phase differences when pads are staggered or positioned differently. |
| [#14](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/14) | 🐳 Major | ⭐⭐⭐ | Emit a pcb_differential_pair_phase_skew element for each measurable pair so viewers can draw the results directly. Stacked on 12. |
| [#1234](https://github.com/tscircuit/pcb-viewer/pull/1234) | 🐙 Minor | ⭐⭐ | Adds a toggle to enable or disable the display of differential pair phase skew in the PCBViewer, allowing users to see where a trace leads or lags its partner, along with a tooltip indicating the phase skew measurement when hovering over traces. |
| [#1272](https://github.com/tscircuit/pcb-viewer/pull/1272) | 🐙 Minor | ⭐⭐ | Keeps phase skew coloring on the hovered differential pair trace in the Canvas overlay, ensuring consistent visual representation during hover interactions. |
| [#1271](https://github.com/tscircuit/pcb-viewer/pull/1271) | 🐙 Minor | ⭐⭐ | Fixes the issue where hovering over a differential pair trace on the Canvas renderer hides the skew coloring, causing it to be drawn in plain hover copper instead. |
| [#5949](https://github.com/tscircuit/core/pull/5949) | 🐙 Minor | ⭐⭐ | Updates the phase-skew calculator to store samples at most 0.1 mm apart in the PCB differential pair phase skew calculations. |
| [#5937](https://github.com/tscircuit/core/pull/5937) | 🐙 Minor | ⭐⭐ | Pins compute-differential-pair-phase-skew to ba2c1bd, the head of library PR 20, for review and moves the pin to the library merge commit once 18, 19 and 20 land. |
| [#5906](https://github.com/tscircuit/core/pull/5906) | 🐙 Minor | ⭐⭐ | Pins the compute-differential-pair-phase-skew library to a specific commit to ensure continuity in differential pair phase skew across all joints. |
| [#1001](https://github.com/tscircuit/circuit-to-svg/pull/1001) | 🐙 Minor | ⭐⭐ | Scale phase-skew colors from white to blue or red using the pairs source_bus.max_length_skew. Use 2 mm when the bus or limit is missing. Split segments at the limit so the color stays saturated beyond it. A zero limit gives every nonzero skew full color. |
| [#984](https://github.com/tscircuit/circuit-to-svg/pull/984) | 🐙 Minor | ⭐⭐ | Fixes rendering issues with phase skew fades in SVG by adjusting stroke widths and gradient handling for differential pairs. |
| [#983](https://github.com/tscircuit/circuit-to-svg/pull/983) | 🐙 Minor | ⭐⭐ | Reproduces the phase skew fade seams in SVG rendering to match the KiCad reference, ensuring accurate visual representation of circuit elements. |
| [#364](https://github.com/tscircuit/circuit-to-canvas/pull/364) | 🐙 Minor | ⭐⭐ | Scale phase-skew intensity linearly to each pairs source_bus.max_length_skew. Use 2 mm if the bus or limit is missing. Split segments at the limit so the color stays saturated beyond it. With a zero limit, all nonzero skew is fully saturated. |
| [#353](https://github.com/tscircuit/circuit-to-canvas/pull/353) | 🐙 Minor | ⭐⭐ | Fixes rendering issues at trace joints by ensuring gradient strokes are drawn correctly over joint discs, improving visual fidelity in PCB designs. |
| [#356](https://github.com/tscircuit/circuit-to-canvas/pull/356) | 🐙 Minor | ⭐⭐ | Bumps the tscircuitcore dependency to version 0.0.2483 to address continuous phase skew at touching coupled runs and refreshes the fade and KiCad forum snapshots, eliminating endpoint jumps in the forum fixture. |
| [#347](https://github.com/tscircuit/circuit-to-canvas/pull/347) | 🐙 Minor | ⭐⭐ | Adds functionality to draw differential pair phase skew on Canvas copper, allowing users to visualize phase skew in traces with color gradients based on skew measurements. |
| [#346](https://github.com/tscircuit/circuit-to-canvas/pull/346) | 🐙 Minor | ⭐⭐ | Adds functionality to emit differential pair phase skew measurements from the core during fixture board rendering. |
| [#345](https://github.com/tscircuit/circuit-to-canvas/pull/345) | 🐙 Minor | ⭐⭐ | Adds the tscircuit package as a dependency to enable runtime modules for Canvas fixtures in the Core. |
| [#153](https://github.com/tscircuit/circuit-json-webgpu/pull/153) | 🐙 Minor | ⭐⭐ | Keeps the phase skew coloring on hovered differential pair traces, aligning the rendering behavior with the overlay and fixing a rendering inconsistency. |
| [#149](https://github.com/tscircuit/circuit-json-webgpu/pull/149) | 🐙 Minor | ⭐⭐ | Matches the circuit-to-canvas change. Both traces fade linearly from white to blue or red as absolute skew approaches their source buss max_length_skew. A missing bus or limit uses 2 mm. A zero limit gives any nonzero skew full color. Custom palettes follow the same rule. |
| [#154](https://github.com/tscircuit/circuit-json-webgpu/pull/154) | 🐙 Minor | ⭐⭐ | Fixes the rendering issue where hovering a differential pair trace incorrectly displays it in plain hover copper instead of its skew coloring. |
| [#145](https://github.com/tscircuit/circuit-json-webgpu/pull/145) | 🐙 Minor | ⭐⭐ | Bumps tscircuitcore to version 0.0.2483 and regenerates WebGPU forum snapshots to eliminate phase skew value jumps at touching runs. |
| [#142](https://github.com/tscircuit/circuit-json-webgpu/pull/142) | 🐙 Minor | ⭐⭐ | Fixes rendering issues with phase skew fades and hover highlights in WebGPU, ensuring accurate visual representation of traces and joints. |
| [#134](https://github.com/tscircuit/circuit-json-webgpu/pull/134) | 🐙 Minor | ⭐⭐ | Adds functionality to visualize differential pair phase skew in WebGPU, allowing users to see trace performance variations through color gradients. |
| [#176](https://github.com/tscircuit/signal-integrity-pipeline/pull/176) | 🐙 Minor | ⭐⭐ | Fixes the modeling of selected zero-ohm resistors to ensure they are treated as ideal connections, preventing failures in SPICE generation and maintaining proper connectivity in simulations. |
| [#171](https://github.com/tscircuit/signal-integrity-pipeline/pull/171) | 🐙 Minor | ⭐⭐ | Fixes the DDR3 support test to validate copper search gaps by ensuring they are finite and positive, removing invalid inputs from the test. |
| [#107](https://github.com/tscircuit/signal-integrity-pipeline/pull/107) | 🐙 Minor | ⭐⭐ | Add RouteTransientSolver to run the routed deck through the injected ngspice adapter, enabling the capture of raw voltage vectors after validation. |
| [#154](https://github.com/tscircuit/signal-integrity-pipeline/pull/154) | 🐙 Minor | ⭐⭐ | Adds PCB SVG snapshots for routed copper checks, displaying verdicts for various topology fixture boards. |
| [#106](https://github.com/tscircuit/signal-integrity-pipeline/pull/106) | 🐙 Minor | ⭐⭐ | Add RouteNetworkSolver to assemble routed geometry, field coefficients and electrical bindings into an ngspice deck. |
| [#22](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/22) | 🐙 Minor | ⭐⭐ | Adds optional sample_spacing_mm to getDifferentialPairPhaseSkew for consumers that want stored interpolated values along the trace, preserving original boundaries and gaps. |
| [#16](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/16) | 🐙 Minor | ⭐⭐ | Implements a continuous phase skew interpolation at the junctions of coupled runs in PCB designs, ensuring smooth transitions and accurate phase skew representation. |
| [#13](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/13) | 🐙 Minor | ⭐⭐ | Warns on added JavaScriptTypeScript division or divisor lines using zero literals, lengthssizes, common distancemagnitude calls, or same-file const aliases of those values. |
| [#12](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/12) | 🐙 Minor | ⭐⭐ | Adds a deterministic error to block pull requests that define multiple top-level functions in a single file, ensuring each function is in its own file. |
| [#9](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/9) | 🐙 Minor | ⭐⭐ | Adds an advisory warning for TypeScript function annotations that explicitly accept or return undefined, encouraging better handling of absence at the caller level. |
| [#8](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/8) | 🐙 Minor | ⭐⭐ | Adds a blocking deterministic check to prevent new PrimitiveComponent subclasses in subcircuit inflators within the tscircuitcore target, ensuring reuse or centralization of deferred restoration work. |

<details>
<summary>🐌 Tiny Contributions (48)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1263](https://github.com/tscircuit/pcb-viewer/pull/1263) | 🐌 Tiny | Recomputes the phase skew elements in the AM3352 DDR Track A fixture with compute-differential-pair-phase-skew20. Pad fanouts now ramp from the skew measured across the pair at each pad, instead of jumping to the first coupled value or showing no overlay. Traces and every other element are unchanged, and no dependencies are bumped. |
| [#1249](https://github.com/tscircuit/pcb-viewer/pull/1249) | 🐌 Tiny | Updates the project dependencies to use tscircuit0.0.3301 and tscircuitcore0.0.2491, incorporating a pad-to-pad phase skew fix and ensuring compatibility with existing locked versions. |
| [#1274](https://github.com/tscircuit/pcb-viewer/pull/1274) | 🐌 Tiny | Keeps skew coloring on the hovered differential pair trace in the WebGPU renderer, aligning it with the Canvas renderers behavior. |
| [#1248](https://github.com/tscircuit/pcb-viewer/pull/1248) | 🐌 Tiny | Bumps tscircuitcircuit-json-util from 0.0.120 to 0.0.135 to resolve export issues with convertSchematicLengthUnits in core 0.0.2483. |
| [#1239](https://github.com/tscircuit/pcb-viewer/pull/1239) | 🐌 Tiny | Stacked on 1234. Adds the tuning-bump and KiCad forum Cosmos examples with the overlay enabled, plus their TSX sources. The tuning-bump example shares the browser regressions board data from 1234. Both boards are generated with core 0.0.2483 from 1249. |
| [#1236](https://github.com/tscircuit/pcb-viewer/pull/1236) | 🐌 Tiny | Updates the circuit-to-canvas and circuit-json-webgpu dependencies to their latest versions, which include enhancements to the differential pair phase skew overlay functionality. |
| [#1233](https://github.com/tscircuit/pcb-viewer/pull/1233) | 🐌 Tiny | Updates the circuit-json dependency to version 0.0.563, which moves zod back to devDependencies without requiring code changes. |
| [#1268](https://github.com/tscircuit/pcb-viewer/pull/1268) | 🐌 Tiny | Stacked on https:github.comtscircuitpcb-viewerpull1274, so the fixture opens with the Canvas and WebGPU hover fixes. Follows 1234, which is merged into main. Uses the approved overlays original whiteredblue palette. Keep the AM3352 fixture and regeneration tooling separate from the overlay implementation that 1234 merged. Download the published AM3352 DDR Track A v0.0.17 source and assets, then render using the published Core 0.0.2491, which retains pad-to-pad fanout coverage without extra interval samples. The three DDR pair declarations live in with-ddr-phase-skew.tsx, separate from the imported board source. Check in the PCB-view Circuit JSON and a fixture that opens it with skew enabled. The file retains all PCB and source records and omits the schematic records, which the PCB Viewer does not use. The existing Cosmos entry forwards to the fixture under testsfixtures. Refresh the Canvas snapshot with the new fixture. The generator only runs when invoked explicitly. sh fixturetestsfixturesdifferential-pair-phase-skewam3352-ddr-track-a bun fixtureregenerate-board.ts fixtuream3352-ddr-track-a.circuit.json  Verified 747 routed traces and that the overlay reaches all 12 trace endpoints across CK, DQS0, and DQS1. The Canvas browser snapshot test and TypeScript passed locally. !Regenerated AM3352 DDR phase skew across all three pairs(https:raw.githubusercontent.comtscircuitpcb-viewer09a746b10f7c0625d1bc95bc7f8f93e323fb5341tests__snapshots__ddr-phase-skew.png) |
| [#6653](https://github.com/tscircuit/tscircuit/pull/6653) | 🐌 Tiny | Updates the circuit-to-svg dependency from version 0.0.463 to 0.0.472 to expose the PCB renderer that draws stored differential pair phase skew. |
| [#5971](https://github.com/tscircuit/core/pull/5971) | 🐌 Tiny | Regenerates snapshots for the pcbPack collision contrast and ngspice half-bridge tests due to layout changes, while all numeric assertions pass. |
| [#5876](https://github.com/tscircuit/core/pull/5876) | 🐌 Tiny | Adds the phase skew library as compute-differential-pair-phase-skew, the repos new name, pinned to the librarys main at 440d441, which includes the Circuit JSON output and the package rename. Add it to noExternal so published core bundles the library. |
| [#5884](https://github.com/tscircuit/core/pull/5884) | 🐌 Tiny | Adds a two-pad TSX reproduction that includes a known-failing regression test and PCB snapshot for autorouted traces with teardrops after placement checks. |
| [#5881](https://github.com/tscircuit/core/pull/5881) | 🐌 Tiny | Removes the circuit-json entry from overrides in package.json, allowing dependencies to manage their own circuit-json versions without forcing a single version across all dependencies. |
| [#5875](https://github.com/tscircuit/core/pull/5875) | 🐌 Tiny | Updates the circuit-json dependency to version 0.0.562 to enable core to write the released PCB phase skew element and bumps the dev pin. |
| [#990](https://github.com/tscircuit/circuit-to-svg/pull/990) | 🐌 Tiny | Bump tscircuit to 0.0.3295, which depends on core 0.0.2483 with the phase skew continuity fix |
| [#989](https://github.com/tscircuit/circuit-to-svg/pull/989) | 🐌 Tiny | Bumps tscircuitcore to version 0.0.2483 to fix phase skew continuity issues in circuit rendering, eliminating skew jumps at touching segments. |
| [#975](https://github.com/tscircuit/circuit-to-svg/pull/975) | 🐌 Tiny | Adds functionality to visualize differential pair phase skew in PCB SVGs by coloring skew segments based on their phase relationship, enhancing the representation of signal integrity in PCB designs. |
| [#972](https://github.com/tscircuit/circuit-to-svg/pull/972) | 🐌 Tiny | Update the development dependency to 0.0.562 so the renderer can use the published phase skew element types. |
| [#969](https://github.com/tscircuit/circuit-to-svg/pull/969) | 🐌 Tiny | Removes the differential pair phase skew overlay (showDifferentialPairPhaseSkew, phaseSkewColors) along with its dependency on circuit-json-to-differential-pair-phase-skew. |
| [#973](https://github.com/tscircuit/circuit-to-svg/pull/973) | 🐌 Tiny | Updates the fixture toolchain to tscircuit 0.0.3293, allowing for proper rendering of routed vias with specified dimensions and revised clearance messages. |
| [#970](https://github.com/tscircuit/circuit-to-svg/pull/970) | 🐌 Tiny | Removes the tscircuit-phase-skew-fixtures dev dependency, which was only used for phase skew tests that are being deleted in a separate PR. |
| [#974](https://github.com/tscircuit/circuit-to-svg/pull/974) | 🐌 Tiny | Adds core 0.0.2478 as a development dependency to enable the TSX fixtures to produce stored phase skew segments. |
| [#6144](https://github.com/tscircuit/tscircuit.com/pull/6144) | 🐌 Tiny | Bumps circuit-json to version 0.0.563 to resolve build failures in Vercel caused by an export issue with the previous version. |
| [#357](https://github.com/tscircuit/circuit-to-canvas/pull/357) | 🐌 Tiny | Bump tscircuit to 0.0.3295 to pick up the release that includes the phase skew continuity fix |
| [#352](https://github.com/tscircuit/circuit-to-canvas/pull/352) | 🐌 Tiny | Reproduces the phase skew seams on Canvas as seen in the KiCad forum, focusing on the overlay and zero crossing. |
| [#343](https://github.com/tscircuit/circuit-to-canvas/pull/343) | 🐌 Tiny | Updates the circuit-json dependency to version 0.0.562 to support PCB phase-skew elements in Canvas rendering. |
| [#344](https://github.com/tscircuit/circuit-to-canvas/pull/344) | 🐌 Tiny | Updates the dependency version of format-si-unit to 0.0.12 for the TSX fixture runtime, enabling the import of formatMm. |
| [#144](https://github.com/tscircuit/circuit-json-webgpu/pull/144) | 🐌 Tiny | Updates the tscircuitcircuit-json-util dependency to version 0.0.135 to align with core version 0.0.2483, which includes a fix for phase skew at touching coupled runs. |
| [#146](https://github.com/tscircuit/circuit-json-webgpu/pull/146) | 🐌 Tiny | Bump tscircuit to 0.0.3295, which depends on core 0.0.2483 and carries the phase skew interpolation fix. |
| [#141](https://github.com/tscircuit/circuit-json-webgpu/pull/141) | 🐌 Tiny | Reproduces rendering issues with phase skew seams and hover highlights in WebGPU, ensuring accurate visual representation during interactions. |
| [#139](https://github.com/tscircuit/circuit-json-webgpu/pull/139) | 🐌 Tiny | Updates the tscircuitcore dependency to version 0.0.2478 to enable TSX fixtures to emit phase-skew records. |
| [#133](https://github.com/tscircuit/circuit-json-webgpu/pull/133) | 🐌 Tiny | Bump the tscircuit devDependency from 0.0.3031 to 0.0.3293, addressing compatibility issues with core 0.0.2217. |
| [#132](https://github.com/tscircuit/circuit-json-webgpu/pull/132) | 🐌 Tiny | Updates the circuit-json dependency to version 0.0.562 to enable typing of phase skew records emitted by core. |
| [#172](https://github.com/tscircuit/signal-integrity-pipeline/pull/172) | 🐌 Tiny | Reproduces a failure in channel netlist generation when a zero-ohm jumper is used, ensuring that the two pads share a SPICE node while retaining separate endpoints for routed traces. |
| [#174](https://github.com/tscircuit/signal-integrity-pipeline/pull/174) | 🐌 Tiny | Updates DDR3 write declarations to use fast AM335x 9 mA strobe models that match voltage, drive strength, and termination, ensuring proper timing at 800 Mbps. |
| [#173](https://github.com/tscircuit/signal-integrity-pipeline/pull/173) | 🐌 Tiny | Reproduces a failure in the DDR3 write strobe edges test by rendering the full-board write fixtures shared TSX declarations and compiling its channel netlist with locked vendor IBIS inputs, marking the failure as expected for CI. |
| [#170](https://github.com/tscircuit/signal-integrity-pipeline/pull/170) | 🐌 Tiny | Updates the release process to set package.json version from the latest git tag and removes test gating for releases, allowing for smoother versioning and releases. |
| [#168](https://github.com/tscircuit/signal-integrity-pipeline/pull/168) | 🐌 Tiny | Renames the last two routed pipeline stages to standard circuit-simulation terms, updating all relevant files and documentation accordingly. |
| [#169](https://github.com/tscircuit/signal-integrity-pipeline/pull/169) | 🐌 Tiny | Fixes release job failures due to missing vendor IBIS models and ngspice, ensuring successful execution of tests in the CI pipeline. |
| [#111](https://github.com/tscircuit/signal-integrity-pipeline/pull/111) | 🐌 Tiny | Adds fixed-reference tests for field extraction, loss, IBIS packages and routed simulation, with the sources and tolerances recorded in the tests. Stacked on 110. |
| [#19](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/19) | 🐌 Tiny | Adds a TSX reproduction where DNs source pad sits 1 mm closer to the coupled run than DPs, like a DDR DQS fanout, and introduces a negativeSourcePadX option to stagger the source pads in the PairBoard component. |
| [#15](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/15) | 🐌 Tiny | Add the KiCad forum board as a TSX fixture rendered through core and snapshot its phase skew overlay. The continuity assertion reproduces four jumps across the two traces and is marked as an expected failure. |
| [#12](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/12) | 🐌 Tiny | Raises the peer minimum version of circuit-json to 0.0.562, which includes the PCB phase skew element. |
| [#9](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/9) | 🐌 Tiny | Renames the package to compute-differential-pair-phase-skew to match the repo, updating the package.json name, repository URL, README, and tarball name in the release workflow. |
| [#11](https://github.com/tscircuit/compute-differential-pair-phase-skew/pull/11) | 🐌 Tiny | Updates the circuit-json development dependency to version 0.0.562 to prepare for upcoming phase skew changes using the released PCB element schema. |
| [#11](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/11) | 🐌 Tiny | Adds a warning to review the wording, commands, and examples before requesting review when a README file is changed, added, deleted, or renamed. |
| [#6](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/6) | 🐌 Tiny | Adds schemaredeclared-shared-shape, a non-blocking check scoped to tscircuitcircuit-json that warns when a new or edited top-level TypeScript type or Zod object matches the shape of an unchanged export from srccommon |
| [#7](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/7) | 🐌 Tiny | Adds a warning-only schemamissing-measurement-unit rule for added TypeScript number and direct Zod number() fields in Circuit JSON, checking for numeric property names without units. |

</details>

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (207)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1278](https://github.com/tscircuit/pcb-viewer/pull/1278) | 🐌 Tiny | Automated package update |
| [#1269](https://github.com/tscircuit/pcb-viewer/pull/1269) | 🐌 Tiny | Automated package update |
| [#1258](https://github.com/tscircuit/pcb-viewer/pull/1258) | 🐌 Tiny | Automated package update |
| [#6663](https://github.com/tscircuit/tscircuit/pull/6663) | 🐌 Tiny | Automated package update |
| [#6661](https://github.com/tscircuit/tscircuit/pull/6661) | 🐌 Tiny | Automated package update |
| [#6660](https://github.com/tscircuit/tscircuit/pull/6660) | 🐌 Tiny | Updates the tscircuitcli package from version 0.1.2491 to 0.1.2492 |
| [#6659](https://github.com/tscircuit/tscircuit/pull/6659) | 🐌 Tiny | Automated package update |
| [#6658](https://github.com/tscircuit/tscircuit/pull/6658) | 🐌 Tiny | Automated package update |
| [#6656](https://github.com/tscircuit/tscircuit/pull/6656) | 🐌 Tiny | Automated package update |
| [#6649](https://github.com/tscircuit/tscircuit/pull/6649) | 🐌 Tiny | Updates the tscircuitcli package to version 0.1.2490 in package.json |
| [#6647](https://github.com/tscircuit/tscircuit/pull/6647) | 🐌 Tiny | Updates the versions of several dependencies in the package.json file. |
| [#6639](https://github.com/tscircuit/tscircuit/pull/6639) | 🐌 Tiny | Updates the versions of tscircuitcore from 0.0.2480 to 0.0.2483, tscircuitrunframe from 0.0.3338 to 0.0.3344, and circuit-json-to-spice from 0.0.50 to 0.0.51, ensuring compatibility with the schematic-viewer and other dependencies. |
| [#6654](https://github.com/tscircuit/tscircuit/pull/6654) | 🐌 Tiny | Automated package update |
| [#6652](https://github.com/tscircuit/tscircuit/pull/6652) | 🐌 Tiny | Automated package update |
| [#6651](https://github.com/tscircuit/tscircuit/pull/6651) | 🐌 Tiny | Updates various package dependencies to their latest versions in package.json |
| [#6648](https://github.com/tscircuit/tscircuit/pull/6648) | 🐌 Tiny | Automated package update |
| [#6646](https://github.com/tscircuit/tscircuit/pull/6646) | 🐌 Tiny | Automated package update |
| [#6645](https://github.com/tscircuit/tscircuit/pull/6645) | 🐌 Tiny | Automated package update |
| [#6644](https://github.com/tscircuit/tscircuit/pull/6644) | 🐌 Tiny | Automated package update |
| [#6643](https://github.com/tscircuit/tscircuit/pull/6643) | 🐌 Tiny | Updates the version of the tscircuiteval and tscircuitrunframe packages in package.json |
| [#6642](https://github.com/tscircuit/tscircuit/pull/6642) | 🐌 Tiny | Automated package update |
| [#6641](https://github.com/tscircuit/tscircuit/pull/6641) | 🐌 Tiny | Automated package update |
| [#6640](https://github.com/tscircuit/tscircuit/pull/6640) | 🐌 Tiny | Updates the package version from 0.0.3294 to 0.0.3295 in package.json |
| [#6638](https://github.com/tscircuit/tscircuit/pull/6638) | 🐌 Tiny | Automated package update |
| [#6631](https://github.com/tscircuit/tscircuit/pull/6631) | 🐌 Tiny | Bumps tscircuitcore from 0.0.2473 to 0.0.2475 and updates tscircuitrunframe from 0.0.3333 to 0.0.3334, ensuring all package versions are verified and CI gates are met. |
| [#6636](https://github.com/tscircuit/tscircuit/pull/6636) | 🐌 Tiny | Automated package update |
| [#6635](https://github.com/tscircuit/tscircuit/pull/6635) | 🐌 Tiny | Updates the versions of tscircuitcore and tscircuiteval packages, and synchronizes the ngspice-spice-engine version. |
| [#6632](https://github.com/tscircuit/tscircuit/pull/6632) | 🐌 Tiny | Automated package update |
| [#1069](https://github.com/tscircuit/circuit-json/pull/1069) | 🐌 Tiny | Automated package update |
| [#1066](https://github.com/tscircuit/circuit-json/pull/1066) | 🐌 Tiny | Automated package update |
| [#1053](https://github.com/tscircuit/circuit-json/pull/1053) | 🐌 Tiny | Automated package update |
| [#6164](https://github.com/tscircuit/tscircuit.com/pull/6164) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3361 to 0.0.3362 |
| [#6162](https://github.com/tscircuit/tscircuit.com/pull/6162) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3359 to 0.0.3360 in package.json |
| [#6161](https://github.com/tscircuit/tscircuit.com/pull/6161) | 🐌 Tiny | Updates the tscircuiteval package version from 0.0.1870 to 0.0.1871 in package.json |
| [#6159](https://github.com/tscircuit/tscircuit.com/pull/6159) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1869 to 0.0.1870 |
| [#6163](https://github.com/tscircuit/tscircuit.com/pull/6163) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3360 to 0.0.3361 |
| [#6160](https://github.com/tscircuit/tscircuit.com/pull/6160) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3358 to 0.0.3359 |
| [#6158](https://github.com/tscircuit/tscircuit.com/pull/6158) | 🐌 Tiny | Automated package update |
| [#6157](https://github.com/tscircuit/tscircuit.com/pull/6157) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1868 to 0.0.1869 |
| [#6155](https://github.com/tscircuit/tscircuit.com/pull/6155) | 🐌 Tiny | Automated package update |
| [#6147](https://github.com/tscircuit/tscircuit.com/pull/6147) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1865 to 0.0.1866 |
| [#6153](https://github.com/tscircuit/tscircuit.com/pull/6153) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1867 to 0.0.1868 |
| [#6148](https://github.com/tscircuit/tscircuit.com/pull/6148) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3352 to 0.0.3353 |
| [#6146](https://github.com/tscircuit/tscircuit.com/pull/6146) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3351 to 0.0.3352 |
| [#6145](https://github.com/tscircuit/tscircuit.com/pull/6145) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1864 to 0.0.1865 in the package.json file. |
| [#6140](https://github.com/tscircuit/tscircuit.com/pull/6140) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3350 to 0.0.3351 |
| [#6135](https://github.com/tscircuit/tscircuit.com/pull/6135) | 🐌 Tiny | Updates the tscircuitrunframe package to version 0.0.3348 in package.json |
| [#6132](https://github.com/tscircuit/tscircuit.com/pull/6132) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3345 to 0.0.3346 in package.json |
| [#6122](https://github.com/tscircuit/tscircuit.com/pull/6122) | 🐌 Tiny | Automated package update |
| [#6154](https://github.com/tscircuit/tscircuit.com/pull/6154) | 🐌 Tiny | Automated package update |
| [#6152](https://github.com/tscircuit/tscircuit.com/pull/6152) | 🐌 Tiny | Updates the tscircuitrunframe package to version 0.0.3355 |
| [#6150](https://github.com/tscircuit/tscircuit.com/pull/6150) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3353 to 0.0.3354 |
| [#6149](https://github.com/tscircuit/tscircuit.com/pull/6149) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1866 to 0.0.1867 in the package.json file. |
| [#6139](https://github.com/tscircuit/tscircuit.com/pull/6139) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3349 to 0.0.3350 in package.json |
| [#6138](https://github.com/tscircuit/tscircuit.com/pull/6138) | 🐌 Tiny | Updates the tscircuiteval package version from 0.0.1863 to 0.0.1864 in package.json |
| [#6137](https://github.com/tscircuit/tscircuit.com/pull/6137) | 🐌 Tiny | Automated package update |
| [#6136](https://github.com/tscircuit/tscircuit.com/pull/6136) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1862 to 0.0.1863 in the package.json file. |
| [#6134](https://github.com/tscircuit/tscircuit.com/pull/6134) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3346 to 0.0.3347 in package.json |
| [#6131](https://github.com/tscircuit/tscircuit.com/pull/6131) | 🐌 Tiny | Updates the tscircuiteval package version from 0.0.1860 to 0.0.1861 in package.json |
| [#6130](https://github.com/tscircuit/tscircuit.com/pull/6130) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3344 to 0.0.3345 |
| [#6128](https://github.com/tscircuit/tscircuit.com/pull/6128) | 🐌 Tiny | Updates the tscircuiteval package version from 0.0.1859 to 0.0.1860 |
| [#6127](https://github.com/tscircuit/tscircuit.com/pull/6127) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3342 to 0.0.3343 |
| [#6126](https://github.com/tscircuit/tscircuit.com/pull/6126) | 🐌 Tiny | Updates the tscircuitrunframe package to version 0.0.3342 |
| [#6125](https://github.com/tscircuit/tscircuit.com/pull/6125) | 🐌 Tiny | Automated package update |
| [#6124](https://github.com/tscircuit/tscircuit.com/pull/6124) | 🐌 Tiny | Updates the tscircuitrunframe package to version 0.0.3341 in the package.json file. |
| [#6121](https://github.com/tscircuit/tscircuit.com/pull/6121) | 🐌 Tiny | Automated package update |
| [#6120](https://github.com/tscircuit/tscircuit.com/pull/6120) | 🐌 Tiny | Automated package update |
| [#6119](https://github.com/tscircuit/tscircuit.com/pull/6119) | 🐌 Tiny | Updates the tscircuiteval package version from 0.0.1855 to 0.0.1856 in package.json |
| [#6118](https://github.com/tscircuit/tscircuit.com/pull/6118) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3337 to 0.0.3338 |
| [#6117](https://github.com/tscircuit/tscircuit.com/pull/6117) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1854 to 0.0.1855 |
| [#6133](https://github.com/tscircuit/tscircuit.com/pull/6133) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1861 to 0.0.1862 |
| [#6129](https://github.com/tscircuit/tscircuit.com/pull/6129) | 🐌 Tiny | Automated package update |
| [#6123](https://github.com/tscircuit/tscircuit.com/pull/6123) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1857 to 0.0.1858 |
| [#6110](https://github.com/tscircuit/tscircuit.com/pull/6110) | 🐌 Tiny | Automated package update |
| [#6116](https://github.com/tscircuit/tscircuit.com/pull/6116) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3336 to 0.0.3337 |
| [#6115](https://github.com/tscircuit/tscircuit.com/pull/6115) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1853 to 0.0.1854 |
| [#6114](https://github.com/tscircuit/tscircuit.com/pull/6114) | 🐌 Tiny | Updates the tscircuitrunframe package from version 0.0.3335 to 0.0.3336 |
| [#6113](https://github.com/tscircuit/tscircuit.com/pull/6113) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3334 to 0.0.3335 in package.json |
| [#6112](https://github.com/tscircuit/tscircuit.com/pull/6112) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1852 to 0.0.1853 |
| [#6111](https://github.com/tscircuit/tscircuit.com/pull/6111) | 🐌 Tiny | Updates the tscircuitrunframe package version from 0.0.3333 to 0.0.3334 in package.json |
| [#6185](https://github.com/tscircuit/eval/pull/6185) | 🐌 Tiny | Automated package update |
| [#6184](https://github.com/tscircuit/eval/pull/6184) | 🐌 Tiny | Updates the version of the tscircuitcore package from 0.0.2492 to 0.0.2493 in package.json |
| [#6181](https://github.com/tscircuit/eval/pull/6181) | 🐌 Tiny | Updates the version of tscircuitcore from 0.0.2491 to 0.0.2492 and tscircuitbus-lanes-solver from 0.0.68 to 0.0.69 in package.json |
| [#6188](https://github.com/tscircuit/eval/pull/6188) | 🐌 Tiny | Automated package update |
| [#6187](https://github.com/tscircuit/eval/pull/6187) | 🐌 Tiny | Automated package update |
| [#6182](https://github.com/tscircuit/eval/pull/6182) | 🐌 Tiny | Automated package update |
| [#6178](https://github.com/tscircuit/eval/pull/6178) | 🐌 Tiny | Automated package update |
| [#6177](https://github.com/tscircuit/eval/pull/6177) | 🐌 Tiny | Updates the version of tscircuitcore and compute-differential-pair-phase-skew in package.json |
| [#6172](https://github.com/tscircuit/eval/pull/6172) | 🐌 Tiny | Automated package update |
| [#6171](https://github.com/tscircuit/eval/pull/6171) | 🐌 Tiny | Automated package update |
| [#6169](https://github.com/tscircuit/eval/pull/6169) | 🐌 Tiny | Automated package update |
| [#6168](https://github.com/tscircuit/eval/pull/6168) | 🐌 Tiny | Automated package update |
| [#6166](https://github.com/tscircuit/eval/pull/6166) | 🐌 Tiny | Automated package update |
| [#6157](https://github.com/tscircuit/eval/pull/6157) | 🐌 Tiny | Automated package update |
| [#6156](https://github.com/tscircuit/eval/pull/6156) | 🐌 Tiny | Automated package update |
| [#6154](https://github.com/tscircuit/eval/pull/6154) | 🐌 Tiny | Automated package update |
| [#6153](https://github.com/tscircuit/eval/pull/6153) | 🐌 Tiny | Automated package update |
| [#6151](https://github.com/tscircuit/eval/pull/6151) | 🐌 Tiny | Automated package update |
| [#6149](https://github.com/tscircuit/eval/pull/6149) | 🐌 Tiny | Automated package update |
| [#6148](https://github.com/tscircuit/eval/pull/6148) | 🐌 Tiny | Automated package update |
| [#6146](https://github.com/tscircuit/eval/pull/6146) | 🐌 Tiny | Automated package update |
| [#6140](https://github.com/tscircuit/eval/pull/6140) | 🐌 Tiny | Automated package update |
| [#6139](https://github.com/tscircuit/eval/pull/6139) | 🐌 Tiny | Automated package update |
| [#6136](https://github.com/tscircuit/eval/pull/6136) | 🐌 Tiny | Updates the version of tscircuitcore to 0.0.2479 and downgrades tscircuitngspice-spice-engine to 0.0.28 in package.json |
| [#6165](https://github.com/tscircuit/eval/pull/6165) | 🐌 Tiny | Automated package update |
| [#6161](https://github.com/tscircuit/eval/pull/6161) | 🐌 Tiny | Automated package update |
| [#6143](https://github.com/tscircuit/eval/pull/6143) | 🐌 Tiny | Automated package update |
| [#6145](https://github.com/tscircuit/eval/pull/6145) | 🐌 Tiny | Automated package update |
| [#6142](https://github.com/tscircuit/eval/pull/6142) | 🐌 Tiny | Updates package dependencies to their latest versions |
| [#6134](https://github.com/tscircuit/eval/pull/6134) | 🐌 Tiny | Automated package update |
| [#6160](https://github.com/tscircuit/eval/pull/6160) | 🐌 Tiny | Automated package update |
| [#6137](https://github.com/tscircuit/eval/pull/6137) | 🐌 Tiny | Automated package update |
| [#6132](https://github.com/tscircuit/eval/pull/6132) | 🐌 Tiny | Automated package update |
| [#6131](https://github.com/tscircuit/eval/pull/6131) | 🐌 Tiny | Automated package update |
| [#6129](https://github.com/tscircuit/eval/pull/6129) | 🐌 Tiny | Automated package update |
| [#6128](https://github.com/tscircuit/eval/pull/6128) | 🐌 Tiny | Automated package update |
| [#6122](https://github.com/tscircuit/eval/pull/6122) | 🐌 Tiny | Automated package update |
| [#6582](https://github.com/tscircuit/runframe/pull/6582) | 🐌 Tiny | Automated package update |
| [#6581](https://github.com/tscircuit/runframe/pull/6581) | 🐌 Tiny | Updates the tscircuit3d-viewer package to version 0.0.654 |
| [#6580](https://github.com/tscircuit/runframe/pull/6580) | 🐌 Tiny | Automated package update |
| [#6579](https://github.com/tscircuit/runframe/pull/6579) | 🐌 Tiny | Updates the circuit-json-to-kicad package version from 0.0.281 to 0.0.282 in package.json |
| [#6577](https://github.com/tscircuit/runframe/pull/6577) | 🐌 Tiny | Automated package update |
| [#6576](https://github.com/tscircuit/runframe/pull/6576) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1870 to 0.0.1871 in the package.json file. |
| [#6574](https://github.com/tscircuit/runframe/pull/6574) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1869 to 0.0.1870 |
| [#6573](https://github.com/tscircuit/runframe/pull/6573) | 🐌 Tiny | Automated package update |
| [#6572](https://github.com/tscircuit/runframe/pull/6572) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1868 to 0.0.1869 |
| [#6575](https://github.com/tscircuit/runframe/pull/6575) | 🐌 Tiny | Automated package update |
| [#6571](https://github.com/tscircuit/runframe/pull/6571) | 🐌 Tiny | Automated package update |
| [#6561](https://github.com/tscircuit/runframe/pull/6561) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1866 to 0.0.1867 |
| [#6548](https://github.com/tscircuit/runframe/pull/6548) | 🐌 Tiny | Updates the tscircuitpcb-viewer package to version 1.11.453 in package.json |
| [#6541](https://github.com/tscircuit/runframe/pull/6541) | 🐌 Tiny | Updates the package version from v0.0.3344 to v0.0.3345 in package.json |
| [#6534](https://github.com/tscircuit/runframe/pull/6534) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1858 to 0.0.1859 in the package.json file. |
| [#6569](https://github.com/tscircuit/runframe/pull/6569) | 🐌 Tiny | Automated package update |
| [#6568](https://github.com/tscircuit/runframe/pull/6568) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1867 to 0.0.1868 |
| [#6566](https://github.com/tscircuit/runframe/pull/6566) | 🐌 Tiny | Updates the tscircuitpcb-viewer package from version 1.11.454 to 1.11.455 |
| [#6564](https://github.com/tscircuit/runframe/pull/6564) | 🐌 Tiny | Automated package update |
| [#6563](https://github.com/tscircuit/runframe/pull/6563) | 🐌 Tiny | Updates the tscircuitpcb-viewer package to version 1.11.454 in package.json |
| [#6562](https://github.com/tscircuit/runframe/pull/6562) | 🐌 Tiny | Automated package update |
| [#6560](https://github.com/tscircuit/runframe/pull/6560) | 🐌 Tiny | Automated package update |
| [#6559](https://github.com/tscircuit/runframe/pull/6559) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1865 to 0.0.1866 |
| [#6558](https://github.com/tscircuit/runframe/pull/6558) | 🐌 Tiny | Automated package update |
| [#6557](https://github.com/tscircuit/runframe/pull/6557) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1864 to 0.0.1865 in the project dependencies. |
| [#6556](https://github.com/tscircuit/runframe/pull/6556) | 🐌 Tiny | Automated package update |
| [#6555](https://github.com/tscircuit/runframe/pull/6555) | 🐌 Tiny | Updates the version of the circuit-json-to-gerber package from 0.0.124 to 0.0.125 in package.json |
| [#6554](https://github.com/tscircuit/runframe/pull/6554) | 🐌 Tiny | Automated package update |
| [#6553](https://github.com/tscircuit/runframe/pull/6553) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1863 to 0.0.1864 |
| [#6551](https://github.com/tscircuit/runframe/pull/6551) | 🐌 Tiny | Automated package update |
| [#6550](https://github.com/tscircuit/runframe/pull/6550) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1862 to 0.0.1863 |
| [#6549](https://github.com/tscircuit/runframe/pull/6549) | 🐌 Tiny | Automated package update |
| [#6547](https://github.com/tscircuit/runframe/pull/6547) | 🐌 Tiny | Automated package update |
| [#6546](https://github.com/tscircuit/runframe/pull/6546) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1861 to 0.0.1862 in the package.json file. |
| [#6544](https://github.com/tscircuit/runframe/pull/6544) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1860 to 0.0.1861 in the package.json file. |
| [#6543](https://github.com/tscircuit/runframe/pull/6543) | 🐌 Tiny | Automated package update |
| [#6540](https://github.com/tscircuit/runframe/pull/6540) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1859 to 0.0.1860 |
| [#6536](https://github.com/tscircuit/runframe/pull/6536) | 🐌 Tiny | Updates the tscircuitschematic-viewer package from version 2.0.110 to 2.0.111 |
| [#6532](https://github.com/tscircuit/runframe/pull/6532) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1857 to 0.0.1858 |
| [#6531](https://github.com/tscircuit/runframe/pull/6531) | 🐌 Tiny | Automated package update |
| [#6530](https://github.com/tscircuit/runframe/pull/6530) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1856 to 0.0.1857 |
| [#6529](https://github.com/tscircuit/runframe/pull/6529) | 🐌 Tiny | Automated package update |
| [#6528](https://github.com/tscircuit/runframe/pull/6528) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1855 to 0.0.1856 |
| [#6527](https://github.com/tscircuit/runframe/pull/6527) | 🐌 Tiny | Automated package update |
| [#6526](https://github.com/tscircuit/runframe/pull/6526) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1854 to 0.0.1855 |
| [#6533](https://github.com/tscircuit/runframe/pull/6533) | 🐌 Tiny | Automated package update |
| [#6539](https://github.com/tscircuit/runframe/pull/6539) | 🐌 Tiny | Automated package update |
| [#6522](https://github.com/tscircuit/runframe/pull/6522) | 🐌 Tiny | Automated package update |
| [#6525](https://github.com/tscircuit/runframe/pull/6525) | 🐌 Tiny | Automated package update |
| [#6524](https://github.com/tscircuit/runframe/pull/6524) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1853 to 0.0.1854 in the package.json file. |
| [#6523](https://github.com/tscircuit/runframe/pull/6523) | 🐌 Tiny | Automated package update |
| [#6521](https://github.com/tscircuit/runframe/pull/6521) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1852 to 0.0.1853 |
| [#6520](https://github.com/tscircuit/runframe/pull/6520) | 🐌 Tiny | Automated package update |
| [#6519](https://github.com/tscircuit/runframe/pull/6519) | 🐌 Tiny | Updates the tscircuiteval package from version 0.0.1851 to 0.0.1852 |
| [#5949](https://github.com/tscircuit/cli/pull/5949) | 🐌 Tiny | Automated package update |
| [#5930](https://github.com/tscircuit/cli/pull/5930) | 🐌 Tiny | Automated package update |
| [#5927](https://github.com/tscircuit/cli/pull/5927) | 🐌 Tiny | Automated package update |
| [#5926](https://github.com/tscircuit/cli/pull/5926) | 🐌 Tiny | Updates the easyeda package version from 0.0.391 to 0.0.392 in package.json |
| [#3041](https://github.com/tscircuit/svg.tscircuit.com/pull/3041) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3304 to 0.0.3305 in package.json |
| [#3040](https://github.com/tscircuit/svg.tscircuit.com/pull/3040) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3303 to 0.0.3304 in package.json |
| [#3039](https://github.com/tscircuit/svg.tscircuit.com/pull/3039) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3302 to 0.0.3303 in package.json |
| [#3038](https://github.com/tscircuit/svg.tscircuit.com/pull/3038) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3301 to 0.0.3302 in package.json |
| [#3037](https://github.com/tscircuit/svg.tscircuit.com/pull/3037) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3300 to 0.0.3301 in package.json |
| [#3035](https://github.com/tscircuit/svg.tscircuit.com/pull/3035) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3298 to 0.0.3300 in package.json |
| [#3034](https://github.com/tscircuit/svg.tscircuit.com/pull/3034) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3297 to 0.0.3298 in package.json |
| [#3033](https://github.com/tscircuit/svg.tscircuit.com/pull/3033) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3296 to 0.0.3297 in package.json |
| [#3032](https://github.com/tscircuit/svg.tscircuit.com/pull/3032) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3295 to 0.0.3296 in package.json |
| [#3030](https://github.com/tscircuit/svg.tscircuit.com/pull/3030) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3294 to 0.0.3295 in package.json |
| [#3029](https://github.com/tscircuit/svg.tscircuit.com/pull/3029) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3293 to 0.0.3294 in package.json |
| [#3028](https://github.com/tscircuit/svg.tscircuit.com/pull/3028) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3292 to 0.0.3293 in package.json |
| [#3027](https://github.com/tscircuit/svg.tscircuit.com/pull/3027) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3291 to 0.0.3292 in package.json |
| [#3025](https://github.com/tscircuit/svg.tscircuit.com/pull/3025) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3290 to 0.0.3291 in package.json |
| [#4198](https://github.com/tscircuit/tscircuit-autorouter/pull/4198) | 🐌 Tiny | Automated package update |
| [#4197](https://github.com/tscircuit/tscircuit-autorouter/pull/4197) | 🐌 Tiny | Automated package update |
| [#4190](https://github.com/tscircuit/tscircuit-autorouter/pull/4190) | 🐌 Tiny | Automated package update |
| [#4188](https://github.com/tscircuit/tscircuit-autorouter/pull/4188) | 🐌 Tiny | Automated package update |
| [#4194](https://github.com/tscircuit/tscircuit-autorouter/pull/4194) | 🐌 Tiny | Automated package update |
| [#4182](https://github.com/tscircuit/tscircuit-autorouter/pull/4182) | 🐌 Tiny | Automated package update |
| [#4181](https://github.com/tscircuit/tscircuit-autorouter/pull/4181) | 🐌 Tiny | Automated package update |
| [#1492](https://github.com/tscircuit/schematic-trace-solver/pull/1492) | 🐌 Tiny | Updates the package version from v0.0.250 to v0.0.252 in package.json for GitHub Packages. |
| [#1487](https://github.com/tscircuit/schematic-trace-solver/pull/1487) | 🐌 Tiny | Updates the package version from 0.0.249 to 0.0.250 in package.json for jscdn. |
| [#1465](https://github.com/tscircuit/schematic-trace-solver/pull/1465) | 🐌 Tiny | Updates the package version from 0.0.248 to 0.0.249 in package.json for GitHub Packages. |
| [#122](https://github.com/tscircuit/test-github-automerge/pull/122) | 🐌 Tiny | Updates the tscircuitcircuit-json-util package from version 0.0.135 to 0.0.136 in the development dependencies. |
| [#120](https://github.com/tscircuit/test-github-automerge/pull/120) | 🐌 Tiny | Updates the tscircuitcircuit-json-util package to version 0.0.135 in the development dependencies. |
| [#966](https://github.com/tscircuit/circuit-json-to-kicad/pull/966) | 🐌 Tiny | Automated package update |
| [#359](https://github.com/tscircuit/circuit-to-canvas/pull/359) | 🐌 Tiny | Automated package update |
| [#355](https://github.com/tscircuit/circuit-to-canvas/pull/355) | 🐌 Tiny | Automated package update |
| [#143](https://github.com/tscircuit/circuit-json-to-footprinter/pull/143) | 🐌 Tiny | Automated package update |
| [#288](https://github.com/tscircuit/altiumts/pull/288) | 🐌 Tiny | Automated package update |
| [#287](https://github.com/tscircuit/altiumts/pull/287) | 🐌 Tiny | Automated package update |

</details>

### [GokulPandi-M](https://github.com/GokulPandi-M)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#670](https://github.com/tscircuit/easyeda-converter/pull/670) | 🐙 Minor | ⭐⭐ | Reproduces the issue where the converter drops the paste opening for the ESP32-C3FH4X Wi-Fi chip, ensuring the correct paste opening size is maintained during import. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1257](https://github.com/tscircuit/pcb-viewer/pull/1257) | 🐌 Tiny | Fixes rendering issue in the WebGPU renderer for differential strobes pcb_differential_pair_phase_skew record, allowing proper display of DDR3L byte-lane boards. |

</details>

### [MustafaMulla29](https://github.com/MustafaMulla29)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#1489](https://github.com/tscircuit/schematic-trace-solver/pull/1489) | 🐳 Major | ⭐⭐⭐ | Fixes U_REGs ground connection on the wireless split keyboard power sheet by ensuring SW_NODE2 trace does not overlap with the GND connector, allowing for proper routing without visual confusion. |
| [#282](https://github.com/tscircuit/circuit-json-to-gerber/pull/282) | 🐙 Minor | ⭐⭐ | Fixes the handling of pill solder paste rotation by integrating it into the aperture geometry, ensuring consistent rendering without the need for load rotation commands. |
| [#1490](https://github.com/tscircuit/schematic-trace-solver/pull/1490) | 🐙 Minor | ⭐⭐ | Fixes the displayVcom label on the wireless split keyboard processor sheet by preventing its connector from passing through other pins, ensuring proper label placement and avoiding collisions with unconnected pins. |
| [#1488](https://github.com/tscircuit/schematic-trace-solver/pull/1488) | 🐙 Minor | ⭐⭐ | Fixes the bend in R_BAT_ENs ground trace on the wireless split keyboard debug sheet by restoring simplified label detours after the label is drawn inline. |

<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6662](https://github.com/tscircuit/tscircuit/pull/6662) | 🐌 Tiny | Updates KiCad symbol text placement and unit letters in tscircuit to align with KiCads rendering, specifically for multi-unit parts. |
| [#281](https://github.com/tscircuit/circuit-json-to-gerber/pull/281) | 🐌 Tiny | Reproduces the bug where rotated pill solder paste is incorrectly rendered across fine-pitch pads, providing a comprehensive test case for the issue. |
| [#1486](https://github.com/tscircuit/schematic-trace-solver/pull/1486) | 🐌 Tiny | Adds full-sheet schematic trace solver repros for three sheets of rushabhcodeswireless-split-keyboard 0.4.4 (left half, left.circuit.tsx). |
| [#358](https://github.com/tscircuit/kicad-to-circuit-json/pull/358) | 🐌 Tiny | Updates the drawing libraries used for rendering tests, ensuring that the visual output matches the current capabilities of the tscircuit library without altering the underlying Circuit JSON output. |
| [#341](https://github.com/tscircuit/kicad-to-circuit-json/pull/341) | 🐌 Tiny | Fixes the representation of multi-unit symbols in KiCad by appending the unit suffix to the Reference text, ensuring it aligns with KiCads drawing standards. |
| [#342](https://github.com/tscircuit/kicad-to-circuit-json/pull/342) | 🐌 Tiny | Fixes the placement of KiCad pin names and numbers to align with KiCads own positioning rules, ensuring accurate representation in the schematic export. |
| [#340](https://github.com/tscircuit/kicad-to-circuit-json/pull/340) | 🐌 Tiny | Fixes incorrect placement of KiCad pin names when the pin name offset is set to 0, ensuring they are rendered beside the pin as intended. |
| [#339](https://github.com/tscircuit/kicad-to-circuit-json/pull/339) | 🐌 Tiny | Fixes the issue where multi-unit symbols in KiCad are imported with the same reference label, preventing differentiation between units. |
| [#337](https://github.com/tscircuit/kicad-to-circuit-json/pull/337) | 🐌 Tiny | Fixes KiCad symbol export to correctly write field text for rotated and mirrored symbols according to KiCads specifications. |
| [#336](https://github.com/tscircuit/kicad-to-circuit-json/pull/336) | 🐌 Tiny | Fixes incorrect rendering of KiCad symbol field text for rotated and mirrored symbols, ensuring text is displayed correctly according to its justification and rotation. |

</details>

### [Abse2001](https://github.com/Abse2001)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5929](https://github.com/tscircuit/cli/pull/5929) | 🐳 Major | ⭐⭐⭐ | CircuitHub replaced the 24-hour CLI session token with OAuth 2.1 sign-in and long-lived refresh tokens (their guide(https:api.circuithub.comdocsgetting-startedyour-own-program)). This moves tsci auth add-provider circuithub and the CircuitHub quote commands over to it, so users sign in once instead of every day. |
| [#31](https://github.com/tscircuit/tscircuit-desktop/pull/31) | 🐳 Major | ⭐⭐⭐ | Add CircuitHub OAuth sign-in and manufacturing quotes for completed boards in desktop and browser previews. CircuitHub opens in its own app tab with account settings, named projects, a comparison table and project-local quote history. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1068](https://github.com/tscircuit/circuit-json/pull/1068) | 🐌 Tiny | Adds an optional corner_radius to pcb_solder_paste with shape: rect and shape: rotated_rect. |

</details>

### [imrishabh18](https://github.com/imrishabh18)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5899](https://github.com/tscircuit/core/pull/5899) | 🐳 Major | ⭐⭐⭐ | Exports permanent terminal pairs for traces with an explicit width, allowing for better autorouting behavior and trace management. |
| [#4196](https://github.com/tscircuit/tscircuit-autorouter/pull/4196) | 🐳 Major | ⭐⭐⭐ | Optimizes autorouting by reducing repeated searches and geometry calculations during trace continuity and board-edge clearance checks. |
| [#4192](https://github.com/tscircuit/tscircuit-autorouter/pull/4192) | 🐳 Major | ⭐⭐⭐ | Enforces board outline and copper-to-edge clearance during routing in Pipeline 9 B01. |
| [#4191](https://github.com/tscircuit/tscircuit-autorouter/pull/4191) | 🐳 Major | ⭐⭐⭐ | This PR implements a new repair selection process in Pipeline 9 that evaluates and selects the best routing results after regional repairs, ensuring that the final output has minimal DRC errors. |
| [#4184](https://github.com/tscircuit/tscircuit-autorouter/pull/4184) | 🐳 Major | ⭐⭐⭐ | Allows traces with explicit widths to maintain their requested widths on shared nets, ensuring proper routing behavior in complex connections. |
| [#31](https://github.com/tscircuit/high-density-b01/pull/31) | 🐳 Major | ⭐⭐⭐ | Constrain B01 routing to respect physical board geometry and edge clearance requirements during routing operations. |
| [#5](https://github.com/tscircuit/3d-viewer-placement-editor/pull/5) | 🐳 Major | ⭐⭐⭐ | Changes Replace the build-time viewer bridge with the public CadViewport API from tscircuit3d-viewer1152. Use the viewport for component transforms, board geometry, overlays, projection changes, and frame subscriptions. The placement editor owns its gestures and edit history. Keep the standalone browser bundle compatible with host apps by excluding Node-only compiler paths. React and React DOM remain the only runtime peers. Use tscircuit3d-viewer0.0.655 from npm, which ships the public CadViewport API.  Verification Passed the frozen-lockfile install, formatting, type check, six unit tests, package build, and Cosmos export. Chrome smoke-tested the exported RP2040 Shapr3D fixture, including inline history and projection changes on the same canvas. Installed the packed viewer in a standalone React 19 and Vite Plus host. The host passed type checking, production bundling, and Chrome smoke tests covering simultaneous viewers, rotation and translation, draft callbacks, composer handoff, and remounting. Verified embedded Manifold when the hosts content security policy allows it and JSCAD fallback under the stricter policy. Neither path requested a separate WASM asset. The packed archive is 13.74 MB with source maps. |
| [#4](https://github.com/tscircuit/3d-viewer-placement-editor/pull/4) | 🐳 Major | ⭐⭐⭐ | The placement viewer tints a component and its selection outline red when the entire component clears the PCB perimeter, handling various edge cases and ensuring accurate visual feedback during component movements. |
| [#3](https://github.com/tscircuit/3d-viewer-placement-editor/pull/3) | 🐳 Major | ⭐⭐⭐ | What changed 03-history  Shapr3D is the only example in the Cosmos catalog. It opens the bundled RP2040 motor controller v1.0.57 with five editable placement operations. Start fresh opens an empty history on the same board. The history sidebar supports editing parameters inside expanded History steps, reordering and grouping steps, suppression, deletion, duplication, breakpoints, and merging. Replaying a step updates the 3D placement, the draft passed to the host, and the review prompt. Undo and Redo restore the step tree and its placement together. The viewer exposes this layout through historyLayoutshapr3d. The fixture uses the optional initialHistory prop to stage its sample operations by PCB component ID. This also removes the unused Show grid toolbar button.  Try it Run bun run cosmos and open 03-history  Shapr3D. Click Move J1 or its chevron. Change X (mm) in the expanded row, click Apply, then open Review prompt to see the absolute target. Choose Delete step followed by Undo deletion to restore it. Inserting a breakpoint after Rotate BZ1 pauses the three later steps. The example follows the classic Shapr3D History cards illustrated in the manual(https:support.shapr3d.comhcen-usarticle_attachments11017077131036page80). Open the Cosmos fixture(https:circuit-json-3d-placement-viewer-git-feat-shap-f3d492-tscircuit.vercel.app?fixture7B22path223A22src2Fexamples2F03-history.fixture.tsx222C22name223A22Shapr3D227D)  Verification bun run format:check, bun run typecheck, bun test (6 tests), bun run build, and bun run cosmos-export passed locally. Verified at 640 px and 1280 px that Move J1 expands inside History. Applying X  15.9 mm updated the AI prompt, Undo restored 17.15 mm, and Escape discarded a Y edit. Also checked group and individual inputs, rotation, board side, and a board resize edited to 46 mm from its history row. Verified deletion and undo, breakpoint replay, Start fresh, and the direct link to the sole Cosmos fixture with its five sample operations. |
| [#1](https://github.com/tscircuit/3d-viewer-placement-editor/pull/1) | 🐳 Major | ⭐⭐⭐ | Changes Add a Bun, React Cosmos, and Vite project with Sensor hub and RP2040 motor controller fixtures, plus the four placement history layouts. Stage component moves, rotations, and side flips on the existing 3D scene. Include group selection, movement arrows, collision guides, and editable history. Export CircuitJson3dPlacementViewer with typed draft and prompt callbacks for a future tscircuit desktop viewer tab. Drafts preserve the original Circuit JSON. Migrate the viewer implementation to strict TypeScript. Give placement state and history explicit types, and separate viewport gestures from camera control, picking, and guide drawing.  Verification bun run format:check, bun run typecheck, bun test, bun run build, and bun run cosmos-export. Chrome smoke checks for the exported Cosmos site, including group movement, rotation, flipping, prompt copy, undo and redo, history, and the RP2040 render. Chrome smoke checks for independent React embeds, draft and prompt callbacks, and remounting with React Strict Mode. |
| [#5898](https://github.com/tscircuit/core/pull/5898) | 🐙 Minor | ⭐⭐ | Reproduces a bug where autorouting incorrectly applies the widest trace width to a shared net instead of respecting individual trace width requests. |
| [#4193](https://github.com/tscircuit/tscircuit-autorouter/pull/4193) | 🐙 Minor | ⭐⭐ | Add the standard relaxed DRC SVG snapshot to the existing SRJ33 sample 3 regression. |
| [#4189](https://github.com/tscircuit/tscircuit-autorouter/pull/4189) | 🐙 Minor | ⭐⭐ | Adds tests for DDR3 routing for Allwinner H3 and Zynq boards, including new test cases and a handoff file for routing verification. |

<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1152](https://github.com/tscircuit/3d-viewer/pull/1152) | 🐌 Tiny | Motivation The Circuit JSON placement viewer needs a supported way to preview edits in the live CAD scene. This gives it an upstream API it can adopt in place of its build-time source bridge.  Changes Expose a typed CadViewport through onViewportReady for JSCAD, Manifold, and pre-rendered GLB scenes. Pick by pcb_component_id, look up component and board geometry, and apply temporary world-space transforms. Late-loading models receive the active preview and an empty transform map restores the loaded poses. Switch camera projection in place. Let hosts attach overlays, subscribe to frames, request a redraw, and opt into demand rendering. Add opt-in external input mode so the host can own its pointer and keyboard interactions. The renderer continues to own the WebGL canvas and geometry lifetime. Use the effective field of view when fitting the camera and dragging section planes. Preserve perspective zoom and the far clipping distance in saved camera sessions. Older sessions use unit zoom and the cameras default clipping distance.  Verification bun run format:check, bunx tsc --noEmit, bun run build, and bun run test:node-bundle. bun test passed all 262 unit tests. |
| [#5924](https://github.com/tscircuit/core/pull/5924) | 🐌 Tiny | Updates the pinned tscircuitcapacity-autorouter dependency from version 0.0.1156 to 0.0.1165, which includes a fix for explicitly sized trace pairs on a shared net. |
| [#6165](https://github.com/tscircuit/tscircuit.com/pull/6165) | 🐌 Tiny | Raises the site headers stacking layer to 115 while a navigation dropdown is open to ensure the dropdown is clickable above the 3D viewer. |
| [#6109](https://github.com/tscircuit/tscircuit.com/pull/6109) | 🐌 Tiny | Applies the package tab palette to the System page picker bar, native dropdown, and surrounding viewer panel for consistent theming. |
| [#4183](https://github.com/tscircuit/tscircuit-autorouter/pull/4183) | 🐌 Tiny | Reproduces the behavior of width spreading from an ordered path to its net in the autorouting system, ensuring that multiple connections can be routed with specified trace widths. |
| [#32](https://github.com/tscircuit/high-density-b01/pull/32) | 🐌 Tiny | Captures the current route with via copper crossing the physical board edge. |
| [#2](https://github.com/tscircuit/3d-viewer-placement-editor/pull/2) | 🐌 Tiny | Moves renderer dependencies to devDependencies, bundles them in the package, and replaces tsup.config.ts with a build command in package.json. |

</details>

### [rushabhcodes](https://github.com/rushabhcodes)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5972](https://github.com/tscircuit/core/pull/5972) | 🐙 Minor | ⭐⭐ | Fixes incorrect naming of ports in error messages when a port is missing in an explicit child selector, ensuring accurate identification of components and their available ports. |
| [#5973](https://github.com/tscircuit/core/pull/5973) | 🐙 Minor | ⭐⭐ | Fixes error reporting for missing ports by accurately identifying the intended component instead of the parent selector, improving diagnostic messages for users. |
| [#124](https://github.com/tscircuit/kicadts/pull/124) | 🐙 Minor | ⭐⭐ | Fixes the issue where valid Olimex schematic bus entries were rejected as duplicated fields due to incorrect handling of singleton fields in the bus and bus entry parser. |
| [#282](https://github.com/tscircuit/altiumts/pull/282) | 🐙 Minor | ⭐⭐ | Fixes binary export rejection of solder mask fields by preserving native pad solder mask expansion settings in binary PCBs. |
| [#279](https://github.com/tscircuit/altiumts/pull/279) | 🐙 Minor | ⭐⭐ | Fixes the binary PCB writers rejection of layer hole offsets, enabling the export of off-center drills while ensuring visual reproduction accuracy. |

<details>
<summary>🐌 Tiny Contributions (25)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#123](https://github.com/tscircuit/kicadts/pull/123) | 🐌 Tiny | Olimex ESP32-PoE Rev M2 fails to parse with bus_entry does not support repeated child tokens: at, size, stroke, uuid, even though each field occurs once. Adds the unmodified Olimex schematic, its license and provenance, and two test.failing regressions. All 44 bus entries and 50 buses are extracted without changing their coordinates, stroke settings, or UUIDs. The passing controls cover the source geometry, both entry directions, genuinely duplicated singleton fields, and malformed sizes. The failing tests also cover round-trip preservation and the schematic collection API. Tracked visual snapshots: source geometry and current import failure. These are focused bus geometry views, not renders of the complete schematic. Update them with BUN_UPDATE_SNAPSHOTS1 bun test testssexprreprosKicadSchOlimexBus.test.ts. |
| [#962](https://github.com/tscircuit/circuit-json-to-kicad/pull/962) | 🐌 Tiny | Fixes unkeyed source traces by preserving KiCad ratsnest connections and allocating fallback nets for unassigned connections. |
| [#961](https://github.com/tscircuit/circuit-json-to-kicad/pull/961) | 🐌 Tiny | Reproduces 31 with three unrouted resistors and two unkeyed source traces sharing a port, verifying that their exported pads must share one nonzero net while the independent control net stays intact. |
| [#347](https://github.com/tscircuit/kicad-to-circuit-json/pull/347) | 🐌 Tiny | Preserves KiCad buses and bus entries as schematic drawing paths, ensuring accurate representation of bus segments and entries during import. |
| [#346](https://github.com/tscircuit/kicad-to-circuit-json/pull/346) | 🐌 Tiny | Reproduces the issue of lost bus segments and entries in the Olimex ESP32-PoE schematic during conversion, ensuring all 50 bus segments and 44 bus entries are retained in the output. |
| [#345](https://github.com/tscircuit/kicad-to-circuit-json/pull/345) | 🐌 Tiny | Updates kicadts from 0.0.64 to 0.0.66 to pick up the merged Olimex bus and bus-entry parser fixes. |
| [#142](https://github.com/tscircuit/circuit-json-to-footprinter/pull/142) | 🐌 Tiny | Updates the dependencies for tscircuitfootprinter and circuit-json to match the required versions for tscircuit 0.0.3300, removing the need for workaround dependency pins. |
| [#281](https://github.com/tscircuit/altiumts/pull/281) | 🐌 Tiny | Reproduces the binary writer rejecting native pad solder-mask expansion fields. |
| [#278](https://github.com/tscircuit/altiumts/pull/278) | 🐌 Tiny | Reproduces the issue of rejected PCB drill offsets in binary serialization and provides a visual snapshot of the input and rejection result. |
| [#260](https://github.com/tscircuit/altium-to-circuit-json/pull/260) | 🐌 Tiny | Fixes zero-length schematic wire segments from merging separate named nets into one imported source trace. |
| [#259](https://github.com/tscircuit/altium-to-circuit-json/pull/259) | 🐌 Tiny | Reproduces a bug where duplicate wire vertex shorts in the SimpleFOC Mini schematic cause incorrect net connections, adding tests to validate the issue. |
| [#257](https://github.com/tscircuit/altium-to-circuit-json/pull/257) | 🐌 Tiny | Fixes the issue where TI LaunchPad U102 imported its mode-0 body and six pins despite the component selecting DISPLAYMODE1, ensuring consistent selection of active parts and display modes for component pins, bodies, and inherited records. |
| [#256](https://github.com/tscircuit/altium-to-circuit-json/pull/256) | 🐌 Tiny | Reproduces a bug where TI MSP-EXP430G2ET LaunchPads U102 component incorrectly selects Altium display mode 1, leading to disconnection of all six imported pins from original wires. |
| [#200](https://github.com/tscircuit/circuit-json-to-altium/pull/200) | 🐌 Tiny | Fixes drill offset loss for TI PMP23595 terminals during Altium export by converting board-coordinate offsets to local coordinates and ensuring correct offsets are written to copper-layer entries. |
| [#233](https://github.com/tscircuit/circuit-json-to-altium/pull/233) | 🐌 Tiny | Fixes the export of NEMA17 boards USB-C polygon pads to preserve their contours and openings, ensuring accurate representation in the PCB design. |
| [#232](https://github.com/tscircuit/circuit-json-to-altium/pull/232) | 🐌 Tiny | Reproduces the issue of overlapping squares for NEMA17 USB-C polygon pads and adds tests to validate their contours and positions. |
| [#230](https://github.com/tscircuit/circuit-json-to-altium/pull/230) | 🐌 Tiny | Fixes the issue where the NEMA17 boards DATA and PWR labels lose their knockout backgrounds during export by preserving native inverted-text fields and their uniform 0.18 mm border margins. |
| [#229](https://github.com/tscircuit/circuit-json-to-altium/pull/229) | 🐌 Tiny | Reproduces the issue where NEMA17 boards DATA and PWR knockout labels export as ordinary text, losing their 0.18 mm borders, by adding comprehensive tests for the knockout text rendering. |
| [#199](https://github.com/tscircuit/circuit-json-to-altium/pull/199) | 🐌 Tiny | Reproduces lost drill offsets for the TI PMP23595 power board by replacing synthetic fixtures with the actual board and preserving drill offsets in the test import adapter. |
| [#202](https://github.com/tscircuit/circuit-json-to-altium/pull/202) | 🐌 Tiny | Preserve SMT pad solder-mask coverage and explicit margins when exporting to Altium. |
| [#201](https://github.com/tscircuit/circuit-json-to-altium/pull/201) | 🐌 Tiny | Fixes the issue where SMT solder-mask margins are lost when exporting the SimpleFOC Mini board back to Altium. |
| [#215](https://github.com/tscircuit/circuit-json-to-altium/pull/215) | 🐌 Tiny | Reserves declared and allocated PCB net names to ensure uniqueness, preventing naming collisions during net generation. |
| [#213](https://github.com/tscircuit/circuit-json-to-altium/pull/213) | 🐌 Tiny | Allocates unique filenames for schematic documents to prevent overwriting and collisions when generating files from distinct source paths. |
| [#212](https://github.com/tscircuit/circuit-json-to-altium/pull/212) | 🐌 Tiny | Fixes filename collisions that cause the NEMA17 schematic to be overwritten and ensures all schematic files are preserved during extraction. |
| [#214](https://github.com/tscircuit/circuit-json-to-altium/pull/214) | 🐌 Tiny | Fixes duplicate naming of distinct nets on the NEMA17 board during export, ensuring unique net names in the output. |

</details>

### [AnasSarkiz](https://github.com/AnasSarkiz)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5948](https://github.com/tscircuit/core/pull/5948) | 🐳 Major | ⭐⭐⭐ | Bus-lanes now matches DDR bus lengths without taking away the escape via of any pad that a later routing phase still has to reach. |
| [#4173](https://github.com/tscircuit/tscircuit-autorouter/pull/4173) | 🐳 Major | ⭐⭐⭐ | Fixes the A13 contact repair by allowing the via to move clear of both RAM pads, reducing DRC errors and improving clearance. |
| [#4172](https://github.com/tscircuit/tscircuit-autorouter/pull/4172) | 🐳 Major | ⭐⭐⭐ | Fixes via-to-pad clearance violations caused by joint repair on the A13 circuit, ensuring compliance with clearance requirements. |
| [#227](https://github.com/tscircuit/high-density-repair03/pull/227) | 🐳 Major | ⭐⭐⭐ | Modifies the via movement logic in the TraceContactRepairSolver to continue moving vias even after a same-count move, ensuring that vias can clear pads effectively during autorouting. |
| [#270](https://github.com/tscircuit/bus-lanes-solver/pull/270) | 🐳 Major | ⭐⭐⭐ | Fixes routing issue by allowing a termination branch to join a primary terminals escaped through via on the branch terminals layer, eliminating the need for an additional via. |
| [#278](https://github.com/tscircuit/bus-lanes-solver/pull/278) | 🐳 Major | ⭐⭐⭐ | Fixes autorouting failure by addressing the issue where the U11 addresscommand bus places net 26s length tuning in the empty middle band of RAM0s ball grid, causing two RAM0 pads to lose their via sites. |
| [#5868](https://github.com/tscircuit/core/pull/5868) | 🐙 Minor | ⭐⭐ | Fixes the default center of standalone boards without an explicit pcbX, pcbY, or boardAnchorPosition, correcting the emitted center and offsets for L-shaped outlines. |
| [#279](https://github.com/tscircuit/bus-lanes-solver/pull/279) | 🐙 Minor | ⭐⭐ | Fixes the issue where pending pads lose their via sites during length tuning, ensuring that at least one via site is retained for each pending pad. |

<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#5979](https://github.com/tscircuit/core/pull/5979) | 🐌 Tiny | Fixes snapshot test failures by adjusting the dependency version of flatten-jscore to ensure compatibility with regenerated snapshots. |
| [#5928](https://github.com/tscircuit/core/pull/5928) | 🐌 Tiny | Updates the dependency for tscircuitbus-lanes-solver to version 0.0.68, which modifies the behavior of multi-terminal net terminations to join an escaped through via on the branch terminals layer. |
| [#5869](https://github.com/tscircuit/core/pull/5869) | 🐌 Tiny | Reproduces a bug where the board outline emits incorrect center coordinates, asserting known-bad behavior for testing purposes. |
| [#269](https://github.com/tscircuit/bus-lanes-solver/pull/269) | 🐌 Tiny | Adds a test and fixture to reproduce the failure of the i.MX6 DRAM_DATA8 routing due to a missing via beside its escape via. |

</details>

### [mohan-bee](https://github.com/mohan-bee)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#1463](https://github.com/tscircuit/schematic-trace-solver/pull/1463) | 🐳 Major | ⭐⭐⭐ | Reduces the time taken to check for overlapping net labels by only considering labels that actually overlap, improving performance significantly. |
| [#5939](https://github.com/tscircuit/core/pull/5939) | 🐙 Minor | ⭐⭐ | Fixes incorrect via directions when reversing PCB routes, ensuring proper layer alignment for routed vias. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1462](https://github.com/tscircuit/schematic-trace-solver/pull/1462) | 🐌 Tiny | Adds a test to count the number of reads performed by the solver when checking non-overlapping net labels on traces, ensuring reproducibility in CI without relying on wall-clock time. |

</details>

### [hrithik18k](https://github.com/hrithik18k)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#430](https://github.com/tscircuit/contribution-tracker/pull/430) | 🐌 Tiny | Updates the Open Collective profile URL for the user hrithik18k in the sponsorship profiles JSON file. |

</details>

### [tranhoangtu-it](https://github.com/tranhoangtu-it)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5944](https://github.com/tscircuit/cli/pull/5944) | 🐙 Minor | ⭐⭐ | Fixes the issue where board design rules such as min_track_width and min_copper_edge_clearance were not preserved in the generated .kicad_pro file by replacing a hardcoded JSON scaffold with a converter that retains these settings. |

### [camdi2002](https://github.com/camdi2002)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#167](https://github.com/tscircuit/signal-integrity-pipeline/pull/167) | 🐙 Minor | ⭐⭐ | Fixes the calculation of transverse spacing in routeOblique cross-sections to use the closest-approach method for synthetic wire offsets. |

## Repository Owners

| Repository | Codeowners |
|------------|------------|
| [builder](https://github.com/tscircuit/builder/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar)
| [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [Abse2001](https://github.com/Abse2001)
| [footprints-old](https://github.com/tscircuit/footprints-old/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar)
| [footprinter](https://github.com/tscircuit/footprinter/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [techmannih](https://github.com/techmannih)
| [3d-viewer](https://github.com/tscircuit/3d-viewer/blob/main/.github/CODEOWNERS) | [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [Abse2001](https://github.com/Abse2001)
| [winterspec](https://github.com/tscircuit/winterspec/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [techmannih](https://github.com/techmannih), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [anas-sarkez](https://github.com/anas-sarkez)
| [circuit-to-svg](https://github.com/tscircuit/circuit-to-svg/blob/main/.github/CODEOWNERS) | [imrishabh18](https://github.com/imrishabh18)
| [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [imrishabh18](https://github.com/imrishabh18), [techmannih](https://github.com/techmannih)
| [circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [tscircuit.com](https://github.com/tscircuit/tscircuit.com/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [imrishabh18](https://github.com/imrishabh18)
| [issue-roulette](https://github.com/tscircuit/issue-roulette/blob/main/.github/CODEOWNERS) | [Anshgrover23](https://github.com/Anshgrover23)
| [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) | [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [0hmX](https://github.com/0hmX), [seveibar](https://github.com/seveibar)
| [schematic-corpus](https://github.com/tscircuit/schematic-corpus/blob/main/.github/CODEOWNERS) | [Abse2001](https://github.com/Abse2001)
| [copper-pour-solver](https://github.com/tscircuit/copper-pour-solver/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [common](https://github.com/tscircuit/common/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [Abse2001](https://github.com/Abse2001)
| [circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad/blob/main/.github/CODEOWNERS) | [mustafamulla29](https://github.com/mustafamulla29), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) | [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [Abse2001](https://github.com/Abse2001), [techmannih](https://github.com/techmannih)
| [circuit-json-to-lbrn](https://github.com/tscircuit/circuit-json-to-lbrn/blob/main/.github/CODEOWNERS) | [AnasSarkiz](https://github.com/AnasSarkiz)
| [pcbburn.com](https://github.com/tscircuit/pcbburn.com/blob/main/.github/CODEOWNERS) | [AnasSarkiz](https://github.com/AnasSarkiz)
| [high-density-repair03](https://github.com/tscircuit/high-density-repair03/blob/main/.github/CODEOWNERS) | [Abse2001](https://github.com/Abse2001)
| [fabrication-operator-ui](https://github.com/tscircuit/fabrication-operator-ui/blob/main/.github/CODEOWNERS) | [AnasSarkiz](https://github.com/AnasSarkiz)
| [layerweaver](https://github.com/tscircuit/layerweaver/blob/main/.github/CODEOWNERS) | [0hmx](https://github.com/0hmx)
| [compute-differential-pair-phase-skew](https://github.com/tscircuit/compute-differential-pair-phase-skew/blob/main/.github/CODEOWNERS) | [0hmX](https://github.com/0hmX)

## Repositories by Owner

| User | Repo |
|------|------|
| [seveibar](https://github.com/seveibar) | [builder](https://github.com/tscircuit/builder/blob/main/.github/CODEOWNERS) |
|  | [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) |
|  | [footprints-old](https://github.com/tscircuit/footprints-old/blob/main/.github/CODEOWNERS) |
|  | [footprinter](https://github.com/tscircuit/footprinter/blob/main/.github/CODEOWNERS) |
|  | [winterspec](https://github.com/tscircuit/winterspec/blob/main/.github/CODEOWNERS) |
|  | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
|  | [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) |
|  | [circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber/blob/main/.github/CODEOWNERS) |
|  | [tscircuit.com](https://github.com/tscircuit/tscircuit.com/blob/main/.github/CODEOWNERS) |
|  | [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) |
|  | [copper-pour-solver](https://github.com/tscircuit/copper-pour-solver/blob/main/.github/CODEOWNERS) |
|  | [common](https://github.com/tscircuit/common/blob/main/.github/CODEOWNERS) |
| [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev) | [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) |
|  | [3d-viewer](https://github.com/tscircuit/3d-viewer/blob/main/.github/CODEOWNERS) |
|  | [winterspec](https://github.com/tscircuit/winterspec/blob/main/.github/CODEOWNERS) |
|  | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
|  | [circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber/blob/main/.github/CODEOWNERS) |
|  | [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) |
|  | [copper-pour-solver](https://github.com/tscircuit/copper-pour-solver/blob/main/.github/CODEOWNERS) |
|  | [circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad/blob/main/.github/CODEOWNERS) |
|  | [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) |
| [Abse2001](https://github.com/Abse2001) | [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) |
|  | [3d-viewer](https://github.com/tscircuit/3d-viewer/blob/main/.github/CODEOWNERS) |
|  | [schematic-corpus](https://github.com/tscircuit/schematic-corpus/blob/main/.github/CODEOWNERS) |
|  | [common](https://github.com/tscircuit/common/blob/main/.github/CODEOWNERS) |
|  | [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) |
|  | [high-density-repair03](https://github.com/tscircuit/high-density-repair03/blob/main/.github/CODEOWNERS) |
| [techmannih](https://github.com/techmannih) | [footprinter](https://github.com/tscircuit/footprinter/blob/main/.github/CODEOWNERS) |
|  | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
|  | [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) |
|  | [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) |
| [anas-sarkez](https://github.com/anas-sarkez) | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
| [imrishabh18](https://github.com/imrishabh18) | [circuit-to-svg](https://github.com/tscircuit/circuit-to-svg/blob/main/.github/CODEOWNERS) |
|  | [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) |
|  | [tscircuit.com](https://github.com/tscircuit/tscircuit.com/blob/main/.github/CODEOWNERS) |
| [Anshgrover23](https://github.com/Anshgrover23) | [issue-roulette](https://github.com/tscircuit/issue-roulette/blob/main/.github/CODEOWNERS) |
| [0hmX](https://github.com/0hmX) | [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) |
|  | [compute-differential-pair-phase-skew](https://github.com/tscircuit/compute-differential-pair-phase-skew/blob/main/.github/CODEOWNERS) |
| [mustafamulla29](https://github.com/mustafamulla29) | [circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad/blob/main/.github/CODEOWNERS) |
| [AnasSarkiz](https://github.com/AnasSarkiz) | [circuit-json-to-lbrn](https://github.com/tscircuit/circuit-json-to-lbrn/blob/main/.github/CODEOWNERS) |
|  | [pcbburn.com](https://github.com/tscircuit/pcbburn.com/blob/main/.github/CODEOWNERS) |
|  | [fabrication-operator-ui](https://github.com/tscircuit/fabrication-operator-ui/blob/main/.github/CODEOWNERS) |
| [0hmx](https://github.com/0hmx) | [layerweaver](https://github.com/tscircuit/layerweaver/blob/main/.github/CODEOWNERS) |



<!-- END_CURRENT_WEEK -->


## Open Collective profile registration

Add your public Open Collective profile link in [sponsorship-profiles.json](./sponsorship-profiles.json).
See [how to add your profile](./docs/sponsorship-profiles.md).

## Development

### Prerequisites

- [Bun](https://bun.sh/) runtime
- `.env` file with required API keys:
  ```
  GITHUB_TOKEN=your_github_token
  OPENAI_API_KEY=your_openai_api_key
  DISCORD_TOKEN=your_discord_token (optional, for Discord integration)
  SLACK_BOT_TOKEN=your_slack_token (optional, for Slack integration)
  ```

### Available Scripts

#### Core Generation Scripts

- `bun run generate:weekly` - Generate current week's contribution overview
- `bun run generate:monthly` - Generate current month's contribution overview
- `bun run generate:changelog` - Generate monthly changelog from PRs

#### Analysis & Testing

- `bun run analyze-pr` - Analyze a single PR (interactive prompt)
- `bun run test:github` - Test GitHub API integration

#### Notifications & Sync

- `bun run notifications:issues` - Send notifications for new issues
- `bun run notifications:pr` - Send notifications for new PRs
- `bun run sync:discord` - Sync contributor roles with Discord

#### Data Export

- `bun run export:sponsorship` - Generate sponsorship data CSV

Payment CSV generation is disabled for November 2026 and all later payment
months by `DISABLE_PAYMENT_ARTIFACTS` in `lib/payment-artifacts.ts` while CSV
uploads are unavailable. Scheduled runs, manual workflows, and local exports
skip these months successfully before reading payment data or writing files.
October 2026 and earlier exports remain available. Set the flag to `false` to
resume generation. Existing payment files and contribution overviews are preserved.

#### Development

- `bun run dev` - Start development server for web UI
- `bun run build` - Build for production
- `bun run format` - Format code with Biome

### Usage Examples

```bash
# Generate this week's contribution overview
bun run generate:weekly

# Generate current month's overview
bun run generate:monthly

# Analyze a specific PR
bun run analyze-pr

# Test your GitHub token setup
bun run test:github
```
