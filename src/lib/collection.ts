export function first<T>(items: T[]): T | undefined {
  return items[0]
}

export function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id)
}