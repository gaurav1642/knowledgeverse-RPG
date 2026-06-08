export function getTodayString(): string {
  return new Date().toISOString().split('T')[0]
}

export function getYesterdayString(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split('T')[0]
}

export function isConsecutiveDay(lastDate: string, today: string): boolean {
  const last = new Date(lastDate)
  const current = new Date(today)
  const diff = (current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
  return diff === 1
}

export function isSameDay(date1: string, date2: string): boolean {
  return date1 === date2
}
