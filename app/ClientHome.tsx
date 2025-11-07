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
        <main className="min-h-screen bg-black">
            {/* Header */}
            <header className="border-b border-gray-800/50 fixed top-0 w-full bg-black/80 backdrop-blur-lg z-50">
                <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
                            <span className="text-white font-bold text-sm">SS</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg text-gray-100">Strawberry Solutions</span>
                            <span className="text-xs text-gray-500 -mt-1">BV</span>
                        </div>
                    </Link>

                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            {t.nav.services}
                        </a>
                        <a href="#platforms" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            {t.nav.platforms}
                        </a>
                        <a href="#process" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            {t.nav.process}
                        </a>
                        <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            {t.nav.contact}
                        </a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <LanguageSwitcher />
                        <a href="#contact">
                            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white border border-purple-500 hover:border-purple-400 transition-all rounded-lg font-medium flex items-center gap-2 shadow-lg shadow-purple-500/20">
                                {t.nav.getStarted}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-black pt-16">
                <div className="container mx-auto px-4 lg:px-6 py-20">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-6 animate-fade-in">
                                <span className="text-purple-300 text-sm font-medium">{t.hero.badge}</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100 mb-8 leading-tight tracking-tight animate-slide-up">
                            {t.hero.title.part1}{' '}
                            <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                                {t.hero.title.part2}
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up-delay">
                            {t.hero.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up-delay-2">
                            <a href="#contact">
                                <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg px-10 py-4 font-semibold shadow-xl shadow-purple-500/25 rounded-lg transition-all flex items-center gap-3 group">
                                    {t.hero.cta1}
                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </a>
                            <a href="#services">
                                <button className="bg-gray-900 hover:bg-gray-800 text-white text-lg px-10 py-4 font-semibold border border-gray-700 hover:border-purple-500 rounded-lg transition-all">
                                    {t.hero.cta2}
                                </button>
                            </a>
                        </div>

                        {/* Trust indicators */}
                        <div className="mt-16 pt-8 border-t border-gray-800/50">
                            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-purple-500" />
                                    <span>{t.hero.trust.registered}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-purple-500" />
                                    <span>{t.hero.trust.euBased}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-purple-500" />
                                    <span>{t.hero.trust.datadriven}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 lg:py-32 bg-gray-950">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-6 tracking-tight">
                            {t.services.title}
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            {t.services.subtitle}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {/* Service 1 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <Video className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">{t.services.service1.title}</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                {t.services.service1.desc}
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                {t.services.service1.items.map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Service 2 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <TrendingUp className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">{t.services.service2.title}</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                {t.services.service2.desc}
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                {t.services.service2.items.map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Service 3 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <DollarSign className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">{t.services.service3.title}</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                {t.services.service3.desc}
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                {t.services.service3.items.map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Service 4 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <BarChart3 className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">{t.services.service4.title}</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                {t.services.service4.desc}
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                {t.services.service4.items.map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Service 5 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <Handshake className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">{t.services.service5.title}</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                {t.services.service5.desc}
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                {t.services.service5.items.map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Service 6 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <MessageSquare className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">{t.services.service6.title}</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                {t.services.service6.desc}
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                {t.services.service6.items.map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Platform Expertise Section */}
            <section id="platforms" className="py-24 lg:py-32 bg-black">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-5xl mx-auto text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-8 tracking-tight">
                            {t.platforms.title}
                        </h2>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto">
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
                                <div key={index} className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/50 hover:border-purple-500/50 transition-all duration-300 text-center group">
                                    <platform.icon className="h-10 w-10 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-gray-100 mb-2">{platform.name}</h4>
                                    <p className="text-sm text-gray-500">{platform.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section id="process" className="py-24 lg:py-32 bg-gray-950">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-6 tracking-tight">
                            {t.process.title}
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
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
                                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
                                        <span className="text-white font-bold text-lg">{step.num}</span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-100 mb-3">{step.title}</h3>
                                    <p className="text-gray-400 leading-relaxed mb-3">
                                        {step.desc}
                                    </p>
                                    <p className="text-sm text-purple-400 font-medium">{step.timeline}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="contact" className="py-24 lg:py-32 bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-8 tracking-tight">
                            {t.contact.title}
                        </h2>
                        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                            {t.contact.subtitle}
                        </p>
                        <a href="mailto:office@getstrawberrysolutions.com">
                            <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg px-12 py-5 font-semibold shadow-xl shadow-purple-500/30 rounded-lg transition-all flex items-center gap-3 mx-auto group">
                                <Mail className="h-5 w-5" />
                                office@getstrawberrysolutions.com
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </a>

                        <div className="mt-12 pt-8 border-t border-gray-800/50">
                            <p className="text-gray-500 text-sm">
                                {t.contact.location}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-gray-100 py-16 border-t border-gray-800">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="grid md:grid-cols-4 gap-12">
                        <div className="md:col-span-2">
                            <Link href="/" className="flex items-center space-x-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
                                    <span className="text-white font-bold text-sm">SS</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-xl">Strawberry Solutions BV</span>
                                    <span className="text-sm text-gray-500">Digital Marketing Agency</span>
                                </div>
                            </Link>
                            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                                {t.footer.description}
                            </p>
                            <div className="text-sm text-gray-500 space-y-1">
                                <p className="font-medium text-gray-400">{t.footer.companyInfo.name}</p>
                                <p>{t.footer.companyInfo.address1}</p>
                                <p>{t.footer.companyInfo.address2}</p>
                                <p>{t.footer.companyInfo.companyNumber}</p>
                                <p className="mt-2">
                                    <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">
                                        office@getstrawberrysolutions.com
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-6 text-gray-200">{t.footer.navigation}</h4>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        {t.nav.services}
                                    </a>
                                </li>
                                <li>
                                    <a href="#platforms" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        {t.nav.platforms}
                                    </a>
                                </li>
                                <li>
                                    <a href="#process" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        {t.nav.process}
                                    </a>
                                </li>
                                <li>
                                    <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        {t.nav.contact}
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-6 text-gray-200">{t.footer.legal}</h4>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/imprint" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        {t.footer.imprint}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/privacy" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        {t.footer.privacy}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/terms" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        {t.footer.terms}
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-12 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-gray-500 text-sm">
                                {t.footer.copyright}
                            </p>
                            <p className="text-gray-600 text-xs">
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