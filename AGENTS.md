# Repo rules

Small code. Clear names. Less work tomorrow.
Lazy = efficient.

- Read README and relevant docs first. Check existing code before adding code.
- Use existing checkout. Keep other people's changes safe.
- Solve today's task. Smallest working change wins.
- Reuse what exists. Add dependency only when it saves real work.
- Keep functions simple. Skip clever tricks and layers with no job.
- Automate repeated work when automation costs less than repetition.
- Handle errors clearly. Fix cause. Keep useful checks.
- Run relevant tests when code changes. Report what ran and what failed.
- No test command yet? Say so. Never claim unrun checks passed.
- Record every change in CHANGELOG.md under Unreleased. Include docs and setup changes.
- Keep docs/ current when game rules, library use, or important code changes.
- Write docs in English. Short words. Short sentences. Real facts.
- Explain why when code alone cannot. No comments that repeat code.
- Never commit secrets or generated clutter.

## Project context

Перед выполнением новых задач прочитай docs/PROJECT_CONTEXT.md. Используй его
как базовый контекст проекта. Изучай только те участки исходного кода, которые
необходимы для текущей задачи. Не перечитывай весь репозиторий без
необходимости. При изменении архитектуры или функционала актуализируй
документацию.

## AtlasRAGE

- Target game is Bee Swarm Simulator on Roblox.
- Read docs/game.md first for game rules, names, and mechanics.
- Check docs/code.md and main.lua for what the script does.
- loader.lua fetches atlas1.2.lua (the legit build) from GitHub. Local edits need separate testing.
- No test command yet. Report in-game checks only when run.

- Keep both scripts in reference/ unchanged. Read it for comparison only.
- Work on Atlas 1.2 in atlas1.2.lua. Keep loader changes separate.
