# Ravenai Desktop 1.0.1

- Baseline: Ravenai Desktop 1.0.0, published November 26, 2026.
- Change: remove the personal invitation rebate tab, its API request, and obsolete test fixture. Profile and subscription workflows remain.
- Version: 1.0.1 across the desktop package, Tauri configuration, and Rust package.
- Release assets are built by the tagged GitHub Actions workflow for Windows x64 and macOS x64/ARM64. The workflow derives installer names and release notes from the tag.
- Rollback: keep release 1.0.0 and its assets intact. If 1.0.1 has a release-blocking defect, restore 1.0.0 as the latest release so 1.0.0 clients stop receiving the update, then publish a corrected forward release. Already-updated clients are not downgraded automatically.

## Published and verified

- Release tag `v1.0.1` resolves to `066a41043d173c0dda23acb6370d4522572f8a53`.
- GitHub Actions run `46329105454` passed all three platform builds and publishing. Published at `2026-11-30T00:39:20Z` (November 29, 2026, 16:39 PST).
- Website `/api/v1/desktop-release` and the visible `/download` page return 1.0.1. All three platform tabs point to matching 1.0.1 release assets.
- Downloaded all three published installers and matched their complete SHA256 values against both GitHub asset metadata and `SHA256SUMS.txt`.
- Extracted the published Windows NSIS payload without installing it into the user's account. Both PE version fields and its bundled source report 1.0.1. Its bundled account source contains no personal rebate API or screen.
- Ran the extracted published Windows application with `--verify-install` in a hidden, isolated, unauthenticated WebView2 session. It passed, rendered the real login frontend, and reached the deployed website. The user's installed application, browser sessions, and credentials were not touched.
- Local checks: TypeScript, 12 unit tests, 16 Rust tests, frontend production build, Windows NSIS build, and 26 browser UI tests passed. Two opt-in live-service UI tests were skipped. macOS native runtime execution was not performed locally; both macOS builds passed in CI and their released bytes were checked.
- Local evidence: `qa-results/release-1.0.1/` (published assets, extracted source/payload, native verification) and `qa-results/report.json` (browser acceptance). The website release receipt is recorded separately under `work/sub2api-v0226-upgrade-20261128/affiliate-disable-20261129/affiliate-disable-d47a489c3-release-r3/`.

## Published SHA256

```text
836457670d9c122b4879e05e4fa6074589cc1e1e905b0bffa2890c743104258b  Ravenai_1.0.1_aarch64.dmg
b4e7d8fdbf42aa7d46c1cdfd30b906926b0e1ba8ed4039e681603c8df7246b89  Ravenai_1.0.1_x64.dmg
be93428c839087059f747b5c011e7c79404b4360d50a3841a751ed2eb191ed20  Ravenai_1.0.1_x64-setup.exe
```
