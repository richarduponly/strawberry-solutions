import Link from 'next/link'
import { ArrowRight, Users, Camera, TrendingUp, Mail, Video, Megaphone, DollarSign, BarChart3, Handshake, MessageSquare, Youtube, Music, Instagram, Radio, Gamepad2, Twitter, Search, Target, CheckCircle } from 'lucide-react'
import {JSX} from "react";

export default function Home(): JSX.Element {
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
                            Services
                        </a>
                        <a href="#platforms" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Platforms
                        </a>
                        <a href="#process" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Process
                        </a>
                        <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">
                            Contact
                        </a>
                    </nav>

                    <a href="#contact">
                        <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white border border-purple-500 hover:border-purple-400 transition-all rounded-lg font-medium flex items-center gap-2 shadow-lg shadow-purple-500/20">
                            Get Started
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </a>
                </div>
            </header>

            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-black pt-16">
                <div className="container mx-auto px-4 lg:px-6 py-20">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-6 animate-fade-in">
                                <span className="text-purple-300 text-sm font-medium">Full-Service Digital Marketing Agency</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100 mb-8 leading-tight tracking-tight animate-slide-up">
                            Strategic Marketing for{' '}
                            <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                                Content Creators
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up-delay">
                            We partner with digital creators to build sustainable, profitable businesses. From multi-platform content strategy to revenue optimization, we provide the expertise you need to scale.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up-delay-2">
                            <a href="#contact">
                                <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg px-10 py-4 font-semibold shadow-xl shadow-purple-500/25 rounded-lg transition-all flex items-center gap-3 group">
                                    Book Strategy Call
                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </a>
                            <a href="#services">
                                <button className="bg-gray-900 hover:bg-gray-800 text-white text-lg px-10 py-4 font-semibold border border-gray-700 hover:border-purple-500 rounded-lg transition-all">
                                    View Services
                                </button>
                            </a>
                        </div>

                        {/* Trust indicators */}
                        <div className="mt-16 pt-8 border-t border-gray-800/50">
                            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-purple-500" />
                                    <span>Registered Belgian BV</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-purple-500" />
                                    <span>EU-Based Operations</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-purple-500" />
                                    <span>Data-Driven Results</span>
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
                            Comprehensive Creator Services
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            End-to-end marketing solutions designed specifically for content creators across all major platforms
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {/* Service 1 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <Video className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Multi-Platform Content Strategy</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Strategic content planning across YouTube, TikTok, Instagram, podcasts, and social media. Platform-specific optimization and content calendars tailored to your audience.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Long-form and short-form video strategy</li>
                                <li>• Content calendar management</li>
                                <li>• Live streaming optimization</li>
                                <li>• Cross-platform repurposing systems</li>
                            </ul>
                        </div>

                        {/* Service 2 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <TrendingUp className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Audience Growth & Acquisition</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Scale your reach through SEO optimization, paid advertising campaigns, and organic growth strategies. Data-driven approach to audience building.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• YouTube SEO & algorithm optimization</li>
                                <li>• Paid ads management (Meta, TikTok, Google)</li>
                                <li>• Community building strategies</li>
                                <li>• Conversion funnel optimization</li>
                            </ul>
                        </div>

                        {/* Service 3 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <DollarSign className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Revenue & Monetization</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Build diversified revenue streams through strategic partnerships, digital products, memberships, and optimized sales funnels.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Sales funnel design & optimization</li>
                                <li>• Digital product development</li>
                                <li>• Sponsorship strategy & negotiation</li>
                                <li>• Email marketing & automation</li>
                            </ul>
                        </div>

                        {/* Service 4 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <BarChart3 className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Analytics & Performance</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Comprehensive analytics tracking across all platforms. Monthly reporting with actionable insights and continuous optimization recommendations.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Cross-platform analytics dashboard</li>
                                <li>• Performance analysis & benchmarking</li>
                                <li>• A/B testing & experimentation</li>
                                <li>• Monthly strategic reviews</li>
                            </ul>
                        </div>

                        {/* Service 5 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <Handshake className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Brand Partnerships</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Connect with brands that align with your content and values. Full partnership management from prospecting to contract negotiation.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Brand prospecting & outreach</li>
                                <li>• Rate card development</li>
                                <li>• Contract negotiation & management</li>
                                <li>• Sponsored content strategy</li>
                            </ul>
                        </div>

                        {/* Service 6 */}
                        <div className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 rounded-xl p-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:border-purple-500 transition-colors">
                                <MessageSquare className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-100 mb-4">Channel Management</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Complete channel management services including community engagement, content scheduling, and day-to-day operations across platforms.
                            </p>
                            <ul className="text-sm text-gray-500 space-y-2">
                                <li>• Multi-platform channel management</li>
                                <li>• Community moderation & engagement</li>
                                <li>• Content scheduling & coordination</li>
                                <li>• Reputation management</li>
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
                            Platform Expertise
                        </h2>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto">
                            We understand the unique requirements of each platform and algorithm. Our expertise spans the entire digital creator ecosystem.
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {/* Platform cards */}
                            {[
                                { icon: Youtube, name: "YouTube", desc: "SEO, monetization, growth" },
                                { icon: Music, name: "TikTok", desc: "Viral content, trends" },
                                { icon: Instagram, name: "Instagram", desc: "Reels, Stories, engagement" },
                                { icon: Radio, name: "Podcasts", desc: "Distribution, sponsorships" },
                                { icon: Gamepad2, name: "Live Streaming", desc: "Twitch, YouTube Live" },
                                { icon: Twitter, name: "Twitter/X", desc: "Engagement, growth" },
                                { icon: Target, name: "Paid Advertising", desc: "Meta, Google, TikTok Ads" },
                                { icon: Search, name: "SEO", desc: "Search optimization" }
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
                            Our Process
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            A proven methodology for sustainable creator growth
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-12">
                        {[
                            {
                                num: "1",
                                title: "Discovery & Audit",
                                desc: "We analyze your current content, audience demographics, revenue streams, and growth trajectory. Comprehensive analytics review across all platforms to identify opportunities.",
                                timeline: "Week 1 • Deliverable: Audit report & recommendations"
                            },
                            {
                                num: "2",
                                title: "Strategy Development",
                                desc: "Based on audit findings, we create a customized growth strategy covering content, distribution, monetization, and paid acquisition. Platform-specific action plans with revenue projections.",
                                timeline: "Week 2 • Deliverable: 90-day strategic roadmap"
                            },
                            {
                                num: "3",
                                title: "Implementation & Execution",
                                desc: "Full execution of the strategy: content planning, community management, advertising campaigns, SEO optimization, and funnel building. You create, we handle the business operations.",
                                timeline: "Ongoing • Deliverable: Day-to-day execution"
                            },
                            {
                                num: "4",
                                title: "Optimize & Scale",
                                desc: "Monthly performance reviews with data-driven optimization. We amplify what works, eliminate underperformers, and continuously test new strategies to scale your business.",
                                timeline: "Ongoing • Deliverable: Monthly reports & optimization"
                            }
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
                            Ready to Scale Your Creator Business?
                        </h2>
                        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Book a complimentary 30-minute strategy consultation to discuss your goals and explore how we can help you grow.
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
                                Based in Antwerpen, Belgium • Registered Belgian BV • Serving creators globally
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
                                Strategic marketing and monetization solutions for content creators. We help digital creators build sustainable, profitable businesses across all major platforms.
                            </p>
                            <div className="text-sm text-gray-500 space-y-1">
                                <p className="font-medium text-gray-400">Strawberry Solutions BV</p>
                                <p>Kernenergiestraat 19/M12</p>
                                <p>2610 Antwerpen, Belgium</p>
                                <p>Company Number: BE 0793.919.660</p>
                                <p className="mt-2">
                                    <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">
                                        office@getstrawberrysolutions.com
                                    </a>
                                </p>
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
                                    <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors">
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
                                <li>
                                    <Link href="/terms" className="text-gray-400 hover:text-purple-400 transition-colors">
                                        Terms of Service
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-12 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-gray-500 text-sm">
                                © 2025 Strawberry Solutions BV. All rights reserved.
                            </p>
                            <p className="text-gray-600 text-xs">
                                Registered in Belgium • Company Number: BE 0793.919.660
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    )
}