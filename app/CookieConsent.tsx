'use client'

import { useState, useEffect } from 'react'
import { X, Cookie } from 'lucide-react'
import Link from 'next/link'
import { JSX } from 'react'
import { useLanguage } from './LanguageContext'

export default function CookieConsent(): JSX.Element | null {
    const { t } = useLanguage()
    const [showBanner, setShowBanner] = useState(false)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem('cookieConsent')
        if (!consent) {
            // Delay showing banner slightly for better UX
            setTimeout(() => {
                setShowBanner(true)
                setTimeout(() => setIsVisible(true), 100)
            }, 1000)
        }
    }, [])

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'accepted')
        setIsVisible(false)
        setTimeout(() => setShowBanner(false), 300)
    }

    const handleReject = () => {
        localStorage.setItem('cookieConsent', 'rejected')
        setIsVisible(false)
        setTimeout(() => setShowBanner(false), 300)
    }

    if (!showBanner) return null

    return (
        <div
            className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
        >
            <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 shadow-2xl">
                <div className="container mx-auto px-4 lg:px-6 py-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        {/* Content */}
                        <div className="flex items-start gap-4 flex-1">
                            <div className="flex-shrink-0 mt-1">
                                <Cookie className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-gray-900 dark:text-white font-semibold mb-2 text-lg">
                                    {t.cookies.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                    {t.cookies.message}{' '}
                                    <Link
                                        href="/privacy"
                                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline transition-colors"
                                    >
                                        {t.cookies.learnMore}
                                    </Link>
                                </p>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <button
                                onClick={handleReject}
                                className="px-6 py-3 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 rounded-lg font-medium transition-all text-sm whitespace-nowrap"
                            >
                                {t.cookies.reject}
                            </button>
                            <button
                                onClick={handleAccept}
                                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-500/25 dark:shadow-blue-500/20 transition-all text-sm whitespace-nowrap"
                            >
                                {t.cookies.accept}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}