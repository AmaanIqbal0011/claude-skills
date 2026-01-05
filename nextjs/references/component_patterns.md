# Next.js Component Patterns

## Server vs Client Components Decision Tree

```
Need interactivity or browser APIs?
├─ NO  → Use Server Component (default)
│        - Fetch data directly
│        - No 'use client' needed
│        - Smaller bundle size
│
└─ YES → Use Client Component
         - Add 'use client' directive
         - Can use hooks (useState, useEffect)
         - Can handle events (onClick, onChange)
         - Access browser APIs (localStorage, window)
```

## Server Component Patterns

### Data Fetching Pattern

```tsx
// src/components/user_list.tsx
import type { User } from '@/types'

export default async function UserList() {
  // Fetch data directly in the component
  const users: User[] = await fetch('https://api.example.com/users')
    .then(res => res.json())

  return (
    <div className="space-y-4">
      {users.map(user => (
        <div key={user.id} className="rounded-lg border p-4">
          <h3 className="font-bold">{user.name}</h3>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      ))}
    </div>
  )
}
```

### Parallel Data Fetching

```tsx
// src/app/dashboard/page.tsx
async function getUsers() {
  const res = await fetch('https://api.example.com/users')
  return res.json()
}

async function getPosts() {
  const res = await fetch('https://api.example.com/posts')
  return res.json()
}

export default async function Dashboard() {
  // Fetch in parallel
  const [users, posts] = await Promise.all([
    getUsers(),
    getPosts()
  ])

  return (
    <div className="grid grid-cols-2 gap-4">
      <UserSection users={users} />
      <PostSection posts={posts} />
    </div>
  )
}
```

### Streaming with Suspense

```tsx
// src/app/page.tsx
import { Suspense } from 'react'
import UserList from '@/components/user_list'
import PostList from '@/components/post_list'

export default function Page() {
  return (
    <div className="space-y-8">
      <Suspense fallback={<LoadingSkeleton />}>
        <UserList />
      </Suspense>

      <Suspense fallback={<LoadingSkeleton />}>
        <PostList />
      </Suspense>
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-20 rounded-lg bg-gray-200" />
      <div className="h-20 rounded-lg bg-gray-200" />
    </div>
  )
}
```

## Client Component Patterns

### Form with State Management

```tsx
'use client'

import { useState, type FormEvent } from 'react'

interface FormData {
  name: string
  email: string
}

export function UserForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        // Handle success
        setFormData({ name: '', email: '' })
      }
    } catch (error) {
      console.error('Submit error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        value={formData.name}
        onChange={e => setFormData({ ...formData, name: e.target.value })}
        className="w-full rounded-md border px-4 py-2"
        placeholder="Name"
        required
      />
      <input
        type="email"
        value={formData.email}
        onChange={e => setFormData({ ...formData, email: e.target.value })}
        className="w-full rounded-md border px-4 py-2"
        placeholder="Email"
        required
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  )
}
```

### Modal with Portal

```tsx
'use client'

import { useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface ModalProps {
  trigger: ReactNode
  children: ReactNode
}

export function Modal({ trigger, children }: ModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (!isOpen) {
    return <div onClick={() => setIsOpen(true)}>{trigger}</div>
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}
```

### Infinite Scroll

```tsx
'use client'

import { useState, useEffect, useRef } from 'react'

interface Item {
  id: string
  title: string
}

export function InfiniteList() {
  const [items, setItems] = useState<Item[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const observerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loadMore = async () => {
      if (isLoading || !hasMore) return

      setIsLoading(true)
      try {
        const response = await fetch(`/api/items?page=${page}`)
        const newItems = await response.json()

        if (newItems.length === 0) {
          setHasMore(false)
        } else {
          setItems(prev => [...prev, ...newItems])
          setPage(prev => prev + 1)
        }
      } catch (error) {
        console.error('Load more error:', error)
      } finally {
        setIsLoading(false)
      }
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          loadMore()
        }
      },
      { threshold: 0.1 }
    )

    if (observerRef.current) {
      observer.observe(observerRef.current)
    }

    return () => observer.disconnect()
  }, [page, hasMore, isLoading])

  return (
    <div className="space-y-4">
      {items.map(item => (
        <div key={item.id} className="rounded-lg border p-4">
          {item.title}
        </div>
      ))}

      {hasMore && (
        <div ref={observerRef} className="py-4 text-center">
          {isLoading ? 'Loading...' : 'Load more'}
        </div>
      )}
    </div>
  )
}
```

## Composition Patterns

### Compound Component Pattern

```tsx
// src/components/accordion.tsx
'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

interface AccordionContextValue {
  openItems: Set<string>
  toggle: (id: string) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

export function Accordion({ children }: { children: ReactNode }) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    setOpenItems(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className="space-y-2">{children}</div>
    </AccordionContext.Provider>
  )
}

export function AccordionItem({
  id,
  title,
  children
}: {
  id: string
  title: string
  children: ReactNode
}) {
  const context = useContext(AccordionContext)
  if (!context) throw new Error('AccordionItem must be used within Accordion')

  const { openItems, toggle } = context
  const isOpen = openItems.has(id)

  return (
    <div className="rounded-lg border">
      <button
        onClick={() => toggle(id)}
        className="w-full px-4 py-3 text-left font-medium hover:bg-gray-50"
      >
        {title}
      </button>
      {isOpen && <div className="border-t px-4 py-3">{children}</div>}
    </div>
  )
}
```

Usage:
```tsx
<Accordion>
  <AccordionItem id="1" title="Section 1">
    Content 1
  </AccordionItem>
  <AccordionItem id="2" title="Section 2">
    Content 2
  </AccordionItem>
</Accordion>
```

## Performance Patterns

### Memoization

```tsx
'use client'

import { useMemo, useCallback } from 'react'

function ExpensiveList({ items, filter }: { items: Item[], filter: string }) {
  // Memoize expensive computation
  const filteredItems = useMemo(() => {
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    )
  }, [items, filter])

  // Memoize callback
  const handleClick = useCallback((id: string) => {
    console.log('Clicked:', id)
  }, [])

  return (
    <div>
      {filteredItems.map(item => (
        <div key={item.id} onClick={() => handleClick(item.id)}>
          {item.name}
        </div>
      ))}
    </div>
  )
}
```

### Lazy Loading Components

```tsx
'use client'

import dynamic from 'next/dynamic'

// Lazy load heavy component
const HeavyChart = dynamic(() => import('@/components/heavy_chart'), {
  loading: () => <div>Loading chart...</div>,
  ssr: false // Disable SSR if component uses browser-only APIs
})

export function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <HeavyChart data={data} />
    </div>
  )
}
```
