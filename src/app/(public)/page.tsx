import { notFound } from "next/navigation";
import connectDB from "@/lib/db";
import { Page, SiteConfig, Slider, Project } from "@/models";
import Link from "next/link";
import { ArrowRight, MapPin, CheckCircle2, PhoneCall, Building2, Trees, Milestone } from "lucide-react";
import LeadSection from "@/components/sections/LeadSection";
import HeroCarousel from "@/components/sections/HeroCarousel";
import { unstable_noStore as noStore } from "next/cache";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  noStore(); // Prevents Next.js Router Cache from holding old fetched DB configurations locally

  let config = null;
  let sliders: any[] = [];
  let projects: any[] = [];

  try {
    await connectDB();
    config = await SiteConfig.findOne().lean();
    const rawSliders = await Slider.find({ isActive: true }).sort({ order: 1 }).lean();
    const rawProjects = await Project.find({ showOnHome: true }).sort({ order: 1 }).lean();

    // Convert Mongoose _id objects to plain readable strings for Client Component props
    sliders = JSON.parse(JSON.stringify(rawSliders));
    projects = JSON.parse(JSON.stringify(rawProjects));
  } catch (err) {
    console.error("HomePage DB Connection Error:", err);
  }

  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl">Database not seeded. Please run the seed script.</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      {/* 1. HERO CAROUSEL */}
      <HeroCarousel sliders={sliders} />

      {/* 2. COMPANY OVERVIEW STATS (WHY US) */}
      <section className="py-16 bg-white border-b border-slate-100 relative z-20 -mt-20 mx-4 md:mx-auto max-w-7xl rounded-3xl shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-[var(--primary)]">
              <Milestone className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-900">30+ Years</h3>
              <p className="text-slate-500 font-medium">Industry Experience</p>
            </div>
          </div>
          <div className="flex items-center space-x-6 md:border-l border-slate-100 md:pl-8">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-blue-600">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-900">Premium</h3>
              <p className="text-slate-500 font-medium">Plotted Developments</p>
            </div>
          </div>
          <div className="flex items-center space-x-6 md:border-l border-slate-100 md:pl-8">
            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-[var(--secondary)]">
              <Trees className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-900">High Yield</h3>
              <p className="text-slate-500 font-medium">Investment Returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED ONGOING PROJECTS */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[var(--secondary)] font-bold tracking-widest uppercase text-sm mb-3 block">Ongoing Developments</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 font-[var(--font-heading)] leading-tight">
              Featured Investment Projects
            </h2>
          </div>
          <Link href="/projects" className="inline-flex items-center text-[var(--primary)] font-bold hover:text-[var(--secondary)] transition-colors group">
            View All Projects <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {projects.map((project: any) => (
            <Link href={`/projects/${project.slug}`} key={project._id.toString()} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-72 overflow-hidden bg-slate-200">
                {project.coverImage ? (
                  <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-600">
                    <Building2 className="w-20 h-20 opacity-20" />
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wide shadow-sm">
                  {project.projectType || "Property"}
                </div>
                <div className="absolute top-4 right-4 bg-green-500 px-4 py-1.5 rounded-full text-xs font-bold text-white uppercase tracking-wide shadow-sm">
                  {project.availability || "Open"}
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6 pt-20">
                  <h3 className="text-3xl font-bold text-white mb-2 font-[var(--font-heading)] group-hover:text-[var(--secondary)] transition-colors">{project.title}</h3>
                  <div className="flex items-center text-slate-300 text-sm">
                    <MapPin className="w-4 h-4 mr-1.5 text-[var(--secondary)]" />
                    {project.location || "Prime Location"}
                  </div>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="text-slate-600 line-clamp-3 mb-6 flex-grow text-lg">
                  {project.shortDescription || project.fullDescription}
                </p>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Investment</span>
                    <span className="font-bold text-[var(--primary)] text-lg">{project.priceRange || "Contact for pricing"}</span>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[var(--primary)] group-hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. ABOUT & HIGHLIGHTS */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--primary)]/10 blur-3xl rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[var(--secondary)]/10 blur-3xl rounded-tr-full" />

        <div className="max-w-7xl mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[var(--secondary)] font-bold tracking-widest uppercase text-sm mb-3 block">Company Profile</span>
            <h2 className="text-4xl md:text-5xl font-black mb-6 font-[var(--font-heading)]">Heaven Garden Infrastructure <span className="text-slate-400 font-light">& Hospitality</span></h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed mb-10">
              <p>
                {config?.companyInfo?.aboutUs || "A fast-growing, dynamic and professionally managed company working in the real estate industry for more than 30 years."}
              </p>
            </div>

            <div className="space-y-4 mb-10">
              {['Early Mover Advantage in Plotted Developments', 'High Return Investment Opportunities', 'Expert Structural and Development Teams', 'Secure Asset Management'].map((highlight, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[var(--secondary)] flex-shrink-0" />
                  <span className="text-slate-200 font-medium">{highlight}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="inline-flex items-center px-8 py-4 bg-[var(--secondary)] text-white font-bold rounded-xl hover:bg-opacity-90 transition-all text-lg shadow-lg">
              Read Our Full Story
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1200&auto=format&fit=crop"
                alt="Real Estate Development"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlay badge */}
            <div className="absolute -bottom-8 -left-8 bg-white text-slate-900 p-8 rounded-[2rem] shadow-2xl max-w-xs border border-slate-100 hidden md:block">
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <PhoneCall className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase">Consult Today</h4>
                  <p className="font-black text-xl">{config?.contact?.phone || "099716 43412"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CATCH LEADS */}
      <LeadSection data={{
        title: "Interested In An Investment?",
        subtitle: "Request Project Brochures",
        description: "Submit your details below and our property consultants will share site layouts, pricing plans, and investment guides directly with you."
      }} />

      <style>{`
        .animate-scale-slow {
          animation: scaleSlow 20s infinite alternate;
        }
        @keyframes scaleSlow {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
      `}</style>
    </main>
  );
}
