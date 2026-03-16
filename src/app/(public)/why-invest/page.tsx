import { Metadata } from 'next';
import { Project } from '@/models';
import connectDB from '@/lib/db';
import Link from 'next/link';

export const metadata: Metadata = {
    title: "Why Invest | Heaven Garden",
    description: "Discover why investing in Heaven Garden properties like Jewar Nest and Rukmani City provides high growth potential and safe returns.",
};

export const dynamic = "force-dynamic";

export default async function WhyInvestPage() {
    await connectDB();
    const projects = await Project.find({}).sort({ order: 1 }).lean();

    // Map Jewar Nest directly as user mentioned distinct details for it:
    const jewarNest = projects.find((p: any) => p.slug === 'jewar-nest');
    const otherProjects = projects.filter((p: any) => p.slug !== 'jewar-nest');

    return (
        <main className="bg-slate-50 min-h-screen">
            <section className="bg-[var(--primary)] py-20 text-white text-center px-4">
                <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] mb-4">Why Invest With Us?</h1>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                    We offer lucrative investment opportunities in residential plots, farmland, and resort properties designed for high value appreciation.
                </p>
            </section>

            <div className="max-w-5xl mx-auto px-4 py-16">

                {jewarNest && (
                    <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden mb-12">
                        <div className="bg-[var(--secondary)] text-white px-8 py-4">
                            <h2 className="text-2xl font-[var(--font-heading)] font-bold">Jewar Nest Investment Details</h2>
                        </div>
                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm uppercase text-slate-500 font-bold mb-1">Developer</h4>
                                    <p className="text-slate-900 font-medium">{jewarNest.developer || "Heaven Garden Infrastructure & Hospitality Pvt. Ltd."}</p>
                                </div>
                                <div>
                                    <h4 className="text-sm uppercase text-slate-500 font-bold mb-1">Location</h4>
                                    <p className="text-slate-900 font-medium">Residential Jewar Tapal (Near Jewar International Airport)</p>
                                </div>
                                <div>
                                    <h4 className="text-sm uppercase text-slate-500 font-bold mb-1">Price Range</h4>
                                    <p className="text-[var(--primary)] font-bold">{jewarNest.priceRange || "₹9500 to ₹12000 per square yard"}</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm uppercase text-slate-500 font-bold mb-1">Property Type</h4>
                                    <p className="text-slate-900 font-medium">{jewarNest.projectType || "Residential Plots"}</p>
                                </div>
                                <div>
                                    <h4 className="text-sm uppercase text-slate-500 font-bold mb-1">Availability</h4>
                                    <p className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800 uppercase tracking-wide">
                                        {jewarNest.availability || "Open"}
                                    </p>
                                </div>
                                <div className="pt-4">
                                    <Link href={`/projects/${jewarNest.slug}`} className="inline-block px-6 py-2 bg-[var(--primary)] text-white font-medium rounded hover:bg-opacity-90 transition">
                                        View Project Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <h3 className="text-3xl font-bold font-[var(--font-heading)] text-center mb-8 border-b pb-4">More Investment Opportunities</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {otherProjects.map((proj: any) => (
                        <div key={proj._id.toString()} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center">
                            <h4 className="font-bold text-lg mb-2">{proj.title}</h4>
                            <p className="text-slate-500 text-sm mb-4">{proj.projectType}</p>
                            <Link href={`/projects/${proj.slug}`} className="mt-auto px-4 py-2 border border-[var(--secondary)] text-[var(--secondary)] font-medium rounded hover:bg-[var(--secondary)] hover:text-white transition">
                                Explore
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center bg-blue-50 py-8 px-6 rounded-xl border border-blue-100">
                    <p className="text-lg text-slate-700 font-medium max-w-2xl mx-auto">
                        These projects offer premium investment opportunities in residential plots, farmland, and strategically located resort properties with strong potential returns.
                    </p>
                    <Link href="/contact" className="inline-block mt-6 px-8 py-3 bg-[var(--secondary)] text-white font-bold rounded-lg shadow-lg hover:opacity-90 transition">
                        Speak With An Advisor
                    </Link>
                </div>
            </div>
        </main>
    );
}
