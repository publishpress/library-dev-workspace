# Changelog

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

[2.1.11] - 17 Dec, 2026

- Fixed: `check:release` treats a version as already on wordpress.org only when the SVN tag exists. A trunk Stable tag update publishes the versioned ZIP before that tag, and that ZIP was blocking `deploy-wp-org`.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.11`.

[2.1.10] - 7 Dec, 2026

- Added: `.agents/skills/release-plugin` and `.cursor/skills/release-plugin` for a headless plugin release.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.10`.

[2.1.9] - 7 Dec, 2026

- Added: `composer release -- --help --json` lists the headless loop. `status` and `run` JSON include `next.command`.
- Fixed: `start` and `complete` return exit code 10 when the runner stops on a gate.
- Changed: `composer release` runs the container check and the runner as one command, so runner help stays on stdout.
- Changed: The CLI chains auto steps and ignores the UI auto-run toggle. `--no-auto-run` runs one auto step.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.9`.

[2.1.8] - 3 Dec, 2026

- Fixed: The Weblate access check lowercases the API host with `tr`, so macOS Bash 3.2 and Bash 4+ both accept the script.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.8`.

[2.1.7] - 27 Nov, 2026

- Changed: `publishpress/translations` is required from `^1.9` (v1.9.0, npm `@publishpress/potomatic`).
- Changed: `publishpress/translations` lock is v1.9.0.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.7`.
- Changed: `test/fake-plugin` lock refreshed for the new potomatic chmod paths.
- Added: GitHub Actions posts dependency advisories for this repository to the infra dashboard.

[2.1.6] - 20 Nov, 2026

- Changed: `publishpress/translations` lock is v1.8.2. The constraint stays `^1.8`.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.6`.

[2.1.5] - 20 Nov, 2026

- Changed: `publishpress/translations` lock is v1.8.1. The constraint stays `^1.8`.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.5`.

[2.1.4] - 19 Nov, 2026

- Changed: `publishpress/translations` is required from `^1.8` (v1.8.0) instead of `^1.7`.
- Changed: Install and update mark both `potomatic` and `potomatic.js` executable.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.4`.

[2.1.3] - 19 Nov, 2026

- Changed: `publishpress/translations` is required from `^1.7` (v1.7.0) instead of `^1.4`.
- Fixed: `composer config:phpcs` runs `scripts/config-phpcs-installed-paths.sh` in this repository. Plugins still use the copy under `vendor/publishpress/dev-workspace`.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.3`.

[2.1.2] - 18 Nov, 2026

- Fixed: Weblate translate commands stop when `CF_ACCESS_CLIENT_ID` or `CF_ACCESS_CLIENT_SECRET` is missing for weblate.publishpress.com.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.2`.

[2.1.1] - 16 Nov, 2026

- Fixed: `check-release`, `check-wporg`, and `plugin-bump-version` accept the version constant in root `includes.php`.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.1`.

[2.1.0] - 12 Nov, 2026

- Fixed: Keep duplicate version-constant diagnostics compatible with PHP 7.4.
- Fixed: Respect project PHPCS ruleset paths instead of always scanning the current directory.
- Added: `PP_SKIP_RELEASE_CHECK=1` explicitly skips the release gate for unpublished CI artifact builds, #39.
- Changed: Unstable release presets omit translation work and the stable release gate; stable presets retain those steps.
- Changed: Change the layout of the release runner UI to make it more readable.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.1.0`.

[2.0.4] - 23 Oct, 2026

- Changed: `publishpress/publishpress-phpcs-standards` is required from `^1.2` instead of `dev-development`.
- Changed: Composer lock updates for dependency upgrades.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.0.4`.

[2.0.3] - 23 Oct, 2026

- Added: `composer dev:shell` shows changelog entries since the last dev-workspace version used in this plugin.
- Added: `composer check:min-php` verifies the minimum PHP version (default 8.2, override with `--version=X.Y` or `PP_MIN_PHP_VERSION`) in readme.txt `Requires PHP`, the main plugin file header and guard (`version_compare(phpversion()|PHP_VERSION, ...)` or `PHP_VERSION_ID`), and composer.json `require.php`.
- Changed: `composer check:php` and `check:release` run `check:min-php` and fail when the minimum PHP version is not declared and enforced everywhere.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.0.3`.

[2.0.2] - 23 Oct, 2026

- Changed: `composer check:php` runs simple checks (main plugin file) for PHP 7.4, 8.0, and 8.1, and full checks for 8.2–8.5. `check:php-7.4`, `check:php-8.0`, and `check:php-8.1` use `--simple-versions`.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.0.2`.

[2.0.1] - 22 Oct, 2026

- Fixed: Commands from Composer path-repository symlinks run from the mounted dev-workspace package inside terminal containers.
- Fixed: The fake-plugin fixture defines its version constant and stable tag so `composer build` passes.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.0.1`.

[2.0.0] - 22 Oct, 2026

- Added: Beta `composer release` opens a local release-runner web UI to guide plugin releases, with resumable state, optional localization, quality gates, and CLI control.
- Changed: `composer deploy` is replaced by `composer release`.
- Added: `extra.test-suites` lets the release runner execute configured `composer test:<suite>` checks.
- Changed: Terminal containers now use Bash as `devuser`, with persistent Bash history and cache mounts under `/home/devuser`.
- Changed: `check:longpath` scans packed trees with the package longpath script.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `2.0.0`.

[1.8.19] - 15 Oct, 2026

- Changed: `publishpress/publishpress-phpcs-standards` is required from `dev-development`, so `composer lint:phpcs` runs the new PublishPress sniffs below.
- Added: `PublishPressStandards.Security.RequireDirectAccessGuard` requires `if (!defined('ABSPATH')) exit;` after `declare`, `namespace`, and `use`.
- Added: `PublishPressStandards.Composer.RequirePluginExtra` warns when `composer.json` `extra` metadata required by dev-workspace is missing or empty.
- Added: `PublishPressStandards.Files.RequireGitAttributes` requires a plugin-root `.gitattributes` and `export-ignore` for common dev paths that exist in the repository.
- Added: `PublishPressStandards.Libraries.DisallowDirectAutoload` requires `publishpress/*/lib/include.php` instead of `autoload.php` when loading bundled PublishPress libraries.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.19`.

[1.8.18] - 09 Oct, 2026

- Changed: `check-release`, `check-wporg`, and `plugin-bump-version` also accept the version constant in `autoload.php` or under `src/` (`src/constants.php`, `src/defines.php`, `src/includes.php`, `src/autoload.php`), still requiring exactly one definition.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.18`.

[1.8.17] - 07 Oct, 2026

- Fixed: `composer info:versions` inside the dev-workspace terminal finds `dependency-versions.sh` when `vendor/publishpress/dev-workspace` is a Composer path symlink. Docker mounts the real package at `/opt/dev-workspace` instead of over that symlink.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.17`.

[1.8.16] - 06 Oct, 2026

- Fixed: Docker test runs leave an already-installed WordPress database in place, keep the WP-CLI setup container running, and wait until `prepare-wp.sh` finishes before Codeception starts, so `wp db reset` no longer races the WPLoader bootstrap.
- Fixed: Commands inside the dev-workspace terminal, including `composer translate:pot`, resolve the plugin checkout at `/project` when `.env` stores the host `REPO_ROOT` for Docker Compose. The container no longer writes that `/project` path back into `.env`.

[1.8.14] - 03 Sep, 2026

- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.14`.

[1.8.13] - 02 Sep, 2026

- Changed: `check-release`, `check-wporg`, and `plugin-bump-version` locate the version constant in the main plugin file or `defines.php`, `constants.php`, or `include.php` at the plugin root, requiring exactly one definition.
- Fixed: Version constant extraction in the dev-workspace terminal (BusyBox sed) so defines in `defines.php` are detected during `check:release`.

[1.8.12] - 01 Sep, 2026

- Changed: WordPress test image updated from 6.9 to 7.1 (`publishpress/dev-workspace-wordpress:wordpress-7.1-php-8.5`) in `docker/compose.yaml`, `README.md`, and `test/fake-plugin/.env.example`.

[1.8.11] - 28 Aug, 2026

- Fixed: Fix missed argument issue on lint:phpcs.

[1.8.10] - 27 Aug, 2026

- Changed: Bare `composer lint:phpcs` vendor fallback scans PHP files only and excludes `dev-workspace-cache/` and `dist/`, substantially reducing WordPress.org plugin-review scan time and memory use.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.10`.

[1.8.9] - 27 Aug, 2026

- Changed: `composer lint:phpcs` labels both passes and displays PHPCS progress for each scan, including the vendor ruleset fallback, so long WordPress.org plugin-review runs remain visibly active.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.9`.

[1.8.8] - 27 Aug, 2026

- Fixed: `composer translate:pot` scans nested `dist/` asset directories while continuing to exclude packaged plugin output (Issue #26).
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.8`.

[1.8.7] - 27 Aug, 2026

- Fixed: Bare `composer lint:phpcs` calls now scan the project root during the vendor org-review fallback instead of failing because no path was supplied.
- Fixed: Plugin version readers and setters preserve semantic-version prerelease suffixes and build metadata, including compact identifiers such as `-beta1`.
- Fixed: Shell scripts use LF line endings to prevent invalid `bash\r` shebangs on Windows and WSL.
- Added: GitHub Actions CI runs PHP and shell regression tests for pull requests and changes to `development`.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.7`.

[1.8.6] - 26 Aug, 2026

- Fixed: `composer set:version` now writes the plugin header, version constant, optional `package.json` version, and (stable only) readme Stable tag instead of exiting after validation. It does not add a Composer `version` field.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.6`.

[1.8.5] - 12 Aug, 2026

- Fixed: `check:release` accepts Keep a Changelog headings (`## [x.y.z]`) as well as bare `[x.y.z]` lines.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.5`.

[1.8.4] - 12 Aug, 2026

- Changed: `composer build` / `composer build:all` run `check:release-if-stable` on the project root only (before packing); no longer check the dist folder after packing.
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.4`.
- Added: `.cursor/skills/release-dev-workspace` — predictable release workflow for this package (changelog, compose version, tag, GitHub release).

[1.8.3] - 12 Aug, 2026

- Changed: `check-release.sh` accepts an optional `PATH` (any plugin-like folder; default project root) and optional `VERSION`.
- Changed: `composer build` / `composer build:all` run `check:release-if-stable` on the project root before packing, then again on `dist/${PP_PLUGIN_FOLDER}` after packing.
- Changed: `CHANGELOG.md` and `package.json` checks are skipped when those files are absent (so dist folders without them still pass).
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.3`.
- Fixed: Terminal container bind-mounts the real `dev-workspace` path so Composer `path` repository symlinks work inside Docker.

[1.8.2] - 12 Aug, 2026

- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.2`.
- Fixed: Re-release so Packagist consumers receive the compose version bump that landed after tag `1.8.1` was first published (Packagist still served the earlier `1.8.1` commit).

[1.8.1] - 12 Aug, 2026

- Changed: `check-release.sh` and `check-wporg.sh` use the same output helpers as the pack/build scripts (`echo-command-header`, `echo-step`, `echo-success`, `echo-error`, separators, runtime, and success/failure footer).
- Changed: Builder/terminal `DEV_WORKSPACE_VERSION` in `docker/compose.yaml` updated to `1.8.1`.

[1.8.0] - 12 Aug, 2026

- Added: `composer check:release` — pre-release gate for stable version consistency (plugin header, version constant, Stable tag, CHANGELOG, dist ZIP/dir) and fails if the version is already published on wordpress.org when the plugin is hosted there. `package.json` is optional; when it defines `version`, that value must match.
- Added: `composer check:wporg` — post-release verification of the live wordpress.org ZIP, checksums, plugin page, and update-check API (Protect the Shire cooldown reported as WARN).
- Added: `composer check:release-if-stable` — same as `check:release` but skips non-stable (beta/rc/alpha) versions.
- Changed: `composer build` and `composer build:all` run `check:release-if-stable` after packing so stable release packages cannot ship with mismatched version metadata.

[1.7.0] - 31 Jul, 2026

- Changed: Plugin Check PHPCS rules now ship in `publishpress/publishpress-phpcs-standards` instead of `wordpress/plugin-check`. composer config:plugin-check` no longer merges a custom Composer repository into consuming plugins.
- Removed: `wordpress/plugin-check` Composer dependency and inline package repository definition.
- Removed: `templates/composer.plugin-check.json.dist` and `packages/wordpress-plugin-check.json`.

[1.6.1] - 29 Jul, 2026

- Fixed: `lint-phpcs.sh` always runs the org-review pass even when the VIP pass reports violations.

[1.6.0] - 29 Jul, 2026

- Added: `composer lint:phpcs` now runs a second pass with WordPress.org org-review rules (Plugin Check PHPCS).
- Added: `composer config:plugin-check` for one-time Plugin Check setup in consuming plugins.
- Added: `wordpress/plugin-check` as a Composer dependency (PHPCS assets only; installed to `vendor/wordpress/plugin-check/`).
- Added: `phpcs-rulesets/.phpcs-plugin-review.xml.dist` template for per-plugin org-review scan paths.
- Added: `templates/composer.plugin-check.json.dist` for the Plugin Check Composer repository and installer path.
- Added: `templates/github-workflows/plugin-check.yml.dist` for manual full Plugin Check on GitHub.

[1.5.0] - 15 Jun, 2026

- Added: Add PHPMD commands: `lint:phpmd`, `lint:phpmd:ci`, `lint:phpmd:text`.

[1.4.7] - 04 Jun, 2026

- Fixed: `install-node-deps.sh` now skips execution if neither Yarn nor npm are available.

[1.4.6] - 04 Jun, 2026

- Fixed: Updated the `fix:cs` command to remove the hardcoded `.` directory, enabling support for custom configuration files.

[1.4.5] - 04 Jun, 2026

- Added: Generic `install-node-deps.sh` (Yarn preferred, then npm) for dev-workspace `package.json` dependencies; exposed as `composer install:node-deps`.
- Changed: JSON translation generation uses `@connectedcars/po2json` from dev-workspace (Jed `locale_data` format for WordPress), with `extra.plugin-lang-domain` as the text domain. Plugins no longer need their own `package.json` for po2json.

[1.4.4] - 04 Jun, 2026

- Fixed: `composer install` no longer requires Docker in CI; `config:phpcs` runs on the host again instead of via `run.sh`.

[1.4.3] - 02 Jun, 2026

- Fixed: The `composer check:php` command now respects the `.phpcs-php-compatibility.xml` file and no longer runs full checks against `./` by default.

[1.4.2] - 21 May, 2026

- Changed: Refactored the `check:php` command to delegate multiple version checks to a new `check-php.sh` script, eliminating the need to create a new container for each test and improving efficiency.

[1.4.1] - 15 May, 2026

- Fixed: Corrected `/root/.composer` volume mounts to ensure GitHub token and cache data are properly persisted.

[1.4.0] - 14 May, 2026

- Added: Introduced `translate:upload-pot` composer command for seamlessly uploading the POT file to Weblate (PR #20).
- Added: Introduced the script `scripts/plugin-lang-domain.sh` for extracting the `extra.lang-domain` data from the plugin's `composer.json` file.
- Fixed: Resolved issues with the composer `fix:deps` command to ensure it works reliably (PR #19).
- Fixed: Fixed JSON, MO, and PHP translation file generation for plugins when LANG_DOMAIN is different from PLUGIN_SLUG, using `extra.lang-domain` for naming the translation files.

[1.3.14] - 08 May, 2026

- Fixed: Corrected issues with JSON translation file generation.
- Changed: Improved error handling for translation file generation by checking for empty output files.
- Changed: Added file size information to the output for generated JSON, MO, and PHP translation files.

[1.3.13] - 08 May, 2026

- Changed: Removed translate:audit calls from other translate commands to prevent redundant execution and save time.

[1.3.12] - 07 May, 2026

- Fixed: Resolved an error that occurred when running the "test" command without any arguments.

[1.3.11] - 07 May, 2026

- Enhanced: Server and test scripts now validate required environment variables and reliably ensure the Docker test stack runs for all tests except Unit tests.
- Added: Error handling for missing environment variables in server.sh script.
- Changed: Updated service start to wait for health checks before proceeding with test execution.

[1.3.10] - 07 May, 2026

- Fixed: Corrected JSON language file generation by updating the po2json output argument.

[1.3.9] - 06 May, 2026

- Fixed: Local sync now correctly monitors the lib and vendor directories, ensuring all changes are detected and synced without omissions.

[1.3.8] - 06 May, 2026

- Fixed: Ensured consistent project path resolution both inside and outside the dev-workspace container, allowing reliable path handling in rsync filter files.

[1.3.7] - 06 May, 2026

- Changed: Introduced a custom `.zshrc` that overrides the container image’s default, and enables plugins to provide their own `.zshrc` in the project root for automatic loading in the development shell.

[1.3.6] - 05 May, 2026

- Added: Included `.env` file for environment variable configuration in test services within the docker-compose configuration.
- Changed: Adjusted plugin volume paths in test services to enhance flexibility.
- Changed: Modified the command for the `wp_test` service in docker-compose to reflect a plugin-free setup.

[1.3.5] - 05 May, 2026

- Changed: Moved PHPCS installed paths configuration into its own script to reduce clutter and improve output clarity.
- Fixed: Resolved unbound variable error for WP_ADMIN_USER in server.sh.

[1.3.4] - 05 May, 2026

- Fixed: Ensured that plugin-metadata-github-output.sh is executed within the dev-workspace environment for proper operation.

[1.3.3] - 04 May, 2026

- Fixed: Resolved "unbound variable" error for GITHUB_OUTPUT.
- Changed: The script plugin-metadata-github-output.sh now provides a clear error message when executed outside a GitHub Actions workflow.

[1.3.2] - 04 May, 2026

- Fixed: Restored the missing "deploy:metadata-github-output" composer script to output project metadata for GitHub workflows.

[1.3.1] - 01 April, 2026

- Fixed: Corrected the reference to the translations library.

[1.3.0] - 01 April, 2026

- Added: Upgraded the translator library and introduced the `composer translate:audit` and `composer translate:audit-report` commands for comprehensive language translation auditing.

[1.2.2] - 30 April, 2026

- Changed: No longer require `OPENAI_API_KEY`, `WEBLATE_API_TOKEN`, and `WEBLATE_API_URL` as mandatory environment variables.

[1.2.1] - 30 April, 2026

- Changed: Renamed `env-init.sh` to `env-bootstrap.sh` for clearer script purpose and consistency.
- Changed: Now requires both `LANG_LOCALES` and `PLUGIN_NAME` to be set in the `.env` file.
- Changed: Added missing help instructions for available commands to improve usability.
- Changed: Output formatting for all commands has been standardized for clarity and consistency.

[1.2.0] - 29 April, 2026

- Added: New script `plugin-metadata-github-output.sh` to extract plugin metadata from the Composer file and export it for use as GitHub Actions outputs.
- Added: Introduced dedicated scripts for generating `.mo`, `.php`, and `.pot` files: `translate-mo.sh`, `translate-php.sh`, and `translate-pot.sh`.
- Changed: Renamed `lang-make-json.sh` to `translate-json.sh` for clarity.
- Changed: Streamlined and clarified the builder script header output.
- Changed: Refactored compiled file generation to process each language individually, with improved progress feedback and early exit if any file is missing or an error occurs.
- Fixed: Resolved inconsistent generation of compiled files—ensuring all `.php`, `.json`, and `.mo` files are reliably created.

[1.1.9] - 22 April, 2026

- Added: Introduced the `translate:repair` command in composer.json to automatically fix pluralization issues in translation files.

[1.1.8] - 17 April, 2026

- Fixed: Ensure the `.gitconfig` cache path is always a regular file during cache init, preventing Docker Desktop/WSL bind-mount errors ("not a directory" for `/root/.gitconfig`).
- Fixed: Normalize git config cache paths for legacy and current mounts.
- Fixed: Enforce LF line endings for shell scripts on Windows by adding a `.gitattributes` rule.
- Fixed: Source `env-init.sh` in `lang-make-json.sh` and `translate-locales.sh` to ensure `LANG_LOCALES` is properly set before execution.
- Changed: Export `DEFAULT_LANG_LOCALES` from `env-init.sh` and refactor `LANG_LOCALES` handling in `translate-locales.sh` for improved consistency.
- Changed: Update script commands in `composer.json` to use `bash` for execution and remove unused Codeception module.
- Changed: Make `spaces-to-csv.sh` and `translate-locales.sh` executable.
- Added: Document GitHub authentication setup in README, including personal access token creation and Composer configuration to avoid API rate limits.

[1.1.7] - 15 April, 2026

- Changed: Updated the default post-build rsync filters to exclude all `.env*` files.
- Changed: Unified and improved the `.env.example` template in the `test/fake-plugin` directory for consistency.

[1.1.6] - 14 April, 2026

- Added: Introduced the `translate:audit` command, leveraging `wp i18n audit` to identify issues in translation files.
- Changed: Updated `composer.json` to set the minimum stability to `dev`.
- Changed: Updated the `translate` command to automatically run `translate:compile` at the end.
- Changed: The `translate` command now uses all default languages automatically, removing the need to specify the LANG_LOCALES argument.
- Changed: JSON translation generation can now be enabled by setting the GENERATE_TRANSLATION_JSON environment variable.

[1.1.5] - 08 April, 2026

- Fixed: Added an environment variable to control JSON translation generation; it is now disabled by default.

[1.1.4] - 07 April, 2026

- Changed: Display the destination path in the output of the local-sync.sh script.

[1.1.3] - 03 April, 2026

- Fixed: Docker service ports (db_test, mailhog) are now configurable via environment variables (`DB_TESTS_PORT`, `MAILHOG_WEB_PORT`, `MAILHOG_SMTP_PORT`) with backward-compatible defaults.
- Fixed: All `docker compose` commands now explicitly pass `--env-file` to ensure the plugin's `.env` is always used for variable interpolation.
- Fixed: Replaced individual file bind mounts for mu-plugins and ray.php with file copies into the cache directory, fixing "mountpoint outside of rootfs" errors on Docker Desktop for Mac with virtiofs.
- Added: Integration and unit test scaffolding for the fake-plugin test project.

[1.1.2] - 03 April, 2026

- Fixed: Enhanced management of mounted files and directories to avoid write errors affecting the global git configuration and zsh history files.

[1.1.1] - 03 April, 2026

- Fixed: Updated composer.json to set the PHP_CodeSniffer config path to the vendor directory and refreshed composer.lock to update the content hash.

[1.1.0] - 02 April, 2026

- Changed: Added all essential dependencies and libraries.

[1.0.1] - 02 April, 2026

- Fixed: Fix cache path for NPM, Composer and ZSH history in the dev shell.

[1.0.0] - 01 April, 2026

First release
