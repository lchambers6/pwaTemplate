import Dexie, { type Table } from 'dexie'
import type { Setting } from './types'

/**
 * The on-device database (IndexedDB via Dexie).
 *
 * To add a table: declare it below, add its schema to `stores({...})`, and add
 * its row type to `types.ts`. If the app has shipped, bump the version number
 * and chain a new `.version(n).stores({...})` instead of editing version 1 —
 * see https://dexie.org/docs/Tutorial/Design#database-versioning
 */
export class AppDB extends Dexie {
  settings!: Table<Setting, string>

  constructor() {
    super('app-db') // TODO: rename per app (this names the IndexedDB database)
    this.version(1).stores({
      settings: 'key',
    })
  }
}

export const db = new AppDB()
