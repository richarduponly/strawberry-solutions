'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextType {
    theme: Theme
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light')

    // Initialize theme immediately on mount
    useEffect(() => {
        // Check localStorage first
        const savedTheme = localStorage.getItem('theme') as Theme
        const initialTheme = savedTheme && ['light', 'dark'].includes(savedTheme) ? savedTheme : 'light'

        setTheme(initialTheme)

        // Force apply the theme to HTML element
        const html = document.documentElement
        if (initialTheme === 'dark') {
            html.classList.add('dark')
            html.style.colorScheme = 'dark'
        } else {
            html.classList.remove('dark')
            html.style.colorScheme = 'light'
        }

        console.log('Theme initialized to:', initialTheme)
        console.log('HTML classes:', html.className)
    }, [])

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        setTheme(newTheme)
        localStorage.setItem('theme', newTheme)

        // Force apply to HTML element
        const html = document.documentElement
        if (newTheme === 'dark') {
            html.classList.add('dark')
            html.style.colorScheme = 'dark'
        } else {
            html.classList.remove('dark')
            html.style.colorScheme = 'light'
        }

        console.log('Theme toggled to:', newTheme)
        console.log('HTML classes after toggle:', html.className)
        console.log('HTML element:', html)
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider')
    }
    return context
}