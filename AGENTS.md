# RPG_TG Working Notes

The project includes a local Spine node timeline editor. Use the instructions in `.codex/skills/start-spine-plugin/SKILL.md` when the user asks to start it.

## Spine Plugin Trigger

If the user says "启动spine插件", "启动 Spine 插件", "打开骨骼绑定工具", or asks to start the spine/binding editor, use the project skill:

- `.codex/skills/start-spine-plugin/SKILL.md`

The tool and collaboration rules are documented in:

- `docs/spine-plugin.md`

Do not treat this as house work. Start the dev server if needed and explain the tool's save rules, especially that new piece images must live under `src/faxian/leg/` and JSON stores `leg:` references rather than image bytes.
