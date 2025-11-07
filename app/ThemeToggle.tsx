'use client'

import { Sun, Moon } from 'lucide-react'
import { JSX } from 'react'
import { useTheme } from './ThemeContext'

export default function ThemeToggle(): JSX.Element {
    const { theme, toggleTheme } = useTheme()

    const handleClick = () => {
        console.log('=== THEME TOGGLE CLICKED ===')
        console.log('Current theme:', theme)
        console.log('HTML element before:', document.documentElement)
        console.log('HTML classes before:', document.documentElement.className)
        console.log('HTML classList before:', document.documentElement.classList.toString())

        toggleTheme()

        // Check immediately after
        setTimeout(() => {
            console.log('HTML classes after (immediate):', document.documentElement.className)
            console.log('Has dark class?', document.documentElement.classList.contains('dark'))
        }, 0)

        // Check after a delay
        setTimeout(() => {
            console.log('HTML classes after (100ms):', document.documentElement.className)
            console.log('Has dark class?', document.documentElement.classList.contains('dark'))
        }, 100)
    }

    return (
        <button
            onClick={handleClick}
            className="flex items-center justify-center w-10 h-10 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 rounded-lg transition-all"
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'light' ? (
                <Moon className="h-5 w-5 text-gray-700" />
            ) : (
                <Sun className="h-5 w-5 text-gray-300" />
            )}
        </button>
    )
}