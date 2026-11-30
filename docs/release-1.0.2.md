# Ravenai Desktop 1.0.2

- Tag: `v1.0.2`, commit `3bd62956ca0e8dbdf0e55e24dbe05ab98e6e7917`.
- The top-left installed version now shows an actionable "有更新" label when a newer, unskipped version is detected. Clicking it opens the existing update drawer. Closing the banner keeps the badge; skipping the version clears its reminder. Up-to-date clients keep the plain version label.
- Existing clients must use their existing update banner or version drawer to install this release. The new badge belongs to 1.0.2 and can indicate subsequent updates.
- Before publication: production API and previous release both reported 1.0.1. TypeScript, production build, 12 unit tests, and the targeted Playwright update flow passed. Tested the available, up-to-date and skipped states, click-through after banner dismissal, and containment at the 860px supported minimum width.
- Rollback: retain release `v1.0.1` and its Windows x64 and macOS x64/ARM64 assets. Restore it as latest if necessary, then verify the public desktop release API and download page after cache expiry. Already installed 1.0.2 clients require a corrected forward release rather than an automatic downgrade.

## Released and verified

- GitHub Actions run `46334945484` passed all three builds and published `v1.0.2` at `2026-11-30T01:41:03Z`.
- At `2026-11-30T01:41:51Z`, `https://ravenaiworld.org/api/v1/desktop-release` returned 1.0.2; each operating-system tab on `https://ravenaiworld.org/download` pointed to the corresponding official installer. All three downloaded files matched the GitHub digests, the release checksum manifest, and the update API's sizes and SHA256 values.
- The released Windows installer contains the tested `client/App.tsx` (Git blob `e08a373679772c06dd25c9a4da6639a1b148d054` after line-ending normalization). Both PE version fields read 1.0.2. The extracted application started in hidden, isolated `--verify-install` mode, rendered its login frontend and reached the production service, without changing the installed client. macOS artifacts were verified by build and hash, not by a local macOS runtime.
- Evidence: `qa-results/brand-update.png`, `qa-results/release-1.0.2/entry-verified.json`, `public-download.png`, `github.json` and `native-verification.json` in the release QA directory.
