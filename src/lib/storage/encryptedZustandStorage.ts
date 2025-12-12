import type {StateStorage} from 'zustand/middleware';

import {decryptString, encryptString} from '@/lib/crypto/encryption';
import {kvDel, kvGet, kvSet} from '@/lib/storage/kv';

type EncryptedStorageOptions = {
  passphrase: string;
};

export function createEncryptedStateStorage({passphrase}: EncryptedStorageOptions): StateStorage {
  return {
    getItem: async (name) => {
      const value = await kvGet(name);
      if (value == null) return null;

      return decryptString(value, passphrase);
    },
    setItem: async (name, value) => {
      const encrypted = await encryptString(value, passphrase);
      await kvSet(name, encrypted);
    },
    removeItem: async (name) => {
      await kvDel(name);
    },
  };
}
