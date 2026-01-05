---
name: nextjs
description: Use this skill when developing Next.js applications. Apply when working with Next.js projects, creating Next.js apps, building React components for Next.js, implementing App Router patterns, creating API routes, Server Actions, or when user mentions Next.js, TypeScript with Next.js, Tailwind CSS with Next.js, or requests features like "build a Next.js app", "create a dashboard", "add an API endpoint", or "implement server-side rendering".
---

# Next.js Development Skill

## Overview

This skill provides strict guidelines for developing Next.js applications with App Router, src-based architecture, TypeScript, and Tailwind CSS. Use these patterns to ensure consistent, production-ready Next.js code.

## Project Initialization

Always initialize Next.js projects with specific settings:

```bash
npx create-next-app@latest
```

**Required selections during setup:**
- TypeScript → Yes
- ESLint → Yes
- Tailwind CSS → Yes
- src/ directory → Yes
- App Router → Yes
- Import alias → @/*

**Never use Pages Router.** All projects must use App Router exclusively.

## Naming Conventions

Strictly follow these naming patterns:

| Item | Convention | Example |
|------|-----------|---------|
| File names | snake_case | `user_profile.tsx`, `auth_utils.ts` |
| Components & Functions | PascalCase | `UserProfile`, `getUserData()` |
| Variables | camelCase | `userName`, `isLoading` |
| Constants | UPPER_SNAKE_CASE | `MAX_USERS`, `API_BASE_URL` |
| Folders | lowercase | `components`, `lib`, `utils` |

## Directory Structure

All code must live under `src/` directory:

```
src/
├── app/                    # App Router routes only
│   ├── page.tsx           # Server Component by default
│   ├── layout.tsx
│   └── api/               # API routes
├── components/
│   ├── ui/                # Reusable UI components
│   ├── forms/             # Form components
│   └── layouts/           # Layout components
├── lib/                   # Utilities and helpers
│   ├── db.ts             # Database logic
│   ├── auth.ts           # Authentication
│   ├── api_client.ts     # API helpers
│   └── utils/            # Shared utilities
└── types/                 # Type definitions
    └── index.ts
```

**Prohibited:** No `pages/` directory. No mixing of Pages Router and App Router.

## Component Guidelines

### Server Components (Default)

Use Server Components by default. No `'use client'` directive needed:

```tsx
// src/components/user_profile.tsx
import type { User } from '@/types'

interface UserProfileProps {
  userId: string
}

export default async function UserProfile({ userId }: UserProfileProps) {
  const user = await fetchUser(userId)

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{user.name}</h1>
    </div>
  )
}
```

### Client Components

Add `'use client'` only when required (interactivity, hooks, browser APIs):

```tsx
'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  )
}
```

**When to use Client Components:**
- useState, useEffect, or other React hooks
- Event handlers (onClick, onChange)
- Browser APIs (localStorage, window)
- Third-party libraries requiring browser context

## API Routes

Use App Router API format with proper typing:

```tsx
// src/app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'
import type { User } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const users: User[] = await fetchUsers()
    return NextResponse.json(users)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newUser = await createUser(body)
    return NextResponse.json(newUser, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
```

**Key requirements:**
- Always import `NextRequest` and `NextResponse`
- Handle errors properly with appropriate status codes
- Type all data structures
- Keep business logic in `src/lib/`, not in route files

## Server Actions

Use Server Actions for mutations (forms, data updates):

```tsx
// src/app/actions.ts
'use server'

import { revalidatePath } from 'next/cache'

export async function createUser(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const email = formData.get('email') as string

    // Business logic
    await db.users.create({ name, email })

    // Revalidate after mutation
    revalidatePath('/users')

    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to create user' }
  }
}
```

**Requirements:**
- Always add `'use server'` directive
- Use only for mutations, not queries
- Handle errors and return typed results
- Call `revalidatePath()` or `revalidateTag()` after mutations
- Never expose sensitive logic or credentials

## TypeScript Rules

Enforce strict TypeScript patterns:

```typescript
// tsconfig.json must include:
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

**Requirements:**
- Never use `any` type
- All props must be typed with interfaces
- Explicit return types for functions
- Use `import type` for type-only imports
- Define shared types in `src/types/`

Example:

```tsx
import type { FC } from 'react'
import type { User } from '@/types'

interface UserCardProps {
  user: User
  onEdit: (id: string) => void
}

export const UserCard: FC<UserCardProps> = ({ user, onEdit }) => {
  return (
    <div className="rounded-lg border p-4">
      <h3>{user.name}</h3>
      <button onClick={() => onEdit(user.id)}>Edit</button>
    </div>
  )
}
```

## Type Definitions

Store all shared types in `src/types/`:

```typescript
// src/types/index.ts
export interface User {
  id: string
  name: string
  email: string
  createdAt: Date
}

export interface ApiResponse<T> {
  data: T
  error?: string
}

export type UserRole = 'admin' | 'user' | 'guest'
```

**Never define complex types inline in components.** Extract to `src/types/`.

## Styling with Tailwind CSS

Use Tailwind utility classes with these patterns:

```tsx
export default function Card() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
        Card Title
      </h2>
    </div>
  )
}
```

**Guidelines:**
- Utility-first approach (avoid `@apply` in CSS)
- Mobile-first responsive design (`sm:`, `md:`, `lg:`)
- Include dark mode variants (`dark:`)
- Group related utilities logically
- Extract repeated patterns into components, not CSS

## Utilities and Helpers

Organize utilities by responsibility in `src/lib/`:

```typescript
// src/lib/db.ts - Database operations
export async function getUsers() {
  // Database logic
}

// src/lib/auth.ts - Authentication
export async function validateSession(token: string) {
  // Auth logic
}

// src/lib/api_client.ts - API calls
export async function fetchWithAuth(url: string) {
  // API logic
}

// src/lib/utils/format.ts - Formatting utilities
export function formatDate(date: Date): string {
  return date.toLocaleDateString()
}
```

**Constants:**
```typescript
// src/lib/constants.ts
export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png'] as const
```

## Prohibited Patterns

**Never do these:**
- ❌ Use Pages Router (`pages/` directory)
- ❌ Mix naming conventions
- ❌ Use `any` type in TypeScript
- ❌ Put business logic in API route files or components
- ❌ Use `'use client'` by default (only when required)
- ❌ Define complex types inline
- ❌ Overuse `@apply` in CSS
- ❌ Skip error handling
- ❌ Forget to revalidate after mutations

## Quality Checklist

Before completing any Next.js task, verify:

- [ ] Uses App Router (no Pages Router)
- [ ] All files in `src/` directory
- [ ] Naming conventions followed (snake_case files, PascalCase components)
- [ ] Server Components used by default
- [ ] `'use client'` only when necessary
- [ ] TypeScript strict mode, no `any` types
- [ ] Props and functions properly typed
- [ ] API routes use NextRequest/NextResponse
- [ ] Server Actions marked with `'use server'`
- [ ] Tailwind utility classes for styling
- [ ] Error handling implemented
- [ ] Dark mode support in UI
- [ ] Mobile-responsive design

## Resources

See bundled resources for templates:

- `assets/component_template.tsx` - Boilerplate component structure
- `assets/api_route_template.ts` - API route template
- `assets/server_action_template.ts` - Server Action template
- `references/component_patterns.md` - Detailed component patterns
- `references/api_patterns.md` - API and Server Action examples
