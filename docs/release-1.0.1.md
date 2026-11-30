# Ravenai Desktop 1.0.1

- Baseline: Ravenai Desktop 1.0.0, published November 26, 2026.
- Change: remove the personal invitation rebate tab, its API request, and obsolete test fixture. Profile and subscription workflows remain.
- Version: 1.0.1 across the desktop package, Tauri configuration, and Rust package.
- Release assets are built by the tagged GitHub Actions workflow for Windows x64 and macOS x64/ARM64. The workflow derives installer names and release notes from the tag.
- Rollback: keep release 1.0.0 and its assets intact. If 1.0.1 has a release-blocking defect, restore 1.0.0 as the latest release so 1.0.0 clients stop receiving the update, then publish a corrected forward release. Already-updated clients are not downgraded automatically.
