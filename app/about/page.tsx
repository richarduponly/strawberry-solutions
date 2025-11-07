'use client'

import Link from 'next/link'
import { ArrowRight, Mail, BarChart3, FlaskConical, Target } from 'lucide-react'
import { JSX } from "react"
import {useLanguage} from "@/app/LanguageContext";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import CookieConsent from "@/app/CookieConsent";


export default function AboutPage(): JSX.Element {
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
                        <Link href="/#services" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.services}
                        </Link>
                        <Link href="/#platforms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.platforms}
                        </Link>
                        <Link href="/#process" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.process}
                        </Link>
                        <Link href="/about" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-medium">
                            {t.nav.about}
                        </Link>
                        <Link href="/#contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                            {t.nav.contact}
                        </Link>
                    </nav>

                    <div className="flex items-center gap-3">
                        <LanguageSwitcher />
                        <Link href="/#contact">
                            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white border border-blue-500 dark:border-blue-400 hover:border-blue-400 transition-all rounded-lg font-medium flex items-center gap-2 shadow-lg shadow-blue-500/20">
                                {t.nav.getStarted}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 dark:from-black dark:via-gray-950 dark:to-black transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-full mb-6">
                            <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">Founded 2022 • Based in Antwerp, Belgium</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-8 leading-tight tracking-tight">
                            {t.about.title}
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 leading-relaxed">
                            {t.about.subtitle}
                        </p>
                    </div>
                </div>
            </section>

            {/* Founder Section */}
            <section className="py-24 lg:py-32 bg-white dark:bg-gray-950 transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 tracking-tight">
                                {t.about.founderSection.title}
                            </h2>
                            <div className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed space-y-4">
                                <p>{t.about.founderSection.intro}</p>
                                <p>{t.about.founderSection.background}</p>
                                <p>{t.about.founderSection.why}</p>
                                <p>{t.about.founderSection.result}</p>
                            </div>
                            <a
                                href="https://www.linkedin.com/in/silke-sijmons-940571198/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors mt-6"
                            >
                                Connect on LinkedIn
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>

                        <div className="mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 tracking-tight">
                                {t.about.approachSection.title}
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                                {t.about.approachSection.description}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why We're Different Section */}
            <section className="py-24 lg:py-32 bg-gray-50 dark:bg-black transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-5xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-16 text-center tracking-tight">
                            {t.about.whyDifferentSection.title}
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Point 1 */}
                            <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-8 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-300">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-700/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-200 dark:border-blue-500/30">
                                    <BarChart3 className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                                    {t.about.whyDifferentSection.point1.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {t.about.whyDifferentSection.point1.desc}
                                </p>
                            </div>

                            {/* Point 2 */}
                            <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-8 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-300">
                                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-500/20 dark:to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-200 dark:border-purple-500/30">
                                    <FlaskConical className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                                    {t.about.whyDifferentSection.point2.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {t.about.whyDifferentSection.point2.desc}
                                </p>
                            </div>

                            {/* Point 3 */}
                            <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-8 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-300">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-700/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-200 dark:border-blue-500/30">
                                    <Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                                    {t.about.whyDifferentSection.point3.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {t.about.whyDifferentSection.point3.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 lg:py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-gray-950 transition-colors">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-8 tracking-tight">
                            {t.about.cta}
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
                                    <Link href="/#services" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.services}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#platforms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.platforms}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#process" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.process}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.about}
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        {t.nav.contact}
                                    </Link>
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