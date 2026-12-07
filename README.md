# claude-bandbar

The Claude Code desktop app draws each mod's row above the prompt on its own line, so
`bi-dash`, `workers`, `tasklist` and `sysmon` stack as four separate buttons. `band-bar`
draws **one row with all four buttons** and leaves each mod's info line (`Tasks · 2 running`,
`CPU … RAM …`) under it.

Each button runs the slash command of its mod: `/dash`, `/workers`, `/tasklist`, `/sysmon`.

## How it works

- `band-bar` registers a hidden `/bandbar` command. While it exists, the four mods hide their own
  buttons and draw only their info lines; without `band-bar` they draw their buttons as before.
- An `AbovePromptList` hook puts the button row first.

## Install

```bash
claude plugin marketplace add https://github.com/verzth/claude-bandbar.git
claude plugin install band-bar@claude-bandbar --scope user
```

Needs these mods at their latest versions: `bi-dash` 0.7.2, `workers` 0.8.2, `tasklist` 0.7.4,
`sysmon` 0.2.1. A button whose mod is not installed reports that its command is unknown.

## Known limits

- The buttons show no counts (`Tasks 3`); the counts stay in the info lines.
- A press prints the command's one-line confirmation in the transcript.

MIT
