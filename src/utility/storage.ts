export function readStorage<T>(storageKey: string): T | null {
  try {
    const value = localStorage.getItem(storageKey)

    return value ? (JSON.parse(value) as T) : null
  } catch {
    return null
  }
}

export function setStorage<T>(storageKey: string, value: T): void {
  localStorage.setItem(storageKey, JSON.stringify(value))
}

export function removeStorage(storageKey: string): void {
  localStorage.removeItem(storageKey)
}
