import { Metadata } from 'next';
import connectDB from '@/lib/db';
import { getSiteConfig } from '@/lib/config';
import { Target, TrendingUp, Handshake, Building2 } from 'lucide-react';

export const metadata: Metadata = {
    title: "About Us | Heaven Garden",
    description: "Learn more about Heaven Garden Infrastructure & Hospitality Pvt. Ltd., a dynamic real estate company driven by Mr. Om Prakash Nagpal.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
    await connectDB();
    const config = await getSiteConfig();

    return (
        <main className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <section className="bg-[var(--primary)] py-20 text-white text-center px-4">
                <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] mb-4">About Us</h1>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                    30+ Years of Excellence in the Real Estate Industry.
                </p>
            </section>

            <div className="max-w-5xl mx-auto px-4 py-16 space-y-20">
                {/* Company Overview */}
                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-slate-100 flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-3xl font-[var(--font-heading)] font-bold text-slate-900 border-b-4 border-[var(--secondary)] inline-block pb-2">Company Overview</h2>
                        <div className="space-y-4 text-slate-700 text-lg leading-relaxed">
                            <p><strong>{config?.companyInfo?.name || "Heaven Garden Infrastructure & Hospitality Pvt. Ltd."}</strong> (Unit of Mahavir Associate) is a fast-growing, dynamic, and professionally managed company working in the real estate industry for more than 30 years.</p>
                            <p>The company focuses on plotted land development and residential projects, providing investment opportunities with strong returns for customers. With its early mover advantage in plotted developments, the company has successfully delivered valuable real estate investment opportunities to a wide range of clients.</p>
                        </div>
                    </div>
                    <div className="w-full md:w-1/3 bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                        <div className="w-20 h-20 bg-[var(--secondary)] rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-xl">
                            <Building2 className="w-10 h-10" />
                        </div>
                        <h3 className="font-bold text-xl text-slate-900">{config?.companyInfo?.founderName || "Mr. Om Prakash Nagpal"}</h3>
                        <p className="text-[var(--secondary)] font-medium mb-2">Founder & Managing Director</p>
                        <p className="text-sm text-slate-500">{config?.companyInfo?.experience || "30+ Years in Real Estate Industry"}</p>
                    </div>
                </div>

                {/* Core Strengths */}
                <div>
                    <h2 className="text-3xl font-[var(--font-heading)] font-bold text-center text-slate-900 mb-12">Our Pillars of Strength</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-lg transition">
                            <Target className="w-12 h-12 text-[var(--secondary)] mx-auto mb-4" />
                            <h3 className="font-bold text-xl mb-2">Strong Focus</h3>
                            <p className="text-slate-600">Specialized in plotted land development with massive future growth potential.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-lg transition">
                            <TrendingUp className="w-12 h-12 text-[var(--secondary)] mx-auto mb-4" />
                            <h3 className="font-bold text-xl mb-2">High Returns</h3>
                            <p className="text-slate-600">Delivering highly profitable investment opportunities to an esteemed clientele.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-lg transition">
                            <Handshake className="w-12 h-12 text-[var(--secondary)] mx-auto mb-4" />
                            <h3 className="font-bold text-xl mb-2">Early Mover</h3>
                            <p className="text-slate-600">Strategic acquisitions offering early mover advantage to our investors.</p>
                        </div>
                    </div>
                </div>

                {/* Divisions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* The Forestory */}
                    <div className="bg-emerald-50 rounded-3xl p-8 md:p-10 border border-emerald-100 shadow-sm">
                        <div className="text-emerald-700 font-bold tracking-widest uppercase text-sm mb-2">Hospitality Division</div>
                        <h3 className="text-3xl font-[var(--font-heading)] font-bold text-slate-900 mb-4">The Forestory</h3>
                        <p className="text-slate-700 mb-6 text-lg">
                            The Forestory Hotel & Resorts handles hospitality services including resort and forest farm development.
                        </p>
                        <p className="text-slate-700 mb-6">
                            Founded by <strong>Mr. Anshul Nagpal</strong>, the division focuses on developing nature-based resort properties and farm developments. The company continues to expand its portfolio through strategic partnerships and structured investments aimed at long-term growth.
                        </p>
                    </div>

                    {/* A.V. Marketing */}
                    <div className="bg-blue-50 rounded-3xl p-8 md:p-10 border border-blue-100 shadow-sm">
                        <div className="text-blue-700 font-bold tracking-widest uppercase text-sm mb-2">Sister Company</div>
                        <h3 className="text-3xl font-[var(--font-heading)] font-bold text-slate-900 mb-4">A.V. Marketing</h3>
                        <p className="text-slate-700 mb-6 text-lg">
                            An integral part of the overarching group focused on holistic growth.
                        </p>
                        <p className="text-slate-700 mb-6">
                            A.V. Marketing deals successfully in product line services, ensuring diverse operations and robust supply chain models complement the group's core real estate and hospitality interests.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
