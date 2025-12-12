import Dexie, {type Table} from 'dexie';

type KVRow = {
  key: string;
  value: string;
};

class NoafKVDatabase extends Dexie {
  kv!: Table<KVRow, string>;

  constructor() {
    super('noaf_kv');
    this.version(1).stores({
      kv: '&key',
    });
  }
}

const db = typeof indexedDB === 'undefined' ? null : new NoafKVDatabase();

function hasLocalStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export async function kvGet(key: string): Promise<string | null> {
  if (db) {
    try {
      const row = await db.kv.get(key);
      return row?.value ?? null;
    } catch {
      // Fall through.
    }
  }

  if (hasLocalStorage()) return window.localStorage.getItem(key);
  return null;
}

export async function kvSet(key: string, value: string): Promise<void> {
  if (db) {
    try {
      await db.kv.put({key, value});
      return;
    } catch {
      // Fall through.
    }
  }

  if (hasLocalStorage()) window.localStorage.setItem(key, value);
}

export async function kvDel(key: string): Promise<void> {
  if (db) {
    try {
      await db.kv.delete(key);
      return;
    } catch {
      // Fall through.
    }
  }

  if (hasLocalStorage()) window.localStorage.removeItem(key);
}
