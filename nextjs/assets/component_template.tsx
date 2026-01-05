// Server Component Template (default)
// Use this for components that don't need interactivity
import type { FC } from 'react'

interface ComponentNameProps {
  // Define your props here
  title: string
  description?: string
}

export default async function ComponentName({ title, description }: ComponentNameProps) {
  // You can fetch data directly in Server Components
  // const data = await fetchData()

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
  )
}
