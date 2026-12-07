import type { Register } from 'claude-code'

// Each button runs the slash command of the plugin that owns the pane.
const BUTTONS = [
  { key: 'bar-dash', label: 'Dashboard', command: 'dash' },
  { key: 'bar-workers', label: 'Workers', command: 'workers' },
  { key: 'bar-tasks', label: 'Tasks', command: 'tasklist' },
  { key: 'bar-system', label: 'System', command: 'sysmon' },
]

export const register: Register = on => {
  // The other mods look for this command: while it exists they leave their buttons to this row.
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'bandbar', description: 'Marker: the button row above the prompt is drawn by band-bar.', isHidden: true })
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const { Box, Button } = $.ui.resolve(e)
    return (
      <Box flexDirection="row" flexWrap="wrap" alignItems="center" columnGap={1}>
        {BUTTONS.map(b => (
          <Button
            key={b.key}
            label={b.label}
            onPress={() => {
              void $.command.run({ command: b.command, args: '' }).catch(() => undefined)
            }}
          />
        ))}
      </Box>
    )
  })

  // This row first, the plugins' info lines under it.
  on('ui.render', { component: 'AbovePromptList' }, async ($, e, next) => {
    const rows = e.props.rows
    const own = rows.filter(r => r.plugin.startsWith('band-bar'))
    const rest = rows.filter(r => !r.plugin.startsWith('band-bar'))
    return next({ ...e, props: { ...e.props, rows: [...own, ...rest] } })
  })
}
