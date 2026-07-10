import { reactive } from 'vue'
import { db } from '@/db/db'

export type Theme = 'system' | 'light' | 'dark'

/** Reactive, app-wide user settings. Read `settings.x` anywhere; mutate via the setters. */
export const settings = reactive({
  theme: 'dark' as Theme,
})

function prefersDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyTheme(theme: Theme): void {
  const dark = theme === 'dark' || (theme === 'system' && prefersDark())
  document.documentElement.classList.toggle('ion-palette-dark', dark)
}

async function persist(key: string, value: unknown): Promise<void> {
  await db.settings.put({ key, value })
}

/** Load persisted settings and apply the theme. Called once at startup. */
export async function loadSettings(): Promise<void> {
  const theme = await db.settings.get('theme')
  if (theme) settings.theme = theme.value as Theme

  applyTheme(settings.theme)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (settings.theme === 'system') applyTheme('system')
  })
}

export async function setTheme(theme: Theme): Promise<void> {
  settings.theme = theme
  applyTheme(theme)
  await persist('theme', theme)
}
