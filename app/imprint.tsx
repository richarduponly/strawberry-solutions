import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import {JSX} from "react";

export default function Imprint(): JSX.Element {
    return (
        <main className="min-h-screen bg-black">
            {/* Header */}
            <header className="border-b border-gray-800/50 bg-black/80 backdrop-blur-lg">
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

                    <Link href="/">
                        <button className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white border border-gray-700 hover:border-purple-500 transition-all rounded-lg font-medium flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Home
                        </button>
                    </Link>
                </div>
            </header>

            {/* Content */}
            <section className="py-20 bg-gradient-to-br from-black via-gray-950 to-black">
                <div className="container mx-auto px-4 lg:px-6 max-w-4xl">
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">Imprint</h1>
                        <p className="text-gray-400">Legal information and company details</p>
                    </div>

                    <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-8 md:p-12 space-y-8">

                        {/* Company Information */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">Company Information</h2>
                            <div className="space-y-2 text-gray-400">
                                <p className="text-lg font-semibold text-gray-200">Strawberry Solutions BV</p>
                                <p>Kernenergiestraat 19/M12</p>
                                <p>2610 Antwerpen</p>
                                <p>Belgium</p>
                            </div>
                        </div>

                        {/* Registration Details */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">Registration Details</h2>
                            <div className="space-y-2 text-gray-400">
                                <p><span className="text-gray-300 font-medium">Company Number:</span> BE 0793.919.660</p>
                                <p><span className="text-gray-300 font-medium">Legal Form:</span> Private Limited Company (BV/SRL)</p>
                                <p><span className="text-gray-300 font-medium">Country of Registration:</span> Belgium</p>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">Contact Information</h2>
                            <div className="space-y-2 text-gray-400">
                                <p><span className="text-gray-300 font-medium">Email:</span> <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">office@getstrawberrysolutions.com</a></p>
                                <p><span className="text-gray-300 font-medium">Website:</span> <a href="https://getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">www.getstrawberrysolutions.com</a></p>
                            </div>
                        </div>

                        {/* Business Activities */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">Business Activities</h2>
                            <div className="text-gray-400 space-y-2">
                                <p>Strawberry Solutions BV is a digital marketing agency specializing in:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Strategic marketing consulting for content creators</li>
                                    <li>Multi-platform content strategy and planning</li>
                                    <li>Audience growth and acquisition services</li>
                                    <li>Revenue optimization and monetization strategies</li>
                                    <li>Analytics and performance management</li>
                                    <li>Brand partnership facilitation</li>
                                </ul>
                            </div>
                        </div>

                        {/* Responsible Person */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">Management</h2>
                            <div className="space-y-2 text-gray-400">
                                <p><span className="text-gray-300 font-medium">Managing Director:</span> Strawberry Solutions BV</p>
                                <p className="text-sm text-gray-500">Responsible for content in accordance with Art. 5 TMG and Art. 55 RStV</p>
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">Disclaimer</h2>
                            <div className="text-gray-400 space-y-4 text-sm">
                                <div>
                                    <h3 className="text-gray-300 font-semibold mb-2">Liability for Content</h3>
                                    <p>The contents of our pages have been created with the utmost care. However, we cannot guarantee the contents' accuracy, completeness, or topicality. According to statutory provisions, we are responsible for our own content on these pages. We are not obligated to monitor transmitted or stored third-party information or investigate circumstances indicating illegal activity.</p>
                                </div>
                                <div>
                                    <h3 className="text-gray-300 font-semibold mb-2">Liability for Links</h3>
                                    <p>Our website contains links to external third-party websites, over whose contents we have no control. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the contents of the linked pages.</p>
                                </div>
                                <div>
                                    <h3 className="text-gray-300 font-semibold mb-2">Copyright</h3>
                                    <p>The content and works created by the site operators on these pages are subject to Belgian and international copyright law. The duplication, processing, distribution, and any kind of exploitation outside the limits of copyright require the written consent of the respective author or creator.</p>
                                </div>
                            </div>
                        </div>

                        {/* EU Dispute Resolution */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">EU Dispute Resolution</h2>
                            <div className="text-gray-400 text-sm space-y-2">
                                <p>The European Commission provides a platform for online dispute resolution (ODR): <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition-colors">https://ec.europa.eu/consumers/odr</a></p>
                                <p>We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.</p>
                            </div>
                        </div>

                        {/* Last Updated */}
                        <div className="pt-6 border-t border-gray-800">
                            <p className="text-gray-500 text-sm">Last updated: January 2025</p>
                        </div>

                    </div>

                    {/* Back to Home Link */}
                    <div className="mt-8 text-center">
                        <Link href="/" className="text-purple-400 hover:text-purple-300 transition-colors inline-flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Return to homepage
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-gray-100 py-12 border-t border-gray-800">
                <div className="container mx-auto px-4 lg:px-6 text-center">
                    <p className="text-gray-500 text-sm">© 2025 Strawberry Solutions BV. All rights reserved.</p>
                </div>
            </footer>
        </main>
    )
}