# Ravenai Desktop 1.0.3

- Tag: `v1.0.3`.
- User-facing UI/UX redesign aligned with `ravenaiworld.org` (`0.2.27-custom-20261203-user-ux-6658b473c`):
  - **Sidebar**: Added a compact 2-button top credit bar (`购买额度` + `兑换额度`), reordered sections by user frequency (`常用功能` → `创作与生态` → collapsible `渠道与检测` expanded by default and persisted to `localStorage` → `支持与账户`), and tinted navigation icons semantically in both light and dark modes.
  - **Dashboard**: Added a state-aware, dismissible 3-step Quick-Start guide (`1. 获取账户额度 → 2. 创建 API 密钥 → 3. 查看模型并接入`) for new/incomplete accounts and promoted `模型广场` in welcome quick actions.
  - **API Keys List**: Promoted `接入配置` to a clear labeled accent pill button and added compact periodic spending limit pills (`日 / 周 / 月 / 5h`) under the quota cell.
  - **Create / Edit API Key**: Replaced the dropdown group selector with a direct flat 2-column group grid organized by vendor with clear divider lines; consolidated spending limits under `额度限制` with Total + 每日 / 每星期 / 每月 (`rate_limit_30d`) + optional collapsible 5-hour rolling limit and usage readouts.
- Before publication: TypeScript (`npm run check` + `studio:typecheck`), 12 Vitest unit tests, full production Client + Studio build, 9 Playwright UI tests (covering light/dark themes, 860px minimum width & 390px narrow layout, flat vendor-divided group picker, and daily/weekly/monthly limits), and 16 Rust library tests (`cargo test --lib`) all passed.
- Rollback: retain release `v1.0.2` and its Windows x64 and macOS x64/ARM64 assets. Restore `v1.0.2` as latest if needed and verify `/api/v1/desktop-release` after cache expiry.
