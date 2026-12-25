# Working in font-files

For font requests, packages and catalog descriptions, follow the [font-onboarding checklist](.agents/skills/font-onboarding/SKILL.md). See [CONTRIBUTING.md](CONTRIBUTING.md) for licenses, examples and commands.

Run `mise run check` for local validation, or `mise run lint-workflows` and `mise run check-packages` for focused checks. Use `mise run test` for offline tests in a sparse checkout. Use the existing tasks instead of ad hoc scripts. Package verification needs a complete font checkout (see CONTRIBUTING.md).

Keep checkout selection in `scripts/inventory.ts` and legacy npm/CDN reconciliation in `scripts/reconcile.ts`. Commands own arguments and files; workflows own authorization, the reviewed tooling revision and Git transport. Do not reimplement v6 release decisions here.

Use the repository’s pinned tools. Change only the requested families. Don’t merge, publish or close issues unless asked.
