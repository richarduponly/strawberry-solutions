import Link from 'next/link'
import { ArrowRight, Users, Camera, TrendingUp, Mail, BarChart3 } from 'lucide-react'
import {JSX} from "react";

export default function Home(): JSX.Element {
    return (
        <main className="min-h-screen bg-black">
            {/* Header */}
            <header className="border-b border-gray-800/50 fixed top-0 w-full bg-black/20 backdrop-blur-md z-50">
                <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center border border-gray-700">
                            <span className="text-purple-400 font-bold text-sm">SS</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg text-gray-100">Strawberry Solutions</span>
                            <span className="text-xs text-gray-500 -mt-1">BV</span>
                        </div>
                    </Link>

                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#expertise" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Services
                        </a>
                        <a href="#cta" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Contact
                        </a>
                    </nav>

                    <a href="#cta">
                        <button className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-gray-100 border border-gray-700 hover:border-purple-500 transition-all rounded-md font-medium flex items-center gap-2">
                            Get Started
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </a>
                </div>
            </header>

            {/* Hero Section */}
            <section className="h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-black">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="inline-block px-4 py-2 bg-gray-900/50 border border-gray-800 rounded-full mb-6 animate-fade-in">
                                <span className="text-gray-300 text-sm font-medium">Strategic Marketing Excellence</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100 mb-8 leading-tight tracking-tight animate-slide-up">
                            The Future of{' '}
                            <span className="bg-gradient-to-r from-purple-500 to-purple-700 bg-clip-text text-transparent">
                Creator Marketing
              </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up-delay">
                            Strategic marketing and data-driven growth for content creators who are building their brands.
                        </p>

                        <a href="#cta">
                            <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg px-10 py-6 font-semibold shadow-lg shadow-purple-500/25 rounded-md transition-all flex items-center gap-3 mx-auto group">
                                Get Started
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </a>
                    </div>
                </div>
            </section>

            {/* Expertise Section */}
            <section id="expertise" className="py-24 lg:py-40 bg-gray-950">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-6 tracking-tight">
                            Our Expertise
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            We specialize in three core disciplines that drive measurable success for creators
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {/* Service 1 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-10 text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <Users className="h-10 w-10 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-6">Platform Management</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                Strategic content planning and community engagement that builds lasting relationships with your audience through precision and insight.
                            </p>
                        </div>

                        {/* Service 2 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-10 text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <Camera className="h-10 w-10 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-6">Content Strategy</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                High-quality, strategic content planning that resonates with your audience and drives meaningful engagement across all platforms.
                            </p>
                        </div>

                        {/* Service 3 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-10 text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <TrendingUp className="h-10 w-10 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-6">Growth Strategy</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                Data-driven approaches to boost reach and revenue, turning your creator presence into a sophisticated growth engine.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 lg:py-40 bg-black">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-5xl mx-auto text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-8 tracking-tight">
                            Why Choose Us
                        </h2>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto">
                            We combine strategic creativity with data-driven insights to deliver exceptional results that matter to your brand and drive measurable growth.
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Stat 1 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-8 hover:bg-gray-900/40 transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                                        <TrendingUp className="h-6 w-6 text-purple-400" />
                                    </div>
                                    <div className="text-xs text-gray-500 bg-gray-800/50 px-2 py-1 rounded">YTD</div>
                                </div>
                                <div className="text-3xl font-bold text-gray-100 mb-2">1.5M+</div>
                                <div className="text-gray-400 text-sm mb-3">Total Reach Generated</div>
                                <div className="flex items-center text-xs">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                                    <span className="text-green-400">+28% from last quarter</span>
                                </div>
                            </div>

                            {/* Stat 2 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-8 hover:bg-gray-900/40 transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                                        <Users className="h-6 w-6 text-purple-400" />
                                    </div>
                                    <div className="text-xs text-gray-500 bg-gray-800/50 px-2 py-1 rounded">ACTIVE</div>
                                </div>
                                <div className="text-3xl font-bold text-gray-100 mb-2">200+</div>
                                <div className="text-gray-400 text-sm mb-3">Successful Campaigns</div>
                                <div className="flex items-center text-xs">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                                    <span className="text-green-400">95% success rate</span>
                                </div>
                            </div>

                            {/* Stat 3 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-8 hover:bg-gray-900/40 transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                                        <Camera className="h-6 w-6 text-purple-400" />
                                    </div>
                                    <div className="text-xs text-gray-500 bg-gray-800/50 px-2 py-1 rounded">AVG</div>
                                </div>
                                <div className="text-3xl font-bold text-gray-100 mb-2">85K</div>
                                <div className="text-gray-400 text-sm mb-3">Monthly Engagement</div>
                                <div className="flex items-center text-xs">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                                    <span className="text-green-400">Above industry standard</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="cta" className="py-24 lg:py-40 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-5xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-8 tracking-tight">
                            Ready to Transform Your Creator Brand?
                        </h2>
                        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Contact us today to discuss how we can help elevate your brand to new heights.
                        </p>
                        <a href="mailto:office@getstrawberrysolutions.com">
                            <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg px-10 py-6 font-semibold shadow-lg shadow-purple-500/25 rounded-md transition-all flex items-center gap-3 mx-auto">
                                <Mail className="h-5 w-5" />
                                Email Us
                            </button>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-gray-100 py-16 border-t border-gray-800">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="grid md:grid-cols-4 gap-12">
                        <div className="md:col-span-2">
                            <Link href="/" className="flex items-center space-x-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center border border-gray-700">
                                    <span className="text-purple-400 font-bold text-sm">SS</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-xl">Strawberry Solutions BV</span>
                                    <span className="text-sm text-gray-500">Strategic Marketing Excellence</span>
                                </div>
                            </Link>
                            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                                Strategic marketing and data-driven growth for content creators building their brands.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-6 text-gray-200">Navigation</h4>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#expertise" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <a href="#cta" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Contact
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-6 text-gray-200">Legal</h4>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/imprint" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Imprint
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/privacy" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Privacy Policy
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-12 pt-8 text-center">
                        <p className="text-gray-500">© 2025 Strawberry Solutions BV. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </main>
    )
}