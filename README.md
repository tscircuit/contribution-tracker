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

Contributions earn **one to three sponsorship stars per week**. The median rating across **four to five Wednesday–Tuesday reporting weeks** determines the monthly sponsorship: **one star earns $70, two stars $135, and three stars the full $200**. These rates apply from September 2026; earlier contribution months retain their previous rates.

- Credit is based on useful project impact and relevant regression evidence. Standalone bug reproductions can earn at most two stars; genuine docs/test/CI-only repairs can earn at most one.
- Dependency/version adoption, payout bookkeeping, demonstrated no-ops and trivial maintenance receive no points.
- Missing required tests or relevant automated visual snapshots reduces the PR rating by one star level. Nonvisual fixes do not require screenshots. Core changes and regression tests do not receive extra impact multipliers.

Read the [contribution scoring and sponsorship guide](./docs/sponsorship-calculation-explanation.md) for examples, the points table, evidence requirements, review credit, the monthly calculation. Individual assessments are recorded in [pr-analysis](./pr-analysis/), and weekly totals appear in [contribution-overviews](./contribution-overviews/) and on [the tracker](https://contributions.tscircuit.com).

## Run sponsorship payouts

Authorized operators can use **Actions → Sponsorship Payouts** to choose a completed month or leave `latest`, preview the current monthly CSV, and send all eligible expense invitations in one run. November 2026 is skipped; production payouts begin with December 2026.

See the [production payout guide](./docs/sponsorship-payouts.md) for protected-environment setup, access restrictions and duplicate checks. The workflow requires admin setup before it can run.

## Current Week

<!-- START_CURRENT_WEEK -->

# Contribution Overview 2026-12-22

The current week is shown below. There are 3 major sections:

- [Contributor Overview](#contributor-overview)
- [PRs by Repository](#prs-by-repository)
- [PRs by Contributor](#changes-by-contributor)
- [Scoring & Sponsorship Details](/docs/sponsorship-calculation-explanation.md)

## PRs by Repository

```mermaid
pie
    "tscircuit/tscircuit" : 18
    "tscircuit/core" : 10
    "tscircuit/tscircuit.com" : 7
    "tscircuit/eval" : 14
    "tscircuit/runframe" : 10
    "tscircuit/cli" : 2
    "tscircuit/svg.tscircuit.com" : 8
    "tscircuit/tscircuit-autorouter" : 10
    "tscircuit/copper-pour-solver" : 4
    "tscircuit/props" : 1
    "tscircuit/jlcsearch" : 4
    "tscircuit/circuit-json-to-jlcpcb-quote" : 1
    "tscircuit/tscircuit-desktop" : 1
    "tscircuit/bus-lanes-solver" : 8
    "tscircuit/docs" : 1
    "tscircuit/skill" : 2
    "tscircuit/fanout-solver" : 1
    "tscircuit/circuit-json-to-gerber" : 2
    "tscircuit/bga-escape-routing-solver" : 4
    "tscircuit/basic-usbc-devices" : 4
    "tscircuit/checks" : 1
    "tscircuit/digikeysearch.tscircuit.com" : 1
    "tscircuit/mousersearch.tscircuit.com" : 1
    "tscircuit/motorcontrol" : 8
    "tscircuit/devices.tscircuit.com" : 2
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 1 | 4 | 18 | 27 | ⭐⭐ |
| [seveibar](#seveibar) | 0 | 0 | 18 | 12.5 | ⭐⭐ |
| [AnasSarkiz](#AnasSarkiz) | 0 | 1 | 7 | 8.5 | ⭐ |
| [imrishabh18](#imrishabh18) | 0 | 0 | 4 | 5 | ⭐ |
| [rushabhcodes](#rushabhcodes) | 0 | 0 | 3 | 2.5 |  |
| [GokulPandi-M](#GokulPandi-M) | 0 | 0 | 1 | 0.5 |  |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|

> Note: AI evaluates PRs and assigns 1-3 star ratings automatically. 4 and 5 star ratings require manual staff review.

## Review Table

[reviews-received-hover]: ## "Number of reviews received for PRs for this contributor"
[approvals-received-hover]: ## "Number of approvals received for PRs this contributor authored"
[rejections-received-hover]: ## "Number of rejections received for PRs this contributor authored"
[prs-opened-hover]: ## "Number of PRs opened by this contributor"
[issues-created-hover]: ## "Number of issues created by this contributor"

| Contributor | Reviews Received | Approvals Received | Rejections Received | Approvals | Rejections Given | PRs Opened | PRs Merged | Issues Created |
|---|---|---|---|---|---|---|---|---|
| [0hmX](#0hmX) | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 |
| [abhinav7895](#abhinav7895) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [Abse2001](#Abse2001) | 0 | 0 | 0 | 27 | 0 | 2 | 0 | 0 |
| [adawatdev](#adawatdev) | 0 | 0 | 0 | 0 | 0 | 18 | 0 | 0 |
| [adawattools](#adawattools) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [akoutionHellowWorld](#akoutionHellowWorld) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Alden0x47756f](#Alden0x47756f) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Aman4563](#Aman4563) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [AnasSarkiz](#AnasSarkiz) | 12 | 12 | 0 | 0 | 1 | 20 | 11 | 0 |
| [ArneshBanerjee](#ArneshBanerjee) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [bekazuro](#bekazuro) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [bluexdev](#bluexdev) | 3 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [brainportagency040-tech](#brainportagency040-tech) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| [cengjunxin411-code](#cengjunxin411-code) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [Chetansahney](#Chetansahney) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [CraftCamp1](#CraftCamp1) | 0 | 0 | 0 | 0 | 0 | 30 | 0 | 0 |
| [DaliBerr](#DaliBerr) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [darkfulqy](#darkfulqy) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [deveshreddyp](#deveshreddyp) | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| [dhruvmakhija2006-tech](#dhruvmakhija2006-tech) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [DigitalDystopia-369](#DigitalDystopia-369) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [dmulizhihui](#dmulizhihui) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [dRock-Codez](#dRock-Codez) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [GokulPandi-M](#GokulPandi-M) | 2 | 1 | 0 | 0 | 0 | 2 | 1 | 0 |
| [gracelei1001-beep](#gracelei1001-beep) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [https-shubhamsahu](#https-shubhamsahu) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [iammisterrahul](#iammisterrahul) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 0 | 0 | 0 | 4 | 2 | 15 | 5 | 0 |
| [jkfee](#jkfee) | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [jql039103-glitch](#jql039103-glitch) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [JRaamos](#JRaamos) | 3 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [jsibitoye](#jsibitoye) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [JudyHoppX](#JudyHoppX) | 1 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [kholid749](#kholid749) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [lth092lth-web](#lth092lth-web) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [maudie0308](#maudie0308) | 7 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| [miso466](#miso466) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [mohan-bee](#mohan-bee) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [MoshiSam](#MoshiSam) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| [Nukeys](#Nukeys) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [openai-lover](#openai-lover) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [piiiico](#piiiico) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [Puppo](#Puppo) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [qiushilong](#qiushilong) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [rushabhcodes](#rushabhcodes) | 6 | 4 | 1 | 0 | 0 | 16 | 3 | 0 |
| [scbrubaker02](#scbrubaker02) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Scramers](#Scramers) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [seveibar](#seveibar) | 2 | 2 | 0 | 1 | 0 | 25 | 19 | 0 |
| [sharmao07](#sharmao07) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [shashwat282002](#shashwat282002) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [sheetwerk](#sheetwerk) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 21 | 21 | 0 | 3 | 0 | 39 | 23 | 0 |
| [siribi007-del](#siribi007-del) | 1 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [trixie010](#trixie010) | 5 | 0 | 2 | 0 | 0 | 9 | 0 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 87 | 66 | 0 |
| [tusharrr5](#tusharrr5) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [Vanshikakhasat](#Vanshikakhasat) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [wbywby11](#wbywby11) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [xieluyao60-coder](#xieluyao60-coder) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Xudafu678](#Xudafu678) | 0 | 0 | 0 | 0 | 0 | 13 | 0 | 0 |
| [Ynotfound](#Ynotfound) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [yyyyuuu-codex](#yyyyuuu-codex) | 0 | 0 | 0 | 0 | 0 | 19 | 0 | 0 |
| [zealxz](#zealxz) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [zhaorenjie77](#zhaorenjie77) | 0 | 0 | 0 | 0 | 0 | 20 | 0 | 0 |
| [zhaoziting733-bot](#zhaoziting733-bot) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [zhitongblog](#zhitongblog) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |

## Changes by Repository

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (18)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6870](https://github.com/tscircuit/tscircuit/pull/6870) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3392 to 0.0.3393; no implementation changes are shown. |
| [#6869](https://github.com/tscircuit/tscircuit/pull/6869) | 🐌 Tiny | tscircuitbot | Automated update of tscircuit dependencies; no implementation diff is available. |
| [#6863](https://github.com/tscircuit/tscircuit/pull/6863) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3391 to 0.0.3392; no implementation changes. |
| [#6862](https://github.com/tscircuit/tscircuit/pull/6862) | 🐌 Tiny | tscircuitbot | Automated updates to several tscircuit dependency versions; no implementation changes are shown. |
| [#6857](https://github.com/tscircuit/tscircuit/pull/6857) | 🐌 Tiny | tscircuitbot | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6858](https://github.com/tscircuit/tscircuit/pull/6858) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3390 to 0.0.3391; no implementation changes are included. |
| [#6850](https://github.com/tscircuit/tscircuit/pull/6850) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3389 to 0.0.3390; no implementation changes. |
| [#6849](https://github.com/tscircuit/tscircuit/pull/6849) | 🐌 Tiny | tscircuitbot | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6846](https://github.com/tscircuit/tscircuit/pull/6846) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3387 to 0.0.3388; no runtime implementation changes. |
| [#6848](https://github.com/tscircuit/tscircuit/pull/6848) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3388 to 0.0.3389; no implementation changes are included. |
| [#6847](https://github.com/tscircuit/tscircuit/pull/6847) | 🐌 Tiny | tscircuitbot | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6845](https://github.com/tscircuit/tscircuit/pull/6845) | 🐌 Tiny | tscircuitbot | Automated update of several tscircuit package versions in package.json; no implementation changes are shown. |
| [#6844](https://github.com/tscircuit/tscircuit/pull/6844) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3386 to 0.0.3387; no implementation changes are included. |
| [#6843](https://github.com/tscircuit/tscircuit/pull/6843) | 🐌 Tiny | tscircuitbot | Updates several tscircuit package versions; no implementation changes are included. |
| [#6842](https://github.com/tscircuit/tscircuit/pull/6842) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3385 to 0.0.3386; no runtime implementation changes are shown. |
| [#6841](https://github.com/tscircuit/tscircuit/pull/6841) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2515 to 0.1.2516; no implementation changes are shown. |
| [#6840](https://github.com/tscircuit/tscircuit/pull/6840) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3384 to 0.0.3385; no implementation changes. |
| [#6839](https://github.com/tscircuit/tscircuit/pull/6839) | 🐌 Tiny | tscircuitbot | Updates several tscircuit package versions in package.json; no implementation changes are included. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)


<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6405](https://github.com/tscircuit/core/pull/6405) | 🐌 Tiny | tscircuitbot | Updates the tscircuitchecks dependency from 0.0.286 to 0.0.287; no implementation changes are shown. |
| [#6360](https://github.com/tscircuit/core/pull/6360) | 🐌 Tiny | rushabhcodes | Changes Board.boardThickness so omitted flex-board thickness uses the manufacturing-specs default for the selected layer count, while explicit thickness and non-flex defaults are preserved. The test diff asserts 0.11 mm, despite the PR title and description saying 0.12 mm. |
| [#6359](https://github.com/tscircuit/core/pull/6359) | 🐌 Tiny | rushabhcodes | Adds a focused reproduction for flex boards receiving the incorrect default thickness, plus a check that explicitly specified thickness remains unchanged. It does not include an implementation fix. |
| [#6371](https://github.com/tscircuit/core/pull/6371) | 🐌 Tiny | ShiboSoftwareDev | Fixes shared-plane routing so via drops and copper use the routers exact drill coordinates rather than a nearby grid point, while preserving the lattice path up to the via. Separates trace and via clearance calculations and updates routing dependency versions. |
| [#6368](https://github.com/tscircuit/core/pull/6368) | 🐌 Tiny | ShiboSoftwareDev | Updates shared-plane autorouting to support eligible via-in-pad routing, improve pad geometry and terminal handling, and pass drill exclusions and timing constraints to the negotiated router. Adds focused routing tests and a PCB snapshot. |
| [#6364](https://github.com/tscircuit/core/pull/6364) | 🐌 Tiny | ShiboSoftwareDev | Fixes shared-plane routing so it can honor explicit copper depths, reserve pours on multiple inner layers, intersect routing-layer limits across buses, and use routed-pair length and carrier data for matching. It also updates solver dependencies and adds focused utility tests. |
| [#6363](https://github.com/tscircuit/core/pull/6363) | 🐌 Tiny | ShiboSoftwareDev | Defaults omitted plated-hole drill offsets to zero for rectangular pads, preventing undefined coordinates from disrupting copper-pour cleanup while preserving explicit offsets. |
| [#6352](https://github.com/tscircuit/core/pull/6352) | 🐌 Tiny | ShiboSoftwareDev | Adds a guarded shared-plane routing path that plans ground-plane escapes and matched bus routes together, then commits the coordinated routes across compatible local routing phases. It also checks whether inner-layer copper pours cover the board outline before enabling the path. |
| [#6366](https://github.com/tscircuit/core/pull/6366) | 🐌 Tiny | ShiboSoftwareDev | Adds guidance to the autorouting preflight error message, recommending that users route buses first with the bus_lanes autorouter and linking to the routing guide. Updates the exact-message assertion for the existing over-50-traces case. |
| [#6351](https://github.com/tscircuit/core/pull/6351) | 🐌 Tiny | AnasSarkiz | Updates the development dependency tscircuitcapacity-autorouter from 0.0.1188 to 0.0.1189; the peer dependency is unchanged. The routing changes described are in the upstream package, not implemented in this repository. |

</details>

### [tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6265](https://github.com/tscircuit/tscircuit.com/pull/6265) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1905 to 0.0.1906; no implementation changes are shown. |
| [#6264](https://github.com/tscircuit/tscircuit.com/pull/6264) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1904 to 0.0.1905; no project implementation changes are shown. |
| [#6262](https://github.com/tscircuit/tscircuit.com/pull/6262) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1903 to 0.0.1904; no other changes are shown. |
| [#6260](https://github.com/tscircuit/tscircuit.com/pull/6260) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1902 to 0.0.1903; no other changes are shown. |
| [#6258](https://github.com/tscircuit/tscircuit.com/pull/6258) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1901 to 0.0.1902; no implementation changes are shown. |
| [#6256](https://github.com/tscircuit/tscircuit.com/pull/6256) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1900 to 0.0.1901; no implementation changes are shown. |
| [#6254](https://github.com/tscircuit/tscircuit.com/pull/6254) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1899 to 0.0.1900; no implementation changes are shown. |

</details>

### [tscircuit/eval](https://github.com/tscircuit/eval)


<details>
<summary>🐌 Tiny Contributions (14)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6375](https://github.com/tscircuit/eval/pull/6375) | 🐌 Tiny | tscircuitbot | Only increments the package version from 0.0.1906 to 0.0.1907; no implementation or functional change is shown. |
| [#6374](https://github.com/tscircuit/eval/pull/6374) | 🐌 Tiny | tscircuitbot | Automated dependency update: bumps tscircuitcore from 0.0.2559 to 0.0.2560 and updates the pinned JLCPCB manufacturing-specs revision. No local implementation changes are shown. |
| [#6372](https://github.com/tscircuit/eval/pull/6372) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1905 to 0.0.1906; no implementation changes. |
| [#6371](https://github.com/tscircuit/eval/pull/6371) | 🐌 Tiny | tscircuitbot | Updates versions of capacity-autorouter, core, and bus-lanes-solver; no repository implementation changes are shown. |
| [#6368](https://github.com/tscircuit/eval/pull/6368) | 🐌 Tiny | tscircuitbot | Bumps the tscircuiteval package version from 0.0.1904 to 0.0.1905; no implementation changes are shown. |
| [#6367](https://github.com/tscircuit/eval/pull/6367) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2557 to 0.0.2558; no implementation changes are shown. |
| [#6365](https://github.com/tscircuit/eval/pull/6365) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1903 to 0.0.1904; no implementation changes are included. |
| [#6364](https://github.com/tscircuit/eval/pull/6364) | 🐌 Tiny | tscircuitbot | Updates versions of three tscircuit packages in package.json; no local implementation changes are shown. |
| [#6360](https://github.com/tscircuit/eval/pull/6360) | 🐌 Tiny | tscircuitbot | Bumps the tscircuiteval package version from 0.0.1902 to 0.0.1903; no implementation changes are included. |
| [#6359](https://github.com/tscircuit/eval/pull/6359) | 🐌 Tiny | tscircuitbot | Updates the capacity-autorouter and tscircuitcore package versions; no implementation changes are included. |
| [#6357](https://github.com/tscircuit/eval/pull/6357) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1901 to 0.0.1902; no implementation changes are included. |
| [#6356](https://github.com/tscircuit/eval/pull/6356) | 🐌 Tiny | tscircuitbot | Updates versions of several packages in package.json; no implementation or test changes are included. |
| [#6354](https://github.com/tscircuit/eval/pull/6354) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1900 to 0.0.1901; no implementation changes are included. |
| [#6353](https://github.com/tscircuit/eval/pull/6353) | 🐌 Tiny | tscircuitbot | Updates the capacity-autorouter and core package versions; no implementation changes are included in this repository. |

</details>

### [tscircuit/runframe](https://github.com/tscircuit/runframe)


<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6690](https://github.com/tscircuit/runframe/pull/6690) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3404 to 0.0.3405; no implementation changes. |
| [#6699](https://github.com/tscircuit/runframe/pull/6699) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3407 to 0.0.3408; no runtime implementation changes. |
| [#6698](https://github.com/tscircuit/runframe/pull/6698) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1903 to 0.0.1904; no implementation changes are shown. |
| [#6696](https://github.com/tscircuit/runframe/pull/6696) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3406 to 0.0.3407; no implementation changes. |
| [#6695](https://github.com/tscircuit/runframe/pull/6695) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1902 to 0.0.1903; no implementation changes are shown. |
| [#6692](https://github.com/tscircuit/runframe/pull/6692) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3405 to 0.0.3406; no runtime implementation changes are included. |
| [#6691](https://github.com/tscircuit/runframe/pull/6691) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuiteval dependency from 0.0.1901 to 0.0.1902; no implementation changes are shown. |
| [#6689](https://github.com/tscircuit/runframe/pull/6689) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1900 to 0.0.1901; no in-repository implementation changes are shown. |
| [#6688](https://github.com/tscircuit/runframe/pull/6688) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3403 to 0.0.3404; no runtime behavior changes are shown. |
| [#6687](https://github.com/tscircuit/runframe/pull/6687) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1899 to 0.0.1900; no implementation changes are shown. |

</details>

### [tscircuit/cli](https://github.com/tscircuit/cli)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6110](https://github.com/tscircuit/cli/pull/6110) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2515 to 0.1.2516. |
| [#6109](https://github.com/tscircuit/cli/pull/6109) | 🐌 Tiny | imrishabh18 | Updates the pinned JLCPCB quote estimator from 0.0.7 to 0.0.8 and adjusts the expected price-table date in the quote test. The PR contains no implementation changes in this repository. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3131](https://github.com/tscircuit/svg.tscircuit.com/pull/3131) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3391 to 0.0.3392; no implementation changes are shown. |
| [#3130](https://github.com/tscircuit/svg.tscircuit.com/pull/3130) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3390 to 0.0.3391; no implementation changes are shown. |
| [#3129](https://github.com/tscircuit/svg.tscircuit.com/pull/3129) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3389 to 0.0.3390; no implementation changes are included. |
| [#3128](https://github.com/tscircuit/svg.tscircuit.com/pull/3128) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3388 to 0.0.3389; no other changes are shown. |
| [#3126](https://github.com/tscircuit/svg.tscircuit.com/pull/3126) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3386 to 0.0.3387; no implementation changes are shown. |
| [#3127](https://github.com/tscircuit/svg.tscircuit.com/pull/3127) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3387 to 0.0.3388; no implementation changes are included. |
| [#3125](https://github.com/tscircuit/svg.tscircuit.com/pull/3125) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3384 to 0.0.3386; no implementation changes are included. |
| [#3124](https://github.com/tscircuit/svg.tscircuit.com/pull/3124) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3383 to 0.0.3384; no other changes are shown. |

</details>

### [tscircuit/tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#4331](https://github.com/tscircuit/tscircuit-autorouter/pull/4331) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Adds and exports a new negotiated-routing solver for multilayer boards. It routes nets on a shared clearance grid, supports plane drops and matched routes, and includes focused solver tests. It does not change tscircuitcore or Pipeline9. |
| [#4341](https://github.com/tscircuit/tscircuit-autorouter/pull/4341) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes negotiated autorouting for filled vias on off-grid pads by evaluating drills at pad centers, making drill-clearance masks reciprocal, and adjusting negotiation behavior for boards with extra via clearance. Adds focused regression tests. |
| [#4336](https://github.com/tscircuit/tscircuit-autorouter/pull/4336) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds legal via-in-pad launches to negotiated routing, with ownership, annulus-fit, and clearance checks; also accounts for layer-change cost and enforces absolute bus-length bounds. Focused tests cover pad escapes, blocked drills, rotated-pad clearance, keepouts, and length windows. |
| [#4330](https://github.com/tscircuit/tscircuit-autorouter/pull/4330) | 🐙 Minor | ⭐⭐ | AnasSarkiz | Pins the BGA escape solver to a revision with bounded via search and scanline traversal, and updates autorouter escape eligibility so pads on allowed signal layers can start routing without a via. The caller fix restores the H616 clock handoff to its prior routing result. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4335](https://github.com/tscircuit/tscircuit-autorouter/pull/4335) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1189 to 0.0.1190; no implementation changes are included. |
| [#4342](https://github.com/tscircuit/tscircuit-autorouter/pull/4342) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1191 to 0.0.1192. |
| [#4338](https://github.com/tscircuit/tscircuit-autorouter/pull/4338) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1190 to 0.0.1191; no runtime implementation changes are shown. |
| [#4333](https://github.com/tscircuit/tscircuit-autorouter/pull/4333) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1188 to 0.0.1189; no implementation changes. |
| [#4332](https://github.com/tscircuit/tscircuit-autorouter/pull/4332) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1187 to 0.0.1188; no runtime implementation changes are included. |
| [#4334](https://github.com/tscircuit/tscircuit-autorouter/pull/4334) | 🐌 Tiny | ShiboSoftwareDev | Adds focused negotiated-routing tests for via-depth length accounting, carrier-layer selection, overlapping skew constraints, and tuning clearance. The supplied diff does not show production implementation changes, so a runtime fix is not demonstrated. |

</details>

### [tscircuit/copper-pour-solver](https://github.com/tscircuit/copper-pour-solver)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#186](https://github.com/tscircuit/copper-pour-solver/pull/186) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.75 to 0.0.76; no implementation changes are included. |
| [#188](https://github.com/tscircuit/copper-pour-solver/pull/188) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.76 to 0.0.77; no implementation changes are included. |
| [#187](https://github.com/tscircuit/copper-pour-solver/pull/187) | 🐌 Tiny | ShiboSoftwareDev | Optimizes copper-pour clipping by skipping blockers whose bounds cannot overlap, while preserving margin-related interactions. The PR reports a 9.6 improvement for pour preparation and clipping on one routed input. |
| [#185](https://github.com/tscircuit/copper-pour-solver/pull/185) | 🐌 Tiny | ShiboSoftwareDev | Adds optional minFeatureWidth handling to solid copper pours. The solver opens narrow bridges before island detection, then clips the result to the original pour; the setting is optional and rejects negative or non-finite widths. |

</details>

### [tscircuit/props](https://github.com/tscircuit/props)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1154](https://github.com/tscircuit/props/pull/1154) | 🐌 Tiny | imrishabh18 | Adds minTraceClearance to the shared trace schema, accepting finite nonnegative millimeter values or unit strings across trace forms. This is parsing and type support only; Circuit JSON propagation and autorouter behavior are explicitly out of scope. |

</details>

### [tscircuit/jlcsearch](https://github.com/tscircuit/jlcsearch)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#699](https://github.com/tscircuit/jlcsearch/pull/699) | 🐌 Tiny | imrishabh18 | Changes live-stock crawl scheduling to prioritize observations nearing expiry, expired stock, and unverified parts; shares scans across catalog aliases and handles JLCPCBs 1,000-page limit without treating partial scans as complete. Adds focused crawl and query tests and updates the workflow and documentation. |
| [#700](https://github.com/tscircuit/jlcsearch/pull/700) | 🐌 Tiny | imrishabh18 | Changes stock synchronization so expiration marks observations stale without deleting the last verified quantity. Newer checks, including zero, take precedence; confirmed supplier absence clears stock, while failed or inconclusive lookups retain the prior count and timestamp. |
| [#698](https://github.com/tscircuit/jlcsearch/pull/698) | 🐌 Tiny | seveibar | Adds separate Cameras and Image Sensors catalog categories with classification, filtering, JSON endpoints, navigation, and refreshdatabase integration. |
| [#708](https://github.com/tscircuit/jlcsearch/pull/708) | 🐌 Tiny | seveibar | Adds client-side, case-insensitive category filtering with an empty-results message to the homepage and populated Categories page. |

</details>

### [tscircuit/circuit-json-to-jlcpcb-quote](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#27](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/27) | 🐌 Tiny | imrishabh18 | Separates PCB, installed-component, and packaging weight estimates, then applies assembly-specific DHLUPS freight models. Adds JLC part masscategory metadata and updates inner-copper-pour handling through a dependency upgrade. This is a substantial estimator feature, but not a broad or critical algorithm change. |

</details>

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#75](https://github.com/tscircuit/tscircuit-desktop/pull/75) | 🐌 Tiny | rushabhcodes | Adds a Stackup tab to the desktop circuit viewer. It is available when both a PCB board and physical stackup are present; otherwise it remains muted with guidance. The viewer iframe is retained when switching to Stackup. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#472](https://github.com/tscircuit/bus-lanes-solver/pull/472) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Corrects differential-pair tuning to include via travel in routed lengths, keeping target calculation and trimming consistent when launches include vertical copper. Adds focused tests for equal and unequal launch lengths with layer depths. |
| [#476](https://github.com/tscircuit/bus-lanes-solver/pull/476) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds a paired-elbow routing strategy for differential pairs with reversed pin order, including copper-clearance and coupling checks, with the existing corridor search retained as fallback. Also tightens via-in-pad clearance against the declared via-to-pad clearance. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#469](https://github.com/tscircuit/bus-lanes-solver/pull/469) | 🐌 Tiny | ShiboSoftwareDev | Fixes generated pad escapes so each lane uses its own requested trace width, while shared via-site searches remain sized for the widest lane. Adds a focused mixed-width routing test. |
| [#471](https://github.com/tscircuit/bus-lanes-solver/pull/471) | 🐌 Tiny | ShiboSoftwareDev | Adds exported routing and tuning APIs for reserving differential-pair corridors alongside buses, plus final carrier validation and focused tests. This is a specialized routing capability, not a broad autorouter fix. |
| [#475](https://github.com/tscircuit/bus-lanes-solver/pull/475) | 🐌 Tiny | ShiboSoftwareDev | Adds mixed-surface differential-pair pad launches: routes both legs on a common allowed layer, omits unnecessary vias for pads already on that layer, and rejects infeasible launches so the existing routing path can be used. Adds focused tests for via count, layer selection, and launch rejection. |
| [#473](https://github.com/tscircuit/bus-lanes-solver/pull/473) | 🐌 Tiny | ShiboSoftwareDev | Optimizes grid visibility checks by skipping continuous board-edge checks for convex outlines, while retaining them for concave outlines. Adds direct point-to-rectangle clearance checks for axis-aligned pads. Reported H616 solve time improves, though AM3352 timings are mixed and include a slower outer-layer solve. |
| [#468](https://github.com/tscircuit/bus-lanes-solver/pull/468) | 🐌 Tiny | ShiboSoftwareDev | Adds carrier-escape recovery at each signals actual width, protects the last available plane-drop site, and adjusts coupled-pair tuning order for recovered escapes. The changes affect routing runtime behavior; the provided benchmark reports successful DDR and AM3352 routing but also increased median runtime in the AM3352 comparison. |
| [#477](https://github.com/tscircuit/bus-lanes-solver/pull/477) | 🐌 Tiny | ShiboSoftwareDev | Adds an opt-in delay-balancing API for independent routed signal pairs. It measures endpoint-connected paths using per-layer and via delay rates, then attempts clearance-checked folds on the faster path; blocked adjustments fail without changing the callers routes. |

</details>

### [tscircuit/docs](https://github.com/tscircuit/docs)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1087](https://github.com/tscircuit/docs/pull/1087) | 🐌 Tiny | ShiboSoftwareDev | Adds a bus-lane routing guide with runnable examples and PCB previews, links it from the autorouting reference, and updates CircuitPreview to load PCB assets through a request helper that moves oversized circuit JSON into a POST body. The PR does not change tscircuitcore routing behavior. |

</details>

### [tscircuit/skill](https://github.com/tscircuit/skill)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#76](https://github.com/tscircuit/skill/pull/76) | 🐌 Tiny | ShiboSoftwareDev | Clarifies the Bus Lanes workflow in the skill documentation, including how to identify bus members, assign them to a routing phase, handle fanouts and constraints, and understand remaining-phase routing. |
| [#77](https://github.com/tscircuit/skill/pull/77) | 🐌 Tiny | seveibar | Adds a documentation recommendation to use tsci build --site for interactive browser previews. |

</details>

### [tscircuit/fanout-solver](https://github.com/tscircuit/fanout-solver)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#444](https://github.com/tscircuit/fanout-solver/pull/444) | 🐌 Tiny | ShiboSoftwareDev | Adds and exports helpers that assign scarce drill-access sites to competing terminals and identify sites lost after a proposed escape. This is a narrow routing-algorithm improvement; it does not change existing FanoutSolver calls or create copper. |

</details>

### [tscircuit/circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#352](https://github.com/tscircuit/circuit-json-to-gerber/pull/352) | 🐌 Tiny | AnasSarkiz | Adds a Gerber Job file containing board thickness when all boards have the same finite, positive value, allowing the metadata to be included in exported ZIPs. Documents the behavior and cautions that manufacturers may not apply it automatically. |
| [#351](https://github.com/tscircuit/circuit-json-to-gerber/pull/351) | 🐌 Tiny | AnasSarkiz | Adds an offline CLI reproduction showing that a four-layer Circuit JSON board with 0.8 mm thickness exports without a Gerber Job file or BoardThickness metadata. No production code changes; the PR records the existing behavior for the follow-up fix. |

</details>

### [tscircuit/bga-escape-routing-solver](https://github.com/tscircuit/bga-escape-routing-solver)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#37](https://github.com/tscircuit/bga-escape-routing-solver/pull/37) | 🐌 Tiny | AnasSarkiz | Adds a post-routing BGA staircase simplifier that replaces eligible alternating segments with fewer bends while preserving endpoints and checking copper clearance; also updates rotated-pad geometry and adds focused routing tests. |
| [#36](https://github.com/tscircuit/bga-escape-routing-solver/pull/36) | 🐌 Tiny | AnasSarkiz | Adds a bounded post-routing search that can replace nearby BGA escapes with routes using fewer layer transitions, while preserving the original route unless wire length, bends, and continuous clearance constraints qualify. Includes focused clearance coverage and reports seven fewer physical vias across ten Core DDR boards. |
| [#34](https://github.com/tscircuit/bga-escape-routing-solver/pull/34) | 🐌 Tiny | AnasSarkiz | Replaces site-by-site BGA surface reachability with a scanline span traversal, used by escape counting and surface-access checks. The PR reports faster full solves on ButterStick and i.MX6 while preserving routing results; reported timings vary on other cases. |
| [#33](https://github.com/tscircuit/bga-escape-routing-solver/pull/33) | 🐌 Tiny | AnasSarkiz | Optimizes BGA escape-site counting when nets have existing vias, replacing continued weighted searches with a reachable-surface flood fill after the local search. Adds focused i.MX6 heap-work and ButterStick disconnected-via tests; reports substantial benchmark speedups while preserving routing outputs. |

</details>

### [tscircuit/basic-usbc-devices](https://github.com/tscircuit/basic-usbc-devices)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#26](https://github.com/tscircuit/basic-usbc-devices/pull/26) | 🐌 Tiny | AnasSarkiz | Corrects the resetter V3D regulators VINVOUT net assignments, capacitor connections, routing, and schematic pin arrangement; updates verification assertions and identifies the board revision as R3. |
| [#23](https://github.com/tscircuit/basic-usbc-devices/pull/23) | 🐌 Tiny | seveibar | Adds verified pin-1 and supplier pin metadata to the Resetter V3 circuit data, derives JLCPCB placements with the shared converter, and updates generated board and schematic outputs. Placement tests check selected supplier parts, rotations, and failures for missing or inconsistent metadata. |
| [#24](https://github.com/tscircuit/basic-usbc-devices/pull/24) | 🐌 Tiny | seveibar | Adds a standalone USB-C PD brushed-motor driver board, its firmware and host utility, generated PCBschematicassembly outputs, documentation, and a CI build step. |
| [#22](https://github.com/tscircuit/basic-usbc-devices/pull/22) | 🐌 Tiny | seveibar | Adds a standalone USB-C-powered, timed electromagnet board, its firmware and host control utility, and assemblysourcing documentation. The board is a new practical circuit design; the PR also adds a component footprint for the hand-installed magnet and build integration. |

</details>

### [tscircuit/checks](https://github.com/tscircuit/checks)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#652](https://github.com/tscircuit/checks/pull/652) | 🐌 Tiny | GokulPandi-M | Fixes trace-clearance calculations so circular and outline keepouts use their actual geometry instead of bounding boxes. Adds regression coverage for the audio-player trace and a triangular outline keepout, including clearance values and diagnostic-marker placement. |

</details>

### [tscircuit/digikeysearch.tscircuit.com](https://github.com/tscircuit/digikeysearch.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#8](https://github.com/tscircuit/digikeysearch.tscircuit.com/pull/8) | 🐌 Tiny | seveibar | Adds Cameras and Image Sensors categories with supplier-result classification, specification extraction, filters, JSON endpoints, category discovery, and imaging-specific result columns. Also makes category links searchable on the home page. |

</details>

### [tscircuit/mousersearch.tscircuit.com](https://github.com/tscircuit/mousersearch.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/mousersearch.tscircuit.com/pull/2) | 🐌 Tiny | seveibar | Adds Cameras and Image Sensors categories to Mouser search, with category classification, imaging specifications and filters, JSON and HTML listings, category navigation, and D1 caching behavior. |

</details>

### [tscircuit/motorcontrol](https://github.com/tscircuit/motorcontrol)


<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#107](https://github.com/tscircuit/motorcontrol/pull/107) | 🐌 Tiny | seveibar | Adds firmware v0.6.0 runhold current controls for SS8812T motors, with safety checks and simulator support; updates the Motors dashboard and Desktop firmware image and spin-test requirements. |
| [#108](https://github.com/tscircuit/motorcontrol/pull/108) | 🐌 Tiny | seveibar | Updates the Motorcontrol Desktop pages macOS and Windows installer, signed-release, and checksum URLs to the bcbc4817aa64 release. This is a narrow download-link update, not a core runtime change. |
| [#105](https://github.com/tscircuit/motorcontrol/pull/105) | 🐌 Tiny | seveibar | Updates firmware-version checks and indicators, adds links to SS8812T flashing guidance, and clarifies desktop batch-update steps. It also adds an assertion covering SS8812T minimum-version comparisons and avoiding a mismatched firmware image. |
| [#102](https://github.com/tscircuit/motorcontrol/pull/102) | 🐌 Tiny | seveibar | Updates the existing Motorcontrol Desktop landing page to promote single-motor simulation and controls, replace the walkthrough image and setup link, and point macOSWindows downloads and checksums to the signed release. The batch tool remains available in Desktop. |
| [#106](https://github.com/tscircuit/motorcontrol/pull/106) | 🐌 Tiny | seveibar | Updates the Motorcontrol Desktop pages macOS and Windows installer, signed-release, and checksum URLs to the new release tag; generated HTML is refreshed accordingly. |
| [#104](https://github.com/tscircuit/motorcontrol/pull/104) | 🐌 Tiny | seveibar | Updates the Motorcontrol Desktop installer, signed-release, and checksum links to the release built from PR 103. The page content and layout are otherwise unchanged. |
| [#103](https://github.com/tscircuit/motorcontrol/pull/103) | 🐌 Tiny | seveibar | Removes confirmation dialogs for Flash selected and Spin test, starting the action immediately for the currently selected eligible boards. Adds action reminders and handles StopEscape during the interval before a spin request returns its lease. Adds a focused desktop UI regression test. |
| [#101](https://github.com/tscircuit/motorcontrol/pull/101) | 🐌 Tiny | seveibar | Adds per-board persistent unsafe-mode approval for SS8812T firmware, updates Desktop voltage controls and telemetry to use and display that setting, and bundles firmware v0.5.0. Approval is kept separate from power requests; the described behavior also retains the existing safety checks and avoids requesting elevated voltage at startup. |

</details>

### [tscircuit/devices.tscircuit.com](https://github.com/tscircuit/devices.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#17](https://github.com/tscircuit/devices.tscircuit.com/pull/17) | 🐌 Tiny | seveibar | Removes the categorical above-9-V safety warning from the NEMA17-CH32 guide and updates its PDF; the default setup instructions and measurement data remain unchanged. |
| [#16](https://github.com/tscircuit/devices.tscircuit.com/pull/16) | 🐌 Tiny | seveibar | Adds measured no-load power characteristics and a safety recommendation to the NEMA17 guide and datasheet; no runtime implementation changes. |

</details>

## Changes by Contributor

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (66)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6870](https://github.com/tscircuit/tscircuit/pull/6870) | 🐌 Tiny | Updates the package version from 0.0.3392 to 0.0.3393; no implementation changes are shown. |
| [#6869](https://github.com/tscircuit/tscircuit/pull/6869) | 🐌 Tiny | Automated update of tscircuit dependencies; no implementation diff is available. |
| [#6863](https://github.com/tscircuit/tscircuit/pull/6863) | 🐌 Tiny | Automated package version bump from 0.0.3391 to 0.0.3392; no implementation changes. |
| [#6862](https://github.com/tscircuit/tscircuit/pull/6862) | 🐌 Tiny | Automated updates to several tscircuit dependency versions; no implementation changes are shown. |
| [#6857](https://github.com/tscircuit/tscircuit/pull/6857) | 🐌 Tiny | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6858](https://github.com/tscircuit/tscircuit/pull/6858) | 🐌 Tiny | Updates the package version from 0.0.3390 to 0.0.3391; no implementation changes are included. |
| [#6850](https://github.com/tscircuit/tscircuit/pull/6850) | 🐌 Tiny | Automated package version bump from 0.0.3389 to 0.0.3390; no implementation changes. |
| [#6849](https://github.com/tscircuit/tscircuit/pull/6849) | 🐌 Tiny | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6846](https://github.com/tscircuit/tscircuit/pull/6846) | 🐌 Tiny | Updates the package version from 0.0.3387 to 0.0.3388; no runtime implementation changes. |
| [#6848](https://github.com/tscircuit/tscircuit/pull/6848) | 🐌 Tiny | Updates the package version from 0.0.3388 to 0.0.3389; no implementation changes are included. |
| [#6847](https://github.com/tscircuit/tscircuit/pull/6847) | 🐌 Tiny | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6845](https://github.com/tscircuit/tscircuit/pull/6845) | 🐌 Tiny | Automated update of several tscircuit package versions in package.json; no implementation changes are shown. |
| [#6844](https://github.com/tscircuit/tscircuit/pull/6844) | 🐌 Tiny | Updates the package version from 0.0.3386 to 0.0.3387; no implementation changes are included. |
| [#6843](https://github.com/tscircuit/tscircuit/pull/6843) | 🐌 Tiny | Updates several tscircuit package versions; no implementation changes are included. |
| [#6842](https://github.com/tscircuit/tscircuit/pull/6842) | 🐌 Tiny | Updates the package version from 0.0.3385 to 0.0.3386; no runtime implementation changes are shown. |
| [#6841](https://github.com/tscircuit/tscircuit/pull/6841) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2515 to 0.1.2516; no implementation changes are shown. |
| [#6840](https://github.com/tscircuit/tscircuit/pull/6840) | 🐌 Tiny | Updates the package version from 0.0.3384 to 0.0.3385; no implementation changes. |
| [#6839](https://github.com/tscircuit/tscircuit/pull/6839) | 🐌 Tiny | Updates several tscircuit package versions in package.json; no implementation changes are included. |
| [#6405](https://github.com/tscircuit/core/pull/6405) | 🐌 Tiny | Updates the tscircuitchecks dependency from 0.0.286 to 0.0.287; no implementation changes are shown. |
| [#6265](https://github.com/tscircuit/tscircuit.com/pull/6265) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1905 to 0.0.1906; no implementation changes are shown. |
| [#6264](https://github.com/tscircuit/tscircuit.com/pull/6264) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1904 to 0.0.1905; no project implementation changes are shown. |
| [#6262](https://github.com/tscircuit/tscircuit.com/pull/6262) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1903 to 0.0.1904; no other changes are shown. |
| [#6260](https://github.com/tscircuit/tscircuit.com/pull/6260) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1902 to 0.0.1903; no other changes are shown. |
| [#6258](https://github.com/tscircuit/tscircuit.com/pull/6258) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1901 to 0.0.1902; no implementation changes are shown. |
| [#6256](https://github.com/tscircuit/tscircuit.com/pull/6256) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1900 to 0.0.1901; no implementation changes are shown. |
| [#6254](https://github.com/tscircuit/tscircuit.com/pull/6254) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1899 to 0.0.1900; no implementation changes are shown. |
| [#6375](https://github.com/tscircuit/eval/pull/6375) | 🐌 Tiny | Only increments the package version from 0.0.1906 to 0.0.1907; no implementation or functional change is shown. |
| [#6374](https://github.com/tscircuit/eval/pull/6374) | 🐌 Tiny | Automated dependency update: bumps tscircuitcore from 0.0.2559 to 0.0.2560 and updates the pinned JLCPCB manufacturing-specs revision. No local implementation changes are shown. |
| [#6372](https://github.com/tscircuit/eval/pull/6372) | 🐌 Tiny | Updates the package version from 0.0.1905 to 0.0.1906; no implementation changes. |
| [#6371](https://github.com/tscircuit/eval/pull/6371) | 🐌 Tiny | Updates versions of capacity-autorouter, core, and bus-lanes-solver; no repository implementation changes are shown. |
| [#6368](https://github.com/tscircuit/eval/pull/6368) | 🐌 Tiny | Bumps the tscircuiteval package version from 0.0.1904 to 0.0.1905; no implementation changes are shown. |
| [#6367](https://github.com/tscircuit/eval/pull/6367) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2557 to 0.0.2558; no implementation changes are shown. |
| [#6365](https://github.com/tscircuit/eval/pull/6365) | 🐌 Tiny | Updates the package version from 0.0.1903 to 0.0.1904; no implementation changes are included. |
| [#6364](https://github.com/tscircuit/eval/pull/6364) | 🐌 Tiny | Updates versions of three tscircuit packages in package.json; no local implementation changes are shown. |
| [#6360](https://github.com/tscircuit/eval/pull/6360) | 🐌 Tiny | Bumps the tscircuiteval package version from 0.0.1902 to 0.0.1903; no implementation changes are included. |
| [#6359](https://github.com/tscircuit/eval/pull/6359) | 🐌 Tiny | Updates the capacity-autorouter and tscircuitcore package versions; no implementation changes are included. |
| [#6357](https://github.com/tscircuit/eval/pull/6357) | 🐌 Tiny | Updates the package version from 0.0.1901 to 0.0.1902; no implementation changes are included. |
| [#6356](https://github.com/tscircuit/eval/pull/6356) | 🐌 Tiny | Updates versions of several packages in package.json; no implementation or test changes are included. |
| [#6354](https://github.com/tscircuit/eval/pull/6354) | 🐌 Tiny | Bumps the package version from 0.0.1900 to 0.0.1901; no implementation changes are included. |
| [#6353](https://github.com/tscircuit/eval/pull/6353) | 🐌 Tiny | Updates the capacity-autorouter and core package versions; no implementation changes are included in this repository. |
| [#6690](https://github.com/tscircuit/runframe/pull/6690) | 🐌 Tiny | Updates the package version from 0.0.3404 to 0.0.3405; no implementation changes. |
| [#6699](https://github.com/tscircuit/runframe/pull/6699) | 🐌 Tiny | Automated package version bump from 0.0.3407 to 0.0.3408; no runtime implementation changes. |
| [#6698](https://github.com/tscircuit/runframe/pull/6698) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1903 to 0.0.1904; no implementation changes are shown. |
| [#6696](https://github.com/tscircuit/runframe/pull/6696) | 🐌 Tiny | Automated package version bump from 0.0.3406 to 0.0.3407; no implementation changes. |
| [#6695](https://github.com/tscircuit/runframe/pull/6695) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1902 to 0.0.1903; no implementation changes are shown. |
| [#6692](https://github.com/tscircuit/runframe/pull/6692) | 🐌 Tiny | Updates the package version from 0.0.3405 to 0.0.3406; no runtime implementation changes are included. |
| [#6691](https://github.com/tscircuit/runframe/pull/6691) | 🐌 Tiny | Updates the pinned tscircuiteval dependency from 0.0.1901 to 0.0.1902; no implementation changes are shown. |
| [#6689](https://github.com/tscircuit/runframe/pull/6689) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1900 to 0.0.1901; no in-repository implementation changes are shown. |
| [#6688](https://github.com/tscircuit/runframe/pull/6688) | 🐌 Tiny | Updates the package version from 0.0.3403 to 0.0.3404; no runtime behavior changes are shown. |
| [#6687](https://github.com/tscircuit/runframe/pull/6687) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1899 to 0.0.1900; no implementation changes are shown. |
| [#6110](https://github.com/tscircuit/cli/pull/6110) | 🐌 Tiny | Updates the CLI package version from 0.1.2515 to 0.1.2516. |
| [#3131](https://github.com/tscircuit/svg.tscircuit.com/pull/3131) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3391 to 0.0.3392; no implementation changes are shown. |
| [#3130](https://github.com/tscircuit/svg.tscircuit.com/pull/3130) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3390 to 0.0.3391; no implementation changes are shown. |
| [#3129](https://github.com/tscircuit/svg.tscircuit.com/pull/3129) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3389 to 0.0.3390; no implementation changes are included. |
| [#3128](https://github.com/tscircuit/svg.tscircuit.com/pull/3128) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3388 to 0.0.3389; no other changes are shown. |
| [#3126](https://github.com/tscircuit/svg.tscircuit.com/pull/3126) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3386 to 0.0.3387; no implementation changes are shown. |
| [#3127](https://github.com/tscircuit/svg.tscircuit.com/pull/3127) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3387 to 0.0.3388; no implementation changes are included. |
| [#3125](https://github.com/tscircuit/svg.tscircuit.com/pull/3125) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3384 to 0.0.3386; no implementation changes are included. |
| [#3124](https://github.com/tscircuit/svg.tscircuit.com/pull/3124) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3383 to 0.0.3384; no other changes are shown. |
| [#4335](https://github.com/tscircuit/tscircuit-autorouter/pull/4335) | 🐌 Tiny | Updates the package version from 0.0.1189 to 0.0.1190; no implementation changes are included. |
| [#4342](https://github.com/tscircuit/tscircuit-autorouter/pull/4342) | 🐌 Tiny | Bumps the package version from 0.0.1191 to 0.0.1192. |
| [#4338](https://github.com/tscircuit/tscircuit-autorouter/pull/4338) | 🐌 Tiny | Updates the package version from 0.0.1190 to 0.0.1191; no runtime implementation changes are shown. |
| [#4333](https://github.com/tscircuit/tscircuit-autorouter/pull/4333) | 🐌 Tiny | Automated package version bump from 0.0.1188 to 0.0.1189; no implementation changes. |
| [#4332](https://github.com/tscircuit/tscircuit-autorouter/pull/4332) | 🐌 Tiny | Updates the package version from 0.0.1187 to 0.0.1188; no runtime implementation changes are included. |
| [#186](https://github.com/tscircuit/copper-pour-solver/pull/186) | 🐌 Tiny | Updates the package version from 0.0.75 to 0.0.76; no implementation changes are included. |
| [#188](https://github.com/tscircuit/copper-pour-solver/pull/188) | 🐌 Tiny | Updates the package version from 0.0.76 to 0.0.77; no implementation changes are included. |

</details>

### [imrishabh18](https://github.com/imrishabh18)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1154](https://github.com/tscircuit/props/pull/1154) | 🐌 Tiny | Adds minTraceClearance to the shared trace schema, accepting finite nonnegative millimeter values or unit strings across trace forms. This is parsing and type support only; Circuit JSON propagation and autorouter behavior are explicitly out of scope. |
| [#699](https://github.com/tscircuit/jlcsearch/pull/699) | 🐌 Tiny | Changes live-stock crawl scheduling to prioritize observations nearing expiry, expired stock, and unverified parts; shares scans across catalog aliases and handles JLCPCBs 1,000-page limit without treating partial scans as complete. Adds focused crawl and query tests and updates the workflow and documentation. |
| [#700](https://github.com/tscircuit/jlcsearch/pull/700) | 🐌 Tiny | Changes stock synchronization so expiration marks observations stale without deleting the last verified quantity. Newer checks, including zero, take precedence; confirmed supplier absence clears stock, while failed or inconclusive lookups retain the prior count and timestamp. |
| [#6109](https://github.com/tscircuit/cli/pull/6109) | 🐌 Tiny | Updates the pinned JLCPCB quote estimator from 0.0.7 to 0.0.8 and adjusts the expected price-table date in the quote test. The PR contains no implementation changes in this repository. |
| [#27](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/27) | 🐌 Tiny | Separates PCB, installed-component, and packaging weight estimates, then applies assembly-specific DHLUPS freight models. Adds JLC part masscategory metadata and updates inner-copper-pour handling through a dependency upgrade. This is a substantial estimator feature, but not a broad or critical algorithm change. |

</details>

### [rushabhcodes](https://github.com/rushabhcodes)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6360](https://github.com/tscircuit/core/pull/6360) | 🐌 Tiny | Changes Board.boardThickness so omitted flex-board thickness uses the manufacturing-specs default for the selected layer count, while explicit thickness and non-flex defaults are preserved. The test diff asserts 0.11 mm, despite the PR title and description saying 0.12 mm. |
| [#6359](https://github.com/tscircuit/core/pull/6359) | 🐌 Tiny | Adds a focused reproduction for flex boards receiving the incorrect default thickness, plus a check that explicitly specified thickness remains unchanged. It does not include an implementation fix. |
| [#75](https://github.com/tscircuit/tscircuit-desktop/pull/75) | 🐌 Tiny | Adds a Stackup tab to the desktop circuit viewer. It is available when both a PCB board and physical stackup are present; otherwise it remains muted with guidance. The viewer iframe is retained when switching to Stackup. |

</details>

### [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#4331](https://github.com/tscircuit/tscircuit-autorouter/pull/4331) | 🐳 Major | ⭐⭐⭐ | Adds and exports a new negotiated-routing solver for multilayer boards. It routes nets on a shared clearance grid, supports plane drops and matched routes, and includes focused solver tests. It does not change tscircuitcore or Pipeline9. |
| [#4341](https://github.com/tscircuit/tscircuit-autorouter/pull/4341) | 🐙 Minor | ⭐⭐ | Fixes negotiated autorouting for filled vias on off-grid pads by evaluating drills at pad centers, making drill-clearance masks reciprocal, and adjusting negotiation behavior for boards with extra via clearance. Adds focused regression tests. |
| [#4336](https://github.com/tscircuit/tscircuit-autorouter/pull/4336) | 🐙 Minor | ⭐⭐ | Adds legal via-in-pad launches to negotiated routing, with ownership, annulus-fit, and clearance checks; also accounts for layer-change cost and enforces absolute bus-length bounds. Focused tests cover pad escapes, blocked drills, rotated-pad clearance, keepouts, and length windows. |
| [#472](https://github.com/tscircuit/bus-lanes-solver/pull/472) | 🐙 Minor | ⭐⭐ | Corrects differential-pair tuning to include via travel in routed lengths, keeping target calculation and trimming consistent when launches include vertical copper. Adds focused tests for equal and unequal launch lengths with layer depths. |
| [#476](https://github.com/tscircuit/bus-lanes-solver/pull/476) | 🐙 Minor | ⭐⭐ | Adds a paired-elbow routing strategy for differential pairs with reversed pin order, including copper-clearance and coupling checks, with the existing corridor search retained as fallback. Also tightens via-in-pad clearance against the declared via-to-pad clearance. |

<details>
<summary>🐌 Tiny Contributions (18)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6371](https://github.com/tscircuit/core/pull/6371) | 🐌 Tiny | Fixes shared-plane routing so via drops and copper use the routers exact drill coordinates rather than a nearby grid point, while preserving the lattice path up to the via. Separates trace and via clearance calculations and updates routing dependency versions. |
| [#6368](https://github.com/tscircuit/core/pull/6368) | 🐌 Tiny | Updates shared-plane autorouting to support eligible via-in-pad routing, improve pad geometry and terminal handling, and pass drill exclusions and timing constraints to the negotiated router. Adds focused routing tests and a PCB snapshot. |
| [#6364](https://github.com/tscircuit/core/pull/6364) | 🐌 Tiny | Fixes shared-plane routing so it can honor explicit copper depths, reserve pours on multiple inner layers, intersect routing-layer limits across buses, and use routed-pair length and carrier data for matching. It also updates solver dependencies and adds focused utility tests. |
| [#6363](https://github.com/tscircuit/core/pull/6363) | 🐌 Tiny | Defaults omitted plated-hole drill offsets to zero for rectangular pads, preventing undefined coordinates from disrupting copper-pour cleanup while preserving explicit offsets. |
| [#6352](https://github.com/tscircuit/core/pull/6352) | 🐌 Tiny | Adds a guarded shared-plane routing path that plans ground-plane escapes and matched bus routes together, then commits the coordinated routes across compatible local routing phases. It also checks whether inner-layer copper pours cover the board outline before enabling the path. |
| [#6366](https://github.com/tscircuit/core/pull/6366) | 🐌 Tiny | Adds guidance to the autorouting preflight error message, recommending that users route buses first with the bus_lanes autorouter and linking to the routing guide. Updates the exact-message assertion for the existing over-50-traces case. |
| [#1087](https://github.com/tscircuit/docs/pull/1087) | 🐌 Tiny | Adds a bus-lane routing guide with runnable examples and PCB previews, links it from the autorouting reference, and updates CircuitPreview to load PCB assets through a request helper that moves oversized circuit JSON into a POST body. The PR does not change tscircuitcore routing behavior. |
| [#4334](https://github.com/tscircuit/tscircuit-autorouter/pull/4334) | 🐌 Tiny | Adds focused negotiated-routing tests for via-depth length accounting, carrier-layer selection, overlapping skew constraints, and tuning clearance. The supplied diff does not show production implementation changes, so a runtime fix is not demonstrated. |
| [#187](https://github.com/tscircuit/copper-pour-solver/pull/187) | 🐌 Tiny | Optimizes copper-pour clipping by skipping blockers whose bounds cannot overlap, while preserving margin-related interactions. The PR reports a 9.6 improvement for pour preparation and clipping on one routed input. |
| [#185](https://github.com/tscircuit/copper-pour-solver/pull/185) | 🐌 Tiny | Adds optional minFeatureWidth handling to solid copper pours. The solver opens narrow bridges before island detection, then clips the result to the original pour; the setting is optional and rejects negative or non-finite widths. |
| [#76](https://github.com/tscircuit/skill/pull/76) | 🐌 Tiny | Clarifies the Bus Lanes workflow in the skill documentation, including how to identify bus members, assign them to a routing phase, handle fanouts and constraints, and understand remaining-phase routing. |
| [#444](https://github.com/tscircuit/fanout-solver/pull/444) | 🐌 Tiny | Adds and exports helpers that assign scarce drill-access sites to competing terminals and identify sites lost after a proposed escape. This is a narrow routing-algorithm improvement; it does not change existing FanoutSolver calls or create copper. |
| [#469](https://github.com/tscircuit/bus-lanes-solver/pull/469) | 🐌 Tiny | Fixes generated pad escapes so each lane uses its own requested trace width, while shared via-site searches remain sized for the widest lane. Adds a focused mixed-width routing test. |
| [#471](https://github.com/tscircuit/bus-lanes-solver/pull/471) | 🐌 Tiny | Adds exported routing and tuning APIs for reserving differential-pair corridors alongside buses, plus final carrier validation and focused tests. This is a specialized routing capability, not a broad autorouter fix. |
| [#475](https://github.com/tscircuit/bus-lanes-solver/pull/475) | 🐌 Tiny | Adds mixed-surface differential-pair pad launches: routes both legs on a common allowed layer, omits unnecessary vias for pads already on that layer, and rejects infeasible launches so the existing routing path can be used. Adds focused tests for via count, layer selection, and launch rejection. |
| [#473](https://github.com/tscircuit/bus-lanes-solver/pull/473) | 🐌 Tiny | Optimizes grid visibility checks by skipping continuous board-edge checks for convex outlines, while retaining them for concave outlines. Adds direct point-to-rectangle clearance checks for axis-aligned pads. Reported H616 solve time improves, though AM3352 timings are mixed and include a slower outer-layer solve. |
| [#468](https://github.com/tscircuit/bus-lanes-solver/pull/468) | 🐌 Tiny | Adds carrier-escape recovery at each signals actual width, protects the last available plane-drop site, and adjusts coupled-pair tuning order for recovered escapes. The changes affect routing runtime behavior; the provided benchmark reports successful DDR and AM3352 routing but also increased median runtime in the AM3352 comparison. |
| [#477](https://github.com/tscircuit/bus-lanes-solver/pull/477) | 🐌 Tiny | Adds an opt-in delay-balancing API for independent routed signal pairs. It measures endpoint-connected paths using per-layer and via delay rates, then attempts clearance-checked folds on the faster path; blocked adjustments fail without changing the callers routes. |

</details>

### [AnasSarkiz](https://github.com/AnasSarkiz)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#4330](https://github.com/tscircuit/tscircuit-autorouter/pull/4330) | 🐙 Minor | ⭐⭐ | Pins the BGA escape solver to a revision with bounded via search and scanline traversal, and updates autorouter escape eligibility so pads on allowed signal layers can start routing without a via. The caller fix restores the H616 clock handoff to its prior routing result. |

<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6351](https://github.com/tscircuit/core/pull/6351) | 🐌 Tiny | Updates the development dependency tscircuitcapacity-autorouter from 0.0.1188 to 0.0.1189; the peer dependency is unchanged. The routing changes described are in the upstream package, not implemented in this repository. |
| [#352](https://github.com/tscircuit/circuit-json-to-gerber/pull/352) | 🐌 Tiny | Adds a Gerber Job file containing board thickness when all boards have the same finite, positive value, allowing the metadata to be included in exported ZIPs. Documents the behavior and cautions that manufacturers may not apply it automatically. |
| [#351](https://github.com/tscircuit/circuit-json-to-gerber/pull/351) | 🐌 Tiny | Adds an offline CLI reproduction showing that a four-layer Circuit JSON board with 0.8 mm thickness exports without a Gerber Job file or BoardThickness metadata. No production code changes; the PR records the existing behavior for the follow-up fix. |
| [#37](https://github.com/tscircuit/bga-escape-routing-solver/pull/37) | 🐌 Tiny | Adds a post-routing BGA staircase simplifier that replaces eligible alternating segments with fewer bends while preserving endpoints and checking copper clearance; also updates rotated-pad geometry and adds focused routing tests. |
| [#36](https://github.com/tscircuit/bga-escape-routing-solver/pull/36) | 🐌 Tiny | Adds a bounded post-routing search that can replace nearby BGA escapes with routes using fewer layer transitions, while preserving the original route unless wire length, bends, and continuous clearance constraints qualify. Includes focused clearance coverage and reports seven fewer physical vias across ten Core DDR boards. |
| [#34](https://github.com/tscircuit/bga-escape-routing-solver/pull/34) | 🐌 Tiny | Replaces site-by-site BGA surface reachability with a scanline span traversal, used by escape counting and surface-access checks. The PR reports faster full solves on ButterStick and i.MX6 while preserving routing results; reported timings vary on other cases. |
| [#33](https://github.com/tscircuit/bga-escape-routing-solver/pull/33) | 🐌 Tiny | Optimizes BGA escape-site counting when nets have existing vias, replacing continued weighted searches with a reachable-surface flood fill after the local search. Adds focused i.MX6 heap-work and ButterStick disconnected-via tests; reports substantial benchmark speedups while preserving routing outputs. |
| [#26](https://github.com/tscircuit/basic-usbc-devices/pull/26) | 🐌 Tiny | Corrects the resetter V3D regulators VINVOUT net assignments, capacitor connections, routing, and schematic pin arrangement; updates verification assertions and identifies the board revision as R3. |

</details>

### [GokulPandi-M](https://github.com/GokulPandi-M)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#652](https://github.com/tscircuit/checks/pull/652) | 🐌 Tiny | Fixes trace-clearance calculations so circular and outline keepouts use their actual geometry instead of bounding boxes. Adds regression coverage for the audio-player trace and a triangular outline keepout, including clearance values and diagnostic-marker placement. |

</details>

### [seveibar](https://github.com/seveibar)


<details>
<summary>🐌 Tiny Contributions (18)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#698](https://github.com/tscircuit/jlcsearch/pull/698) | 🐌 Tiny | Adds separate Cameras and Image Sensors catalog categories with classification, filtering, JSON endpoints, navigation, and refreshdatabase integration. |
| [#708](https://github.com/tscircuit/jlcsearch/pull/708) | 🐌 Tiny | Adds client-side, case-insensitive category filtering with an empty-results message to the homepage and populated Categories page. |
| [#77](https://github.com/tscircuit/skill/pull/77) | 🐌 Tiny | Adds a documentation recommendation to use tsci build --site for interactive browser previews. |
| [#8](https://github.com/tscircuit/digikeysearch.tscircuit.com/pull/8) | 🐌 Tiny | Adds Cameras and Image Sensors categories with supplier-result classification, specification extraction, filters, JSON endpoints, category discovery, and imaging-specific result columns. Also makes category links searchable on the home page. |
| [#2](https://github.com/tscircuit/mousersearch.tscircuit.com/pull/2) | 🐌 Tiny | Adds Cameras and Image Sensors categories to Mouser search, with category classification, imaging specifications and filters, JSON and HTML listings, category navigation, and D1 caching behavior. |
| [#107](https://github.com/tscircuit/motorcontrol/pull/107) | 🐌 Tiny | Adds firmware v0.6.0 runhold current controls for SS8812T motors, with safety checks and simulator support; updates the Motors dashboard and Desktop firmware image and spin-test requirements. |
| [#108](https://github.com/tscircuit/motorcontrol/pull/108) | 🐌 Tiny | Updates the Motorcontrol Desktop pages macOS and Windows installer, signed-release, and checksum URLs to the bcbc4817aa64 release. This is a narrow download-link update, not a core runtime change. |
| [#105](https://github.com/tscircuit/motorcontrol/pull/105) | 🐌 Tiny | Updates firmware-version checks and indicators, adds links to SS8812T flashing guidance, and clarifies desktop batch-update steps. It also adds an assertion covering SS8812T minimum-version comparisons and avoiding a mismatched firmware image. |
| [#102](https://github.com/tscircuit/motorcontrol/pull/102) | 🐌 Tiny | Updates the existing Motorcontrol Desktop landing page to promote single-motor simulation and controls, replace the walkthrough image and setup link, and point macOSWindows downloads and checksums to the signed release. The batch tool remains available in Desktop. |
| [#106](https://github.com/tscircuit/motorcontrol/pull/106) | 🐌 Tiny | Updates the Motorcontrol Desktop pages macOS and Windows installer, signed-release, and checksum URLs to the new release tag; generated HTML is refreshed accordingly. |
| [#104](https://github.com/tscircuit/motorcontrol/pull/104) | 🐌 Tiny | Updates the Motorcontrol Desktop installer, signed-release, and checksum links to the release built from PR 103. The page content and layout are otherwise unchanged. |
| [#103](https://github.com/tscircuit/motorcontrol/pull/103) | 🐌 Tiny | Removes confirmation dialogs for Flash selected and Spin test, starting the action immediately for the currently selected eligible boards. Adds action reminders and handles StopEscape during the interval before a spin request returns its lease. Adds a focused desktop UI regression test. |
| [#101](https://github.com/tscircuit/motorcontrol/pull/101) | 🐌 Tiny | Adds per-board persistent unsafe-mode approval for SS8812T firmware, updates Desktop voltage controls and telemetry to use and display that setting, and bundles firmware v0.5.0. Approval is kept separate from power requests; the described behavior also retains the existing safety checks and avoids requesting elevated voltage at startup. |
| [#23](https://github.com/tscircuit/basic-usbc-devices/pull/23) | 🐌 Tiny | Adds verified pin-1 and supplier pin metadata to the Resetter V3 circuit data, derives JLCPCB placements with the shared converter, and updates generated board and schematic outputs. Placement tests check selected supplier parts, rotations, and failures for missing or inconsistent metadata. |
| [#24](https://github.com/tscircuit/basic-usbc-devices/pull/24) | 🐌 Tiny | Adds a standalone USB-C PD brushed-motor driver board, its firmware and host utility, generated PCBschematicassembly outputs, documentation, and a CI build step. |
| [#22](https://github.com/tscircuit/basic-usbc-devices/pull/22) | 🐌 Tiny | Adds a standalone USB-C-powered, timed electromagnet board, its firmware and host control utility, and assemblysourcing documentation. The board is a new practical circuit design; the PR also adds a component footprint for the hand-installed magnet and build integration. |
| [#17](https://github.com/tscircuit/devices.tscircuit.com/pull/17) | 🐌 Tiny | Removes the categorical above-9-V safety warning from the NEMA17-CH32 guide and updates its PDF; the default setup instructions and measurement data remain unchanged. |
| [#16](https://github.com/tscircuit/devices.tscircuit.com/pull/16) | 🐌 Tiny | Adds measured no-load power characteristics and a safety recommendation to the NEMA17 guide and datasheet; no runtime implementation changes. |

</details>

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
| [pcb-stackup-viewer](https://github.com/tscircuit/pcb-stackup-viewer/blob/main/.github/CODEOWNERS) | [rushabhcodes](https://github.com/rushabhcodes)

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
| [rushabhcodes](https://github.com/rushabhcodes) | [pcb-stackup-viewer](https://github.com/tscircuit/pcb-stackup-viewer/blob/main/.github/CODEOWNERS) |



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
