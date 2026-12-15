import { useEffect, useState } from 'react'

export type AppStatus =
  | 'wishlist'
  | 'applied'
  | 'screening'
  | 'interview'
  | 'offer'
  | 'rejected'
  | 'ghosted'

export type Application = {
  id: string
  company: string
  role: string
  url: string
  status: AppStatus
  note: string
  createdAt: string
  updatedAt: string
}

const KEY = 'berlin-job-hunter-applications-v1'

const empty: Application[] = []

function load(): Application[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    return JSON.parse(raw) as Application[]
  } catch {
    return empty
  }
}

export function useApplications() {
  const [items, setItems] = useState<Application[]>(() => load())

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  function add(input: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString()
    setItems((prev) => [
      {
        ...input,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
      },
      ...prev,
    ])
  }

  function updateStatus(id: string, status: AppStatus) {
    const now = new Date().toISOString()
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status, updatedAt: now } : item,
      ),
    )
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return { items, add, updateStatus, remove }
}

export const statusLabel: Record<AppStatus, string> = {
  wishlist: '想投',
  applied: '已投',
  screening: 'HR沟通',
  interview: '面试中',
  offer: 'Offer',
  rejected: '拒绝',
  ghosted: '无回复',
}

export const statusOrder: AppStatus[] = [
  'wishlist',
  'applied',
  'screening',
  'interview',
  'offer',
  'rejected',
  'ghosted',
]
