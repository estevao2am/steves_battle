import { asyncStorage } from '../implementations/AsyncStorage'
import { MMKVStorage } from '../implementations/MMKVStorage'

export interface Storage {
    getItem: <T = unknown>(key: string) => Promise<T | null>
    setItem: <T>(key: string, value: T) => Promise<void>
    removeItem: (key: string) => Promise<void>
}

// 🔹 Fallback temporário para evitar erros antes da inicialização
export const NullStorage: Storage = {
    getItem: async () => null,
    setItem: async () => {},
    removeItem: async () => {},
}

export let storage: Storage = NullStorage

export function initializeStorage(storeImpl: Storage) {
    storage = storeImpl
}
