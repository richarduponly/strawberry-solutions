import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'
import {JSX} from "react";

export default function Privacy(): JSX.Element {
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
                            <Shield className="h-10 w-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-100">Privacy Policy</h1>
                        </div>
                        <p className="text-gray-400">How we collect, use, and protect your personal information</p>
                    </div>

                    <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-8 md:p-12 space-y-8">

                        {/* Introduction */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">1. Introduction</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Strawberry Solutions BV ("we", "us", or "our") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we handle your personal information when you visit our website or use our services.</p>
                                <p>This policy is in accordance with the General Data Protection Regulation (GDPR) and Belgian data protection laws.</p>
                            </div>
                        </div>

                        {/* Data Controller */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">2. Data Controller</h2>
                            <div className="text-gray-400 space-y-2">
                                <p className="font-semibold text-gray-300">Strawberry Solutions BV</p>
                                <p>Kernenergiestraat 19/M12</p>
                                <p>2610 Antwerpen, Belgium</p>
                                <p>Company Number: BE 0793.919.660</p>
                                <p>Email: <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">office@getstrawberrysolutions.com</a></p>
                            </div>
                        </div>

                        {/* Data We Collect */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">3. Data We Collect</h2>
                            <div className="text-gray-400 space-y-4">
                                <p>We may collect and process the following types of personal data:</p>

                                <div>
                                    <h3 className="text-gray-300 font-semibold mb-2">3.1 Information You Provide</h3>
                                    <ul className="list-disc list-inside space-y-1 ml-4">
                                        <li>Contact information (name, email address, phone number)</li>
                                        <li>Business information (company name, website, social media profiles)</li>
                                        <li>Communication preferences</li>
                                        <li>Any other information you choose to provide when contacting us</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-gray-300 font-semibold mb-2">3.2 Information Collected Automatically</h3>
                                    <ul className="list-disc list-inside space-y-1 ml-4">
                                        <li>IP address and browser information</li>
                                        <li>Device information and operating system</li>
                                        <li>Pages visited and time spent on our website</li>
                                        <li>Referring website addresses</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* How We Use Your Data */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">4. How We Use Your Data</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We use your personal data for the following purposes:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>To provide and improve our services</li>
                                    <li>To respond to your inquiries and communicate with you</li>
                                    <li>To send marketing communications (with your consent)</li>
                                    <li>To analyze website usage and improve user experience</li>
                                    <li>To comply with legal obligations</li>
                                    <li>To protect our rights and prevent fraud</li>
                                </ul>
                            </div>
                        </div>

                        {/* Legal Basis */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">5. Legal Basis for Processing</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We process your personal data based on:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li><span className="text-gray-300 font-medium">Consent:</span> When you have given explicit consent for specific processing activities</li>
                                    <li><span className="text-gray-300 font-medium">Contract:</span> When processing is necessary to fulfill a contract with you</li>
                                    <li><span className="text-gray-300 font-medium">Legitimate Interests:</span> When we have a legitimate business interest</li>
                                    <li><span className="text-gray-300 font-medium">Legal Obligation:</span> When required by law</li>
                                </ul>
                            </div>
                        </div>

                        {/* Data Sharing */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">6. Data Sharing and Disclosure</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We do not sell your personal data. We may share your data with:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Service providers who assist in our operations (hosting, email services, analytics)</li>
                                    <li>Professional advisors (lawyers, accountants)</li>
                                    <li>Law enforcement or regulatory authorities when required by law</li>
                                    <li>Third parties in connection with business transfers or acquisitions</li>
                                </ul>
                                <p className="mt-3">All third parties are required to protect your data in accordance with applicable laws.</p>
                            </div>
                        </div>

                        {/* Data Retention */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">7. Data Retention</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We retain your personal data only as long as necessary for the purposes outlined in this policy, or as required by law. Retention periods vary depending on:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>The nature of the data and purpose of collection</li>
                                    <li>Legal and regulatory requirements</li>
                                    <li>Our legitimate business interests</li>
                                </ul>
                                <p className="mt-3">When data is no longer needed, we securely delete or anonymize it.</p>
                            </div>
                        </div>

                        {/* Your Rights */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">8. Your Rights Under GDPR</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Under the GDPR, you have the following rights:</p>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li><span className="text-gray-300 font-medium">Right of Access:</span> Request copies of your personal data</li>
                                    <li><span className="text-gray-300 font-medium">Right to Rectification:</span> Request correction of inaccurate data</li>
                                    <li><span className="text-gray-300 font-medium">Right to Erasure:</span> Request deletion of your data ("right to be forgotten")</li>
                                    <li><span className="text-gray-300 font-medium">Right to Restriction:</span> Request limitation of processing</li>
                                    <li><span className="text-gray-300 font-medium">Right to Data Portability:</span> Request transfer of your data</li>
                                    <li><span className="text-gray-300 font-medium">Right to Object:</span> Object to certain types of processing</li>
                                    <li><span className="text-gray-300 font-medium">Right to Withdraw Consent:</span> Withdraw consent at any time</li>
                                </ul>
                                <p className="mt-3">To exercise these rights, contact us at <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">office@getstrawberrysolutions.com</a></p>
                            </div>
                        </div>

                        {/* Cookies */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">9. Cookies and Tracking</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Our website may use cookies and similar technologies to enhance user experience and analyze website traffic. You can control cookie preferences through your browser settings.</p>
                                <p>We may use:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li><span className="text-gray-300 font-medium">Essential Cookies:</span> Required for website functionality</li>
                                    <li><span className="text-gray-300 font-medium">Analytics Cookies:</span> To understand how visitors use our site</li>
                                    <li><span className="text-gray-300 font-medium">Marketing Cookies:</span> To deliver relevant advertising (with consent)</li>
                                </ul>
                            </div>
                        </div>

                        {/* Data Security */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">10. Data Security</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>
                            </div>
                        </div>

                        {/* International Transfers */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">11. International Data Transfers</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Your data may be transferred to and processed in countries outside the European Economic Area (EEA). When this occurs, we ensure appropriate safeguards are in place, such as:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>EU Standard Contractual Clauses</li>
                                    <li>Adequacy decisions by the European Commission</li>
                                    <li>Other legally approved transfer mechanisms</li>
                                </ul>
                            </div>
                        </div>

                        {/* Children's Privacy */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">12. Children's Privacy</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal data from children. If you believe we have collected data from a child, please contact us immediately.</p>
                            </div>
                        </div>

                        {/* Changes to Policy */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">13. Changes to This Policy</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>We may update this privacy policy from time to time. We will notify you of significant changes by posting the new policy on this page and updating the "Last Updated" date below.</p>
                            </div>
                        </div>

                        {/* Contact and Complaints */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-4">14. Contact Us and Complaints</h2>
                            <div className="text-gray-400 space-y-3">
                                <p>If you have questions about this privacy policy or wish to exercise your rights, contact us:</p>
                                <div className="ml-4 space-y-1">
                                    <p>Email: <a href="mailto:office@getstrawberrysolutions.com" className="text-purple-400 hover:text-purple-300 transition-colors">office@getstrawberrysolutions.com</a></p>
                                    <p>Address: Kernenergiestraat 19/M12, 2610 Antwerpen, Belgium</p>
                                </div>
                                <p className="mt-3">You also have the right to lodge a complaint with the Belgian Data Protection Authority:</p>
                                <div className="ml-4 space-y-1">
                                    <p className="font-medium text-gray-300">Gegevensbeschermingsautoriteit (GBA)</p>
                                    <p>Drukpersstraat 35, 1000 Brussels, Belgium</p>
                                    <p>Website: <a href="https://www.gegevensbeschermingsautoriteit.be" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition-colors">www.gegevensbeschermingsautoriteit.be</a></p>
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