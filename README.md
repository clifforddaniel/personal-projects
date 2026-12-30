# Personal Projects

A collection of projects in computational geometry, replay and telemetry, applied machine learning, and practical automation. The work includes AI-assisted development, testing, and iteration. This repository contains a public utility and selected project evidence; the source for the highlighted works in progress remains private.

## ShadowSculpt — computational geometry and 3D printing

[ShadowSculpt](https://shadowsculpt.com) is a work-in-progress platform for customizable 3D-printable sculptures that reveal different images from different viewpoints. It combines computational geometry experiments with an evolving storefront. The public site is unfinished; the source is private.

![ShadowSculpt's work-in-progress homepage](project-evidence/ShadowSculpt-homepage.png)

## Shattered Pixel Dungeon — replay consistency

An AI-assisted extension of the open-source Shattered Pixel Dungeon, focused on recording and replaying gameplay and improving replay consistency across runtimes. Machine learning is a longer-term goal, not a completed training system. The research source remains private.

![Rendered desktop replay report](project-evidence/Shattered-desktop-replay-evidence.png)

*The rendered report records 59/59 decisions across a desktop replay set; these results have not been independently verified. The [S07-F checkpoint report](project-evidence/Shattered-S07-F-checkpoint.png) records additional focused tests, with device acceptance pending.*

## kOS Learning / AFC — flight telemetry and analysis

An experimental Kerbal Space Program project exploring kOS flight automation and telemetry. A local read-only viewer presents flight data, including live telemetry and an orbit view; the analysis tooling uses Python, Streamlit, and Plotly. The work is in development, and no training-improvement result is claimed here. Much of the current logic was developed without scikit-learn. Integrating scikit-learn is a planned future architecture change, not a current capability.

![Illustrative kOS live telemetry and orbit view](project-evidence/kOS-live-telemetry-all-examples.png)

*The displayed telemetry values were temporarily edited in the browser as examples. They are illustrative, not recorded flight data.*

![AFC campaign score history](project-evidence/kOS-campaign-run-score.png)

*The scorecard shows raw scores across 221 records with the same objective signature. The visible latest trials are marked EXCLUDE; this is score history, not verified evidence of training improvement.*

![AFC flight replay with history graphs and orbit view](project-evidence/kOS-AeroEquus-flight-replay.png)

*A flight replay from the local viewer, showing flight history graphs and an orbit view. This demonstrates the inspection workflow, not a validated performance result.*

Historical flight rescoring is exploratory: reconstructed objective and scoring provenance has not been fully reconciled with the campaign viewer, and the reconstructed controller means still require validation. Estimated ideal delta-v includes calculated remaining insertion cost, so it is not a measured fuel-saving result. No numerical training-improvement claim is made.

## Other recent work

**Product Pricing Intelligence** — an academic applied machine-learning project exploring price estimation from product descriptions, categories, and observed prices using Python, pandas, and scikit-learn. Submitted as academic work.

**Jellyfin DVD ingestion automation** — a Windows and PowerShell workflow prototype for optical-media ingestion, identification, and review for a Jellyfin library. Parts of the workflow remain under development.

## Public utility

[Excalidraw linker](./excalidraw-linker) creates and organizes Excalidraw canvas files in a mirrored folder structure in Obsidian, with backlinking and pane automation. Explore, fork, or adapt the utility.
