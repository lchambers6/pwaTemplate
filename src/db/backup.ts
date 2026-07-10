import { db } from './db'

// Backup covers every Dexie table automatically — no changes needed here when
// you add tables to db.ts.

/** Serialize all on-device data to a JSON string (for backup/export). */
export async function exportData(): Promise<string> {
  const tables: Record<string, unknown[]> = {}
  for (const table of db.tables) {
    tables[table.name] = await table.toArray()
  }
  return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), tables }, null, 2)
}

/** Replace all data with the contents of an exported JSON string. */
export async function importData(json: string): Promise<void> {
  const data = JSON.parse(json) as { tables?: Record<string, unknown[]> }
  if (!data.tables || typeof data.tables !== 'object') throw new Error('Not a valid backup file')
  await db.transaction('rw', db.tables, async () => {
    for (const table of db.tables) {
      await table.clear()
      const rows = data.tables?.[table.name]
      if (Array.isArray(rows)) await table.bulkPut(rows as never[])
    }
  })
}

/** Wipe all data on this device. */
export async function clearAllData(): Promise<void> {
  await db.transaction('rw', db.tables, async () => {
    for (const table of db.tables) {
      await table.clear()
    }
  })
}
