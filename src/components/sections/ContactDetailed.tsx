import LeadForm from "@/components/LeadForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

interface ContactDetailedProps {
    data?: any;
    config?: any;
}

export default function ContactDetailed({ data, config }: ContactDetailedProps) {
    const contact = config?.contact || { email: "", phone: "", address: "" };

    // Default values if data is missing
    const heroTitle = data?.heroTitle || "Contact Our Experts";
    const heroSubtitle = data?.heroSubtitle || "With over 30 years of excellence, Heaven Garden provides strategic properties and investment opportunities. Connect with us to discuss your real estate requirements.";
    const sectionSubtitle = data?.sectionSubtitle || "Connect With Us";
    const sectionTitle = data?.sectionTitle || "Professional Real Estate Support At Your Disposal";
    const sectionDescription = data?.sectionDescription || "Our firm operates through multiple strategic locations across the region to ensure accessibility and prompt action. Whether you require a consultation at our principal office or need assistance at the site, we are ready to serve.";

    const locations = data?.locations || [
        {
            name: "Headquarters",
            address: contact.address || "G-19, 2nd Floor, Sector 3,\nNoida, Uttar Pradesh, India - 201301",
            phone: contact.phone || "099716 43412",
            icon: <MapPin className="w-6 h-6" />
        }
    ];

    const mapUrl = data?.mapUrl || config?.contact?.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.298274478793!2d77.3115451!3d28.5900599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb5cdbc45513%3A0xe5f7fb28b2bebbd0!2sSector%203%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";
    const directionsLink = data?.directionsLink || "https://maps.app.goo.gl/YourMapID";

    const faqs = data?.faqs || [
        {
            question: "How soon can I expect a response?",
            answer: "We typically review all inquiries and respond within 24 hours on business days to schedule an initial discussion."
        },
        {
            question: "Do you provide pan-India services?",
            answer: "While we operate primarily in Noida and the surrounding NCR region, we offer investment opportunities and property management across multiple rapidly developing sectors."
        },
        {
            question: "Is my information confidential?",
            answer: "Absolutely. We treat all client communications with the utmost confidentiality, ensuring your information is completely protected."
        },
        {
            question: "What documents should I prepare?",
            answer: "For our initial call, just a brief summary is enough. If we schedule a meeting, we will provide a list of relevant property documents needed for your specific investment."
        }
    ];

    return (
        <main className="bg-slate-50 min-h-screen">
            {/* Header */}
            <section className="bg-[var(--primary)] py-28 text-white text-center px-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--secondary)]/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-xs uppercase tracking-widest rounded-full mb-8">
                        Real Estate Excellence Worldwide
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold font-[var(--font-heading)] mb-8 tracking-tight">
                        {heroTitle}
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        {heroSubtitle}
                    </p>
                </div>
            </section>

            {/* Offices Section */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-block px-4 py-1.5 bg-[var(--secondary)]/10 text-[var(--secondary)] font-bold text-xs uppercase tracking-widest rounded-full mb-6">
                            {sectionSubtitle}
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-[var(--font-heading)]">Our Corporate Office</h2>
                        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                            Providing accessibility across key development districts. Reach us at our headquarters for professional counsel.
                        </p>
                    </div>

                    <div className="flex justify-center">
                        {locations.map((loc: any, idx: number) => (
                            <div key={idx} className="group w-full max-w-md p-8 bg-slate-50 rounded-3xl border border-slate-100 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-2 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <MapPin className="w-24 h-24 -mr-8 -mt-8" />
                                </div>
                                <div className="bg-[var(--secondary)]/10 text-[var(--secondary)] p-4 rounded-2xl w-fit mb-8 group-hover:bg-[var(--secondary)] group-hover:text-white transition-colors duration-500">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4 font-[var(--font-heading)]">{loc.name}</h3>
                                <p className="text-slate-600 mb-6 leading-relaxed whitespace-pre-line text-lg">
                                    {loc.address}
                                </p>
                                <div className="pt-6 border-t border-slate-200 mt-auto">
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <Phone className="w-4 h-4 text-[var(--secondary)]" />
                                        <span className="font-medium">{loc.phone}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Left Column: Map & More Info */}
                    <div className="lg:col-span-7 space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-4xl font-bold text-slate-900 font-[var(--font-heading)] leading-tight">Locate Us On Map</h2>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Our principal office offers easy access to our major sites and development zones.
                            </p>
                        </div>

                        <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-white h-[500px] relative group bg-white shadow-slate-200">
                            <iframe
                                src={mapUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                className="grayscale-[0.5] hover:grayscale-0 transition-all duration-1000"
                            ></iframe>
                            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-slate-900">Headquarters</h4>
                                    <p className="text-sm text-slate-600">Sector 3, Noida, UP</p>
                                </div>
                                <a href={directionsLink} target="_blank" className="bg-[var(--secondary)] text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-[var(--secondary)]/20 hover:scale-105 transition-transform">
                                    Get Directions
                                </a>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                            <div className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100">
                                <Mail className="w-8 h-8 text-blue-600 mb-4" />
                                <h4 className="font-bold text-slate-900 text-xl mb-2">Email Correspondence</h4>
                                <p className="text-slate-600 mb-1">{contact.email || "heavengarden843@gmail.com"}</p>
                                <p className="text-xs text-blue-600/70 font-bold uppercase tracking-wider">Fast Response Guaranteed</p>
                            </div>
                            <div className="p-8 bg-emerald-50/50 rounded-3xl border border-emerald-100">
                                <Clock className="w-8 h-8 text-emerald-600 mb-4" />
                                <h4 className="font-bold text-slate-900 text-xl mb-2">Office Hours</h4>
                                <p className="text-slate-600">Mon–Sun: 9:00 AM – 8:00 PM</p>
                                <p className="text-xs text-emerald-600/70 font-bold uppercase tracking-wider">Always Operational</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-5 relative">
                        <div className="sticky top-8 bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100">
                            <div className="p-8 pb-0">
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Schedule a Consultation</h3>
                                <p className="text-slate-500 mb-0">Fill out the form below and our team will contact you shortly.</p>
                            </div>
                            <LeadForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            {faqs.length > 0 && (
                <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[var(--secondary)] rounded-full blur-[120px]"></div>
                    </div>
                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[var(--font-heading)]">Common Inquiries</h2>
                            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Everything you need to know about initiating your investment journey with us.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {faqs.map((faq: any, idx: number) => (
                                <div key={idx} className="group p-8 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                                    <h4 className="text-xl font-bold text-white mb-4 flex items-start gap-3">
                                        <span className="text-[var(--secondary)] font-serif text-2xl leading-none">Q.</span>
                                        {faq.question}
                                    </h4>
                                    <p className="text-slate-300 leading-relaxed text-lg pl-8">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
