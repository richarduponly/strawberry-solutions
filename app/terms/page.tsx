import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'
import {JSX} from "react";

export default function Terms(): JSX.Element {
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
                        <div className="flex items-center gap-3 mb-4">
                            <FileText className="h-10 w-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-100">Terms of Service</h1>
                        </div>
                        <p className="text-gray-400">Terms and conditions for using our services</p>
                    </div>

                    <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-8 md:p-12 space-y-8">

                        {/* Introduction */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">1. Agreement to Terms</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Welcome to Strawberry Solutions BV. By accessing our website or using our services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.</p>
                                <p>These terms apply to all visitors, users, and others who access or use our services.</p>
                            </div>
                        </div>

                        {/* Company Information */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">2. About Us</h2>
                            <div className="text-gray-400 space-y-2">
                                <p className="font-semibold text-gray-300">Strawberry Solutions BV</p>
                                <p>Kernenergiestraat 19/M12</p>
                                <p>2610 Antwerpen, Belgium</p>
                                <p>Company Number: BE 0793.919.660</p>
                                <p>Email: <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">office@getstrawberrysolutions.com</a></p>
                            </div>
                        </div>

                        {/* Services */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">3. Services</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Strawberry Solutions BV provides digital marketing and consulting services for content creators, including but not limited to:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Multi-platform content strategy and planning</li>
                                    <li>Audience growth and acquisition services</li>
                                    <li>Revenue optimization and monetization consulting</li>
                                    <li>Analytics and performance management</li>
                                    <li>Brand partnership facilitation</li>
                                    <li>Channel management services</li>
                                </ul>
                                <p className="mt-3">Specific services, deliverables, timelines, and fees are outlined in individual service agreements or statements of work.</p>
                            </div>
                        </div>

                        {/* Use of Website */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">4. Use of Website</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>You agree to use our website only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Use the website in any way that violates applicable laws or regulations</li>
                                    <li>Engage in any conduct that restricts or inhibits anyone's use of the website</li>
                                    <li>Attempt to gain unauthorized access to any part of the website</li>
                                    <li>Introduce viruses, malware, or other harmful code</li>
                                    <li>Use automated systems to access the website without permission</li>
                                    <li>Impersonate or misrepresent your affiliation with any person or entity</li>
                                </ul>
                            </div>
                        </div>

                        {/* Intellectual Property */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">5. Intellectual Property Rights</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>The content, features, and functionality of our website and services are owned by Strawberry Solutions BV and are protected by international copyright, trademark, and other intellectual property laws.</p>
                                <p>You may not reproduce, distribute, modify, create derivative works of, publicly display, or otherwise exploit any of our content without our prior written permission.</p>
                                <p>Client work products and deliverables are subject to ownership terms specified in individual service agreements.</p>
                            </div>
                        </div>

                        {/* Client Obligations */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">6. Client Obligations</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>When engaging our services, you agree to:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Provide accurate and complete information</li>
                                    <li>Grant necessary access to accounts and platforms as required</li>
                                    <li>Respond to requests for information in a timely manner</li>
                                    <li>Pay all fees according to agreed payment terms</li>
                                    <li>Comply with all applicable laws and platform terms of service</li>
                                    <li>Not hold us liable for issues arising from inaccurate information provided</li>
                                </ul>
                            </div>
                        </div>

                        {/* Payment Terms */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">7. Payment Terms</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Payment terms, fees, and billing cycles are specified in individual service agreements. General payment terms include:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Fees are due according to the payment schedule in your service agreement</li>
                                    <li>Late payments may incur interest charges as permitted by law</li>
                                    <li>All fees are non-refundable unless otherwise specified in writing</li>
                                    <li>We reserve the right to suspend services for non-payment</li>
                                    <li>You are responsible for all taxes associated with services provided</li>
                                </ul>
                            </div>
                        </div>

                        {/* Service Modifications */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">8. Service Modifications and Termination</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We reserve the right to:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Modify or discontinue services at any time with reasonable notice</li>
                                    <li>Refuse service to anyone for any reason at any time</li>
                                    <li>Terminate services for breach of these terms</li>
                                </ul>
                                <p className="mt-3">Termination terms for ongoing services are specified in individual service agreements.</p>
                            </div>
                        </div>

                        {/* No Guarantees */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">9. No Guarantees of Results</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>While we strive to deliver high-quality services, we cannot guarantee specific results such as:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Specific audience growth numbers</li>
                                    <li>Revenue increases or monetization outcomes</li>
                                    <li>Partnership or sponsorship deals</li>
                                    <li>Algorithm performance or platform changes</li>
                                </ul>
                                <p className="mt-3">Marketing and digital services involve variables beyond our control. Results depend on multiple factors including market conditions, platform algorithms, content quality, and audience behavior.</p>
                            </div>
                        </div>

                        {/* Limitation of Liability */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">10. Limitation of Liability</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>To the maximum extent permitted by law, Strawberry Solutions BV shall not be liable for:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Any indirect, incidental, special, consequential, or punitive damages</li>
                                    <li>Loss of profits, revenue, data, or business opportunities</li>
                                    <li>Any damages arising from the use or inability to use our services</li>
                                    <li>Actions taken by third-party platforms or services</li>
                                </ul>
                                <p className="mt-3">Our total liability shall not exceed the amount paid by you for services in the 12 months preceding the claim.</p>
                            </div>
                        </div>

                        {/* Indemnification */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">11. Indemnification</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>You agree to indemnify, defend, and hold harmless Strawberry Solutions BV from any claims, damages, losses, liabilities, and expenses arising from:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Your use of our services</li>
                                    <li>Your violation of these Terms</li>
                                    <li>Your violation of any third-party rights</li>
                                    <li>Content you provide or actions you take</li>
                                </ul>
                            </div>
                        </div>

                        {/* Confidentiality */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">12. Confidentiality</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Both parties agree to maintain confidentiality of proprietary information shared during the course of services. Confidentiality obligations are detailed in individual service agreements or separate non-disclosure agreements.</p>
                                <p>We will not disclose client information without permission except as required by law.</p>
                            </div>
                        </div>

                        {/* Third-Party Links */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">13. Third-Party Links and Services</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Our website may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of third-party sites. Your use of third-party services is at your own risk.</p>
                            </div>
                        </div>

                        {/* Governing Law */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">14. Governing Law and Jurisdiction</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>These Terms are governed by the laws of Belgium. Any disputes arising from these Terms or our services shall be subject to the exclusive jurisdiction of the courts of Antwerp, Belgium.</p>
                            </div>
                        </div>

                        {/* Dispute Resolution */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">15. Dispute Resolution</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>In the event of a dispute, both parties agree to first attempt to resolve the matter through good faith negotiations. If negotiations fail, disputes may be resolved through mediation or arbitration as mutually agreed, before resorting to litigation.</p>
                            </div>
                        </div>

                        {/* Changes to Terms */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">16. Changes to Terms</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We reserve the right to modify these Terms at any time. We will provide notice of significant changes by posting the updated Terms on our website with a new "Last Updated" date. Continued use of our services after changes constitutes acceptance of the new Terms.</p>
                            </div>
                        </div>

                        {/* Severability */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">17. Severability</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.</p>
                            </div>
                        </div>

                        {/* Entire Agreement */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">18. Entire Agreement</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>These Terms, along with any service agreements and our Privacy Policy, constitute the entire agreement between you and Strawberry Solutions BV regarding the use of our services.</p>
                            </div>
                        </div>

                        {/* Contact */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">19. Contact Information</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>If you have questions about these Terms, please contact us:</p>
                                <div className="ml-4 space-y-1">
                                    <p>Email: <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">office@getstrawberrysolutions.com</a></p>
                                    <p>Address: Kernenergiestraat 19/M12, 2610 Antwerpen, Belgium</p>
                                </div>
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