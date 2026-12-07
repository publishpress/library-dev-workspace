---
name: release-plugin
description: >-
  Runs a PublishPress plugin release with the dev-workspace release runner
  (composer release) from the terminal, with no browser UI. Use when the user
  asks for a new release, to release a plugin, to cut a release, or to ship a
  plugin that requires publishpress/dev-workspace. Do not use for an alpha,
  beta, rc, or pre-release. Do not use to release the publishpress/dev-workspace
  package itself.
---

# Release a plugin

Drive `composer release` from the plugin root. The runner writes one JSON object to stdout. Step logs go to stderr.

## Use this skill

All three must be true:

1. The user asked for a new release, or to continue the current one.
2. The git root is a plugin. It is not `publishpress/library-dev-workspace`.
3. `composer.json` `require` or `require-dev` lists `publishpress/dev-workspace`.

If the repo is the dev-workspace library, use the `release-dev-workspace` skill.

If the version is alpha, beta, or rc, use the `unstable-plugin-release` skill. Do not start this runner for those versions.

If the package is missing, stop. Say this repo has no release runner.

## Do not

- Do not run `composer release` with no arguments. That process serves the browser UI and blocks.
- Do not pass `composer --quiet`. Quiet mode drops the JSON.
- Do not run the command inside the dev-workspace container. Run it on the host, in the plugin root.
- Do not `reset`, `new`, or confirm a step whose `publish` field is true unless the user says yes in this conversation.

## Loop

1. Run `composer release -- status --json`.
2. Parse the JSON object on stdout.
3. If `release` is null, get a version from the user when they did not name one. Read `extra.release-presets`. If that list has more than one id, ask which preset. Then run `composer release -- start VERSION [--preset ID] --json`.
4. If `next` is null, the release is complete. Report the version and stop.
5. Find `next.stepId` in `steps`.
6. If `next.type` is `auto`, run `next.command`.
7. If `next.type` is `manual`, do the work in `next.instructions`. Then run `next.command`.
8. If `next.skipCommand` is set, the step is Localization. Ask the user to enter the phase (`next.command`) or skip it (`next.skipCommand`). Do not choose.
9. If `next.type` is `confirm`, show `next.instructions` and the step id. Wait for a yes. If that step has `publish` true, wait for an explicit yes before `next.command`.
10. Exit `0`: this call finished. Read `next` again.
11. Exit `10`: the runner is on a gate. Follow steps 7–9. Do not repeat the same command with no change.
12. Exit `1`: read `error` and the failed step note. Fix the cause. Run `next.command` once. After two failures on the same step, stop and report.

`next.command` is the full command. Run that string.

## Help

Run `composer release -- --help --json` when a command is rejected.

The package spec is `vendor/publishpress/dev-workspace/docs/dev/release-runner.md`.
