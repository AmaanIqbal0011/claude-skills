// Client Component Template
// Use this only when you need interactivity, hooks, or browser APIs
'use client'

import { useState } from 'react'
import type { FC } from 'react'

interface ComponentNameProps {
  // Define your props here
  initialValue?: number
}

export const ComponentName: FC<ComponentNameProps> = ({ initialValue = 0 }) => {
  const [value, setValue] = useState(initialValue)

  const handleClick = () => {
    setValue(value + 1)
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        Count: {value}
      </div>
      <button
        onClick={handleClick}
        className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
      >
        Increment
      </button>
    </div>
  )
}
