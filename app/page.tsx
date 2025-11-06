import Link from 'next/link'
import { ArrowRight, Users, Camera, TrendingUp, Mail, Video, Megaphone, DollarSign, BarChart3, Handshake, MessageSquare, Youtube, Music, Instagram, Radio, Gamepad2, Twitter, Search, Target } from 'lucide-react'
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
                        <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Services
                        </a>
                        <a href="#platforms" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Platforms
                        </a>
                        <a href="#process" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Process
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
                                <span className="text-gray-300 text-sm font-medium">Full-Service Creator Marketing</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100 mb-8 leading-tight tracking-tight animate-slide-up">
                            The Future of{' '}
                            <span className="bg-gradient-to-r from-purple-500 to-purple-700 bg-clip-text text-transparent">
                Creator Marketing
              </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up-delay">
                            Full-service digital marketing and monetization strategies for content creators. From audience growth to revenue optimization, we handle everything so you can focus on creating.
                        </p>

                        <a href="#cta">
                            <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg px-10 py-6 font-semibold shadow-lg shadow-purple-500/25 rounded-md transition-all flex items-center gap-3 mx-auto group">
                                Book Strategy Call
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </a>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 lg:py-40 bg-gray-950">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-6 tracking-tight">
                            Our Services
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            End-to-end creator marketing solutions across every platform and revenue stream
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {/* Service 1 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <Video className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Multi-Platform Content Strategy</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Strategic content planning across YouTube, TikTok, Instagram, podcasts, Twitter, and Reddit. Platform-specific calendars and optimization frameworks.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Long-form video strategy</li>
                                <li>• Short-form content planning</li>
                                <li>• Live streaming optimization</li>
                                <li>• Content repurposing systems</li>
                            </ul>
                        </div>

                        {/* Service 2 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <TrendingUp className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Organic & Paid Growth</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Scale your audience through SEO optimization, paid advertising campaigns (YouTube, Meta, TikTok, Google Ads), and community building.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• YouTube SEO & algorithm optimization</li>
                                <li>• Paid ads management (all platforms)</li>
                                <li>• Community building strategies</li>
                                <li>• Conversion-focused landing pages</li>
                            </ul>
                        </div>

                        {/* Service 3 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <DollarSign className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Revenue Optimization</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Build multiple revenue streams through sales funnels, offer creation, sponsorships, memberships, and digital products.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Sales funnel design & optimization</li>
                                <li>• Offer creation & product development</li>
                                <li>• Sponsorship packages & outreach</li>
                                <li>• Email marketing & lead nurtures</li>
                            </ul>
                        </div>

                        {/* Service 4 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <BarChart3 className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Analytics & Performance</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Data-driven insights across all platforms. Monthly reporting with actionable recommendations and continuous optimization.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Cross-platform analytics dashboard</li>
                                <li>• Content performance analysis</li>
                                <li>• A/B testing & optimization</li>
                                <li>• Monthly strategy reviews</li>
                            </ul>
                        </div>

                        {/* Service 5 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <Handshake className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Brand Partnerships</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Connect with brands that align with your content. We handle prospecting, rate negotiation, and relationship management.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Sponsorship prospecting & outreach</li>
                                <li>• Rate card development</li>
                                <li>• Contract negotiation</li>
                                <li>• Sponsored content strategy</li>
                            </ul>
                        </div>

                        {/* Service 6 */}
                        <div className="group bg-gray-900/50 border border-gray-800 hover:bg-gray-900/70 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 rounded-lg p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 group-hover:border-purple-500 transition-colors">
                                <MessageSquare className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Channel Management</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Full-service channel management including community engagement, comment moderation, scheduling, and daily operations.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• YouTube channel management</li>
                                <li>• Comment moderation & response</li>
                                <li>• Content scheduling & coordination</li>
                                <li>• Community engagement</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Platform Expertise Section */}
            <section id="platforms" className="py-24 lg:py-40 bg-black">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="max-w-5xl mx-auto text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-8 tracking-tight">
                            Platform Expertise
                        </h2>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto">
                            We speak every platform's language and understand every algorithm. From YouTube to TikTok, podcasts to live streams—we've got you covered.
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-4 gap-6">
                            {/* Platform 1 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Youtube className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">YouTube</h4>
                                <p className="text-sm text-gray-500">SEO, algorithm optimization, monetization</p>
                            </div>

                            {/* Platform 2 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Music className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">TikTok</h4>
                                <p className="text-sm text-gray-500">Viral content, trending strategies, growth</p>
                            </div>

                            {/* Platform 3 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Instagram className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">Instagram</h4>
                                <p className="text-sm text-gray-500">Reels, feed strategy, engagement</p>
                            </div>

                            {/* Platform 4 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Radio className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">Podcasts</h4>
                                <p className="text-sm text-gray-500">Distribution, SEO, sponsorships</p>
                            </div>

                            {/* Platform 5 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Gamepad2 className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">Live Streaming</h4>
                                <p className="text-sm text-gray-500">Twitch, YouTube Live, monetization</p>
                            </div>

                            {/* Platform 6 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Twitter className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">Twitter/X</h4>
                                <p className="text-sm text-gray-500">Thread strategy, engagement, growth</p>
                            </div>

                            {/* Platform 7 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Target className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">Paid Ads</h4>
                                <p className="text-sm text-gray-500">Meta, YouTube, TikTok, Google Ads</p>
                            </div>

                            {/* Platform 8 */}
                            <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/40 transition-all duration-300 text-center">
                                <Search className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                                <h4 className="font-bold text-gray-100 mb-2">SEO</h4>
                                <p className="text-sm text-gray-500">YouTube, Google, podcast optimization</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section id="process" className="py-24 lg:py-40 bg-gray-950">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-6 tracking-tight">
                            How We Work
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            Our proven 4-step process for creator growth
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-12">
                        {/* Step 1 */}
                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center border-2 border-purple-500">
                                    <span className="text-purple-400 font-bold">1</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-100 mb-3">Discovery & Audit</h3>
                                <p className="text-gray-400 leading-relaxed mb-2">
                                    We analyze your current content, audience, revenue streams, and growth trajectory. Deep dive into your analytics across all platforms to identify opportunities and gaps.
                                </p>
                                <p className="text-sm text-purple-400">Week 1 • Deliverable: Comprehensive audit report</p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center border-2 border-purple-500">
                                    <span className="text-purple-400 font-bold">2</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-100 mb-3">Strategy Development</h3>
                                <p className="text-gray-400 leading-relaxed mb-2">
                                    Based on the audit, we create a customized growth strategy covering content, distribution, monetization, and paid growth. You'll get platform-specific action plans and revenue projections.
                                </p>
                                <p className="text-sm text-purple-400">Week 2 • Deliverable: 90-day strategic roadmap</p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center border-2 border-purple-500">
                                    <span className="text-purple-400 font-bold">3</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-100 mb-3">Implementation & Execution</h3>
                                <p className="text-gray-400 leading-relaxed mb-2">
                                    We execute the strategy: content planning, community management, ad campaigns, SEO optimization, funnel building, and everything in between. You focus on creating, we handle the business.
                                </p>
                                <p className="text-sm text-purple-400">Ongoing • Deliverable: Day-to-day execution</p>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center border-2 border-purple-500">
                                    <span className="text-purple-400 font-bold">4</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-100 mb-3">Optimize & Scale</h3>
                                <p className="text-gray-400 leading-relaxed mb-2">
                                    Monthly performance reviews with data-driven optimization. We double down on what works, cut what doesn't, and continuously test new strategies to scale your creator business.
                                </p>
                                <p className="text-sm text-purple-400">Ongoing • Deliverable: Monthly performance reports</p>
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
                            Ready to Build a Sustainable Creator Business?
                        </h2>
                        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Book a free 30-minute strategy call to discuss your goals and see if we're a good fit.
                        </p>
                        <a href="mailto:office@getstrawberrysolutions.com">
                            <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg px-10 py-6 font-semibold shadow-lg shadow-purple-500/25 rounded-md transition-all flex items-center gap-3 mx-auto">
                                <Mail className="h-5 w-5" />
                                Email Us: office@getstrawberrysolutions.com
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
                                    <span className="text-sm text-gray-500">Full-Service Creator Marketing</span>
                                </div>
                            </Link>
                            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                                Strategic marketing and monetization strategies for content creators across YouTube, TikTok, Instagram, podcasts, and more.
                            </p>
                            <div className="text-sm text-gray-500">
                                <p>Mechelen, Belgium</p>
                                <p className="mt-1">office@getstrawberrysolutions.com</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-6 text-gray-200">Navigation</h4>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <a href="#platforms" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Platforms
                                    </a>
                                </li>
                                <li>
                                    <a href="#process" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Process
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