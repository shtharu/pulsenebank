# Repository instructions

## Product direction
The repository contains Пульс — a non-bank personal-finance application. The current product is a web interface shared across browser, Telegram Mini App, and Android WebView. Do not treat the old LIFEQUEST/Room-only description as the current product architecture.

## Current architecture
- Root `index.html` is the canonical web application source (HTML, CSS, JavaScript).
- `telegram/index.html` embeds the root web application in Telegram Mini App.
- `app/src/main/assets/index.html` is the Android WebView copy of the canonical root file. Keep it byte-for-byte synchronized with root `index.html` whenever the web app changes.
- Android host: Kotlin, WebView, JDK 17, compile/target SDK 36, min SDK 26.
- Android JavaScript bridges provide native speech recognition and backup file access.
- Backend: Supabase Auth and PostgreSQL. User financial data is stored in `public.user_data` and scoped to the authenticated user; RLS is mandatory.
- Supabase client-side code may contain only the public/publishable key. Never expose service-role keys, bot tokens, or other secrets in client files.

## Product and data rules
- Пульс is not a bank. Do not add bank credentials, pretend to have bank synchronization, or imply that the app makes payments.
- Preserve account-level data isolation. Never scope financial data only to a device, Telegram profile string, or shared local default user.
- Financial calculations must be deterministic and derived from stored user data. Do not invent missing balances or transactions.
- Preserve user-entered records during migrations, imports, and synchronization.
- When editing financial data flows, consider offline behavior, retry safety, concurrent sessions/devices, and conflict handling.
- Voice entry must show parsed transaction details for confirmation before saving.
- Do not claim end-to-end encryption: financial records currently rely on the configured Supabase/database security and transport, without a separate app-level E2EE layer.
- Keep UI aligned with the established restrained green visual direction; dark theme must not use bright white text, backgrounds, or accents.

## Canonical web file workflow
1. Make web-interface changes in root `index.html`.
2. Copy the complete resulting file to `app/src/main/assets/index.html` for Android WebView.
3. Verify both files are identical after synchronization.
4. Check the Telegram wrapper still points to the root application.
5. Search the entire `rebuild` branch for stale or duplicate flows affected by the change.

## Authentication and guest access policy

- Keep both account paths available: registered/authenticated accounts and an explicit guest account.
- Guest access is a supported product feature, not a temporary test bypass. Do not remove the guest entry point, guest account creation, guest session handling, or guest-mode UI when syncing branches.
- Guest accounts are local-only and must clearly explain that their data stays on the current device and is not cloud-synchronized. Do not silently upload guest data or merge it into another account.
- Registration and sign-in must remain available for users who want an authenticated account and cloud synchronization. Never silently turn a guest account into a registered account or attach it to a Telegram profile.
- Keep guest data isolated from authenticated account data. Never use a shared local default user for multiple people or devices.
- Before changing authentication, inspect both guest and registered startup flows. After changes, verify that each path still opens the correct account and that guest data remains local-only.
- This policy supersedes older repository notes that prohibited guest access in `rebuild`. The current product requirement is that guest access and registration coexist.

## Release and verification rules

- Update `versionName` and `versionCode` in `app/build.gradle.kts` with every app functionality, UI, or bug-fix update. Increment `versionCode` by exactly 1 and use semantic versioning for `versionName`.
- Run `:app:testDebugUnitTest` before claiming Android tests passed.
- Do not create a release APK without explicit approval.
