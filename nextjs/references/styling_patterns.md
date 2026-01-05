# Tailwind CSS Styling Patterns for Next.js

## Utility-First Approach

### Basic Layout

```tsx
// Card component
export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      {children}
    </div>
  )
}

// Grid layout
export function Grid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  )
}

// Flex layout
export function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow">
      <div className="text-xl font-bold">Logo</div>
      <div className="flex gap-4">
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  )
}
```

## Responsive Design (Mobile-First)

```tsx
export function ResponsiveCard() {
  return (
    <div className="
      w-full
      p-4
      sm:w-1/2 sm:p-6
      md:w-1/3
      lg:w-1/4 lg:p-8
      xl:w-1/5
    ">
      <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl">
        Responsive Title
      </h2>
    </div>
  )
}

// Responsive grid
export function ResponsiveGrid() {
  return (
    <div className="
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-4
      sm:gap-6
      lg:gap-8
    ">
      {/* Grid items */}
    </div>
  )
}
```

## Dark Mode Support

```tsx
export function ThemedCard() {
  return (
    <div className="
      rounded-lg
      border border-gray-200 dark:border-gray-800
      bg-white dark:bg-gray-950
      p-6
      shadow-sm dark:shadow-none
    ">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
        Title
      </h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Description text
      </p>
    </div>
  )
}

// Themed button
export function ThemedButton({ children }: { children: ReactNode }) {
  return (
    <button className="
      rounded-md
      bg-blue-600 dark:bg-blue-500
      px-4 py-2
      text-white
      hover:bg-blue-700 dark:hover:bg-blue-600
      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
    ">
      {children}
    </button>
  )
}
```

## Interactive States

```tsx
// Button with all states
export function Button() {
  return (
    <button className="
      rounded-md bg-blue-600 px-4 py-2 text-white
      hover:bg-blue-700
      active:bg-blue-800
      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      transition-colors duration-200
    ">
      Click Me
    </button>
  )
}

// Input with states
export function Input() {
  return (
    <input
      type="text"
      className="
        w-full rounded-md border border-gray-300 px-4 py-2
        focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200
        disabled:bg-gray-100 disabled:cursor-not-allowed
        dark:border-gray-700 dark:bg-gray-900 dark:text-white
        dark:focus:border-blue-400 dark:focus:ring-blue-800
      "
      placeholder="Enter text"
    />
  )
}

// Link with hover
export function Link({ href, children }: { href: string, children: ReactNode }) {
  return (
    <a
      href={href}
      className="
        text-blue-600 dark:text-blue-400
        hover:text-blue-800 dark:hover:text-blue-300
        hover:underline
        transition-colors
      "
    >
      {children}
    </a>
  )
}
```

## Form Styling

```tsx
export function FormExample() {
  return (
    <form className="space-y-6">
      {/* Text input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Name
        </label>
        <input
          type="text"
          className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          placeholder="John Doe"
        />
      </div>

      {/* Select */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Role
        </label>
        <select className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
          <option>Admin</option>
          <option>User</option>
        </select>
      </div>

      {/* Checkbox */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
        />
        <label className="text-sm text-gray-700 dark:text-gray-300">
          I agree to the terms
        </label>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Submit
      </button>
    </form>
  )
}
```

## Loading States

```tsx
// Skeleton loader
export function SkeletonCard() {
  return (
    <div className="animate-pulse space-y-4 rounded-lg border p-6">
      <div className="h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
      <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
      <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
    </div>
  )
}

// Spinner
export function Spinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
    </div>
  )
}

// Loading button
export function LoadingButton({ isLoading }: { isLoading: boolean }) {
  return (
    <button
      disabled={isLoading}
      className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
    >
      {isLoading && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      )}
      {isLoading ? 'Loading...' : 'Submit'}
    </button>
  )
}
```

## Alert Components

```tsx
export function Alert({ type, children }: { type: 'success' | 'error' | 'warning' | 'info', children: ReactNode }) {
  const styles = {
    success: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400',
    error: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-400',
    info: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400'
  }

  return (
    <div className={`rounded-md border p-4 ${styles[type]}`}>
      {children}
    </div>
  )
}
```

## Badge Components

```tsx
export function Badge({ variant, children }: { variant: 'default' | 'success' | 'error' | 'warning', children: ReactNode }) {
  const styles = {
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
  }

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${styles[variant]}`}>
      {children}
    </span>
  )
}
```

## Layout Patterns

```tsx
// Container
export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  )
}

// Section
export function Section({ children }: { children: ReactNode }) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      {children}
    </section>
  )
}

// Dashboard layout
export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-gray-50 dark:bg-gray-900">
        Sidebar
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  )
}
```

## Animation Utilities

```tsx
// Fade in
export function FadeIn({ children }: { children: ReactNode }) {
  return (
    <div className="animate-in fade-in duration-500">
      {children}
    </div>
  )
}

// Slide in
export function SlideIn({ children }: { children: ReactNode }) {
  return (
    <div className="animate-in slide-in-from-bottom duration-500">
      {children}
    </div>
  )
}

// Hover scale
export function HoverScale({ children }: { children: ReactNode }) {
  return (
    <div className="transition-transform hover:scale-105">
      {children}
    </div>
  )
}
```

## Conditional Styling Helper

```tsx
// Use clsx or cn utility
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Usage
export function Button({ variant, className }: { variant: 'primary' | 'secondary', className?: string }) {
  return (
    <button
      className={cn(
        'rounded-md px-4 py-2 font-medium transition-colors',
        variant === 'primary' && 'bg-blue-600 text-white hover:bg-blue-700',
        variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300',
        className
      )}
    >
      Button
    </button>
  )
}
```
