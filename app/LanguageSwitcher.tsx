'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import {JSX} from "react"
import { useLanguage } from './LanguageContext'
import { Language } from './translations'

interface LanguageOption {
    code: Language
    name: string
    flag: string
}

const languages: LanguageOption[] = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
]

export default function LanguageSwitcher(): JSX.Element {
    const { language, setLanguage } = useLanguage()
    const [isOpen, setIsOpen] = useState(false)

    const currentLang = languages.find(lang => lang.code === language) || languages[0]

    const handleLanguageChange = (code: Language) => {
        setLanguage(code)
        setIsOpen(false)
    }

    return (
        <div className="relative">
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 rounded-lg transition-all text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
                <span className="text-xl">{currentLang.flag}</span>
                <span className="hidden sm:inline text-sm font-medium">{currentLang.name}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Menu */}
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl overflow-hidden z-50">
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => handleLanguageChange(lang.code)}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                                    language === lang.code
                                        ? 'bg-blue-600 dark:bg-blue-600 text-white'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                                }`}
                            >
                                <span className="text-2xl">{lang.flag}</span>
                                <span className="font-medium">{lang.name}</span>
                                {language === lang.code && (
                                    <span className="ml-auto text-xs">✓</span>
                                )}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}