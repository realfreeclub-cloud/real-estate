import { Metadata } from 'next';
import { Project } from '@/models';
import connectDB from '@/lib/db';
import { MapPin } from 'lucide-react';

export const metadata: Metadata = {
    title: "Project Attractions | Heaven Garden",
    description: "Discover the amazing nearby attractions to Heaven Garden projects like Jewar Nest, Rukmani City, and The Forestory Farms.",
};

export const dynamic = "force-dynamic";

export default async function AttractionsPage() {
    await connectDB();
    const projects = await Project.find({}).sort({ order: 1 }).lean();

    return (
        <main className="bg-slate-50 min-h-screen">
            <section className="bg-[var(--primary)] py-20 text-white text-center px-4">
                <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] mb-4">Attractions Near Our Projects</h1>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                    Explore the rich surroundings, major development hubs, and spiritual tourist destinations close to our curated investment projects.
                </p>
            </section>

            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project: any) => (
                        <div key={project._id.toString()} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-2xl font-bold text-slate-900 mb-2 font-[var(--font-heading)]">{project.title} Attractions</h3>
                            <div className="flex items-center text-slate-500 mb-6 text-sm">
                                <MapPin className="w-4 h-4 mr-1" />
                                {project.location || "Prime Location"}
                            </div>

                            <ul className="space-y-4 flex-1">
                                {project.attractions && project.attractions.length > 0 ? (
                                    project.attractions.map((attr: string, idx: number) => (
                                        <li key={idx} className="flex items-start">
                                            <span className="text-[var(--secondary)] mr-3 font-bold">•</span>
                                            <span className="text-slate-700">{attr}</span>
                                        </li>
                                    ))
                                ) : (
                                    <li className="text-slate-500 italic">Major city attractions and hubs nearby.</li>
                                )}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
