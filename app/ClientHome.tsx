'use client'

import Link from 'next/link'
import { ArrowRight, Mail, Video, TrendingUp, DollarSign, BarChart3, Handshake, MessageSquare, Youtube, Music, Instagram, Radio, Gamepad2, Twitter, Search, Target, CheckCircle } from 'lucide-react'
import {JSX} from "react"
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from './LanguageContext'
import CookieConsent from './CookieConsent'

export default function ClientHome(): JSX.Element {
    const { t } = useLanguage()

    return (
        <main className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
            {/* Header */}
            <header className="border-b border-gray-200 dark:border-gray-800/50 fixed top-0 w-full bg-white/80 dark:bg-black/80 backdrop-blur-lg z-50 transition-colors">
                <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <span className="text-white font-bold text-sm">SS</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg text-gray-900 dark:text-gray-100">Strawberry Solutions</span>
                            <span className="text-xs text-gray-500 dark:text-gray-500 -mt-1">BV</span>
                        </div>
                    </Link>

                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#services" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.services}
                        </a>
                        <a href="#platforms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.platforms}
                        </a>
                        <a href="#process" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.process}
                        </a>
                        <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.about}
                        </Link>
                        <a href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.contact}
                        </a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <LanguageSwitcher />
                        <a href="#contact">
                            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white border border-blue-500 dark:border-blue-400 hover:border-blue-400 transition-all rounded-lg font-medium flex items-center gap-2 shadow-lg shadow-blue-500/20">
                                {t.nav.getStarted}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 dark:from-black dark:via-gray-950 dark:to-black pt-16 transition-colors">
                <div className="container mx-auto px-4 lg:px-6 py-20">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-full mb-6 animate-fade-in">
                                <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">{t.hero.badge}</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-8 leading-tight tracking-tight animate-slide-up">
                            {t.hero.title.part1}{' '}
                            <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 dark:from-blue-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent">
                                {t.hero.title.part2}
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up-delay">
                            {t.hero.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up-delay-2">
                            <a href="#contact">
                                <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white text-lg px-10 py-4 font-semibold shadow-xl shadow-blue-500/25 dark:shadow-blue-500/20 rounded-lg transition-all flex items-center gap-3 group">
                                    {t.hero.cta1}
                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </a>
                            <a href="#services">
                                <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white text-lg px-10 py-4 font-semibold border border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 rounded-lg transition-all">
                                    {t.hero.cta2}
                                </button>
                            </a>
                        </div>

                        {/* Trust indicators */}
                        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800/50">
                            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500 dark:text-gray-500">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                                    <span>{t.hero.trust.registered}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                                    <span>{t.hero.trust.since2022}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                                    <span>{t.hero.trust.datadriven}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 lg:py-32 bg-white dark:bg-gray-950 transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6 tracking-tight">
                            {t.services.title}
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            {t.services.subtitle}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {/* Service Cards */}
                        {[
                            { icon: Video, ...t.services.service1, color: 'blue' },
                            { icon: TrendingUp, ...t.services.service2, color: 'purple' },
                            { icon: DollarSign, ...t.services.service3, color: 'blue' },
                            { icon: BarChart3, ...t.services.service4, color: 'purple' },
                            { icon: Handshake, ...t.services.service5, color: 'blue' },
                            { icon: MessageSquare, ...t.services.service6, color: 'purple' }
                        ].map((service, index) => (
                            <div key={index} className="group bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/10 rounded-xl p-8">
                                <div className={`w-16 h-16 bg-gradient-to-br ${service.color === 'blue' ? 'from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-700/20' : 'from-purple-100 to-purple-200 dark:from-purple-500/20 dark:to-purple-700/20'} rounded-2xl flex items-center justify-center mb-6 border ${service.color === 'blue' ? 'border-blue-200 dark:border-blue-500/30 group-hover:border-blue-400 dark:group-hover:border-blue-500' : 'border-purple-200 dark:border-purple-500/30 group-hover:border-purple-400 dark:group-hover:border-purple-500'} transition-colors`}>
                                    <service.icon className={`h-8 w-8 ${service.color === 'blue' ? 'text-blue-600 dark:text-blue-400' : 'text-purple-600 dark:text-purple-400'}`} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{service.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                                    {service.desc}
                                </p>
                                <ul className="text-sm text-gray-500 dark:text-gray-500 space-y-2">
                                    {service.items.map((item, i) => (
                                        <li key={i}>• {item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Expertise Section */}
            <section id="platforms" className="py-24 lg:py-32 bg-gray-50 dark:bg-black transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-5xl mx-auto text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-8 tracking-tight">
                            {t.platforms.title}
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-4xl mx-auto">
                            {t.platforms.subtitle}
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { icon: Youtube, name: "YouTube", desc: t.platforms.items.youtube },
                                { icon: Music, name: "TikTok", desc: t.platforms.items.tiktok },
                                { icon: Instagram, name: "Instagram", desc: t.platforms.items.instagram },
                                { icon: Radio, name: "Podcasts", desc: t.platforms.items.podcasts },
                                { icon: Gamepad2, name: "Live Streaming", desc: t.platforms.items.livestream },
                                { icon: Twitter, name: "Twitter/X", desc: t.platforms.items.twitter },
                                { icon: Target, name: "Paid Advertising", desc: t.platforms.items.ads },
                                { icon: Search, name: "SEO", desc: t.platforms.items.seo }
                            ].map((platform, index) => (
                                <div key={index} className="bg-white dark:bg-gray-900/30 border border-gray-200 dark:border-gray-800 rounded-xl p-6 hover:bg-gray-100 dark:hover:bg-gray-900/50 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-300 text-center group">
                                    <platform.icon className="h-10 w-10 text-blue-600 dark:text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">{platform.name}</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-500">{platform.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section id="process" className="py-24 lg:py-32 bg-white dark:bg-gray-950 transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6 tracking-tight">
                            {t.process.title}
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            {t.process.subtitle}
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-12">
                        {[
                            { num: "1", ...t.process.steps.step1 },
                            { num: "2", ...t.process.steps.step2 },
                            { num: "3", ...t.process.steps.step3 },
                            { num: "4", ...t.process.steps.step4 }
                        ].map((step, index) => (
                            <div key={index} className="flex gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 dark:shadow-blue-500/20">
                                        <span className="text-white font-bold text-lg">{step.num}</span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">{step.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                                        {step.desc}
                                    </p>
                                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">{step.timeline}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="contact" className="py-24 lg:py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-gray-950 transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-8 tracking-tight">
                            {t.contact.title}
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                            {t.contact.subtitle}
                        </p>
                        <a href="mailto:office@getstrawberrysolutions.com">
                            <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white text-lg px-12 py-5 font-semibold shadow-xl shadow-blue-500/30 dark:shadow-blue-500/20 rounded-lg transition-all flex items-center gap-3 mx-auto group">
                                <Mail className="h-5 w-5" />
                                office@getstrawberrysolutions.com
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </a>

                        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800/50">
                            <p className="text-gray-500 dark:text-gray-500 text-sm">
                                {t.contact.location}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100 py-16 border-t border-gray-200 dark:border-gray-800 transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="grid md:grid-cols-4 gap-12">
                        <div className="md:col-span-2">
                            <Link href="/" className="flex items-center space-x-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                                    <span className="text-white font-bold text-sm">SS</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-xl">Strawberry Solutions BV</span>
                                    <span className="text-sm text-gray-500 dark:text-gray-500">Digital Marketing Agency</span>
                                </div>
                            </Link>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md leading-relaxed">
                                {t.footer.description}
                            </p>
                            <div className="text-sm text-gray-600 dark:text-gray-500 space-y-1">
                                <p className="font-medium text-gray-700 dark:text-gray-400">{t.footer.companyInfo.name}</p>
                                <p>{t.footer.companyInfo.address1}</p>
                                <p>{t.footer.companyInfo.address2}</p>
                                <p>{t.footer.companyInfo.companyNumber}</p>
                                <p className="mt-2">
                                    <a href="mailto:office@getstrawberrysolutions.com" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                                        office@getstrawberrysolutions.com
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-6 text-gray-900 dark:text-gray-200">{t.footer.navigation}</h4>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#services" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.services}
                                    </a>
                                </li>
                                <li>
                                    <a href="#platforms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.platforms}
                                    </a>
                                </li>
                                <li>
                                    <a href="#process" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.process}
                                    </a>
                                </li>
                                <li>
                                    <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.about}
                                    </Link>
                                </li>
                                <li>
                                    <a href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.contact}
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-6 text-gray-900 dark:text-gray-200">{t.footer.legal}</h4>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/imprint" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.footer.imprint}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.footer.privacy}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/terms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.footer.terms}
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-gray-600 dark:text-gray-500 text-sm">
                                {t.footer.copyright}
                            </p>
                            <p className="text-gray-500 dark:text-gray-600 text-xs">
                                {t.footer.registered}
                            </p>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Cookie Consent Banner */}
            <CookieConsent />
        </main>
    )
}