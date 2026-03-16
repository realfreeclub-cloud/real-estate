import LeadForm from "@/components/LeadForm";

export default function BookLeadPage() {
    return (
        <main>
            <section className="bg-[var(--primary)] py-20 text-white text-center px-4">
                <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] mb-4">Request Information</h1>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                    Connect with our property experts to learn more about our ongoing residential and commercial projects.
                </p>
            </section>

            <section className="py-16 px-4">
                <LeadForm />
            </section>
        </main>
    );
}
