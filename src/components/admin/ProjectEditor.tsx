"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Plus, X } from "lucide-react";
import Link from "next/link";

interface EditorProps {
    id?: string;
}

export default function ProjectEditor({ id }: EditorProps) {
    const isNew = !id;
    const router = useRouter();
    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        projectType: "Residential Plots",
        location: "",
        shortDescription: "",
        fullDescription: "",
        priceRange: "",
        availability: "Open",
        developer: "Heaven Garden Infrastructure & Hospitality Pvt. Ltd.",
        brochureUrl: "",
        coverImage: "",
        features: [] as string[],
        attractions: [] as string[],
        showOnHome: true,
        order: 0,
    });

    const [newFeature, setNewFeature] = useState("");
    const [newAttraction, setNewAttraction] = useState("");

    useEffect(() => {
        if (!isNew && id) {
            fetch(`/api/projects/${id}`)
                .then(res => res.json())
                .then(data => {
                    if (data.error) {
                        alert("Not found");
                        router.push("/admin/projects");
                    } else {
                        setFormData({
                            title: data.title || "",
                            slug: data.slug || "",
                            projectType: data.projectType || "Residential Plots",
                            location: data.location || "",
                            shortDescription: data.shortDescription || "",
                            fullDescription: data.fullDescription || "",
                            priceRange: data.priceRange || "",
                            availability: data.availability || "Open",
                            developer: data.developer || "Heaven Garden Infrastructure & Hospitality Pvt. Ltd.",
                            brochureUrl: data.brochureUrl || "",
                            coverImage: data.coverImage || "",
                            features: data.features || [],
                            attractions: data.attractions || [],
                            showOnHome: data.showOnHome ?? true,
                            order: data.order || 0,
                        });
                    }
                    setLoading(false);
                });
        }
    }, [id, isNew, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const url = isNew ? "/api/projects" : `/api/projects/${id}`;
        const method = isNew ? "POST" : "PUT";

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                router.push("/admin/projects");
                router.refresh();
            } else {
                alert("Failed to save");
            }
        } catch {
            alert("Error saving");
        } finally {
            setSaving(false);
        }
    };

    const addFeature = () => {
        if (newFeature.trim() && !formData.features.includes(newFeature)) {
            setFormData({ ...formData, features: [...formData.features, newFeature.trim()] });
            setNewFeature("");
        }
    };

    const removeFeature = (feat: string) => {
        setFormData({ ...formData, features: formData.features.filter(f => f !== feat) });
    };

    const addAttraction = () => {
        if (newAttraction.trim() && !formData.attractions.includes(newAttraction)) {
            setFormData({ ...formData, attractions: [...formData.attractions, newAttraction.trim()] });
            setNewAttraction("");
        }
    };

    const removeAttraction = (attr: string) => {
        setFormData({ ...formData, attractions: formData.attractions.filter(a => a !== attr) });
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center space-x-4">
                    <Link href="/admin/projects" className="text-slate-500 hover:text-slate-900">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <h1 className="text-3xl font-bold text-slate-900">{isNew ? "New Project" : "Edit Project"}</h1>
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={saving}
                    className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 disabled:opacity-50"
                >
                    {saving ? <Loader2 className="animate-spin w-4 h-4" /> : <Save className="w-4 h-4" />}
                    <span>Save</span>
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-4xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Slug (auto if empty)</label>
                            <input
                                type="text"
                                value={formData.slug}
                                onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded font-mono text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Project Type</label>
                            <select
                                value={formData.projectType}
                                onChange={e => setFormData({ ...formData, projectType: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded bg-white"
                            >
                                <option value="Residential Plots">Residential Plots</option>
                                <option value="Residential Project">Residential Project</option>
                                <option value="Farm Land Development">Farm Land Development</option>
                                <option value="Forest Farm / Resort Farms">Forest Farm / Resort Farms</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                            <input
                                type="text"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Price Range</label>
                            <input
                                type="text"
                                value={formData.priceRange}
                                onChange={e => setFormData({ ...formData, priceRange: e.target.value })}
                                placeholder="e.g. ₹9500 to ₹12000 per sq yd"
                                className="w-full p-2 border border-slate-300 rounded"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Availability</label>
                            <select
                                value={formData.availability}
                                onChange={e => setFormData({ ...formData, availability: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded bg-white"
                            >
                                <option value="Open">Open</option>
                                <option value="Sold Out">Sold Out</option>
                                <option value="Coming Soon">Coming Soon</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Short Description</label>
                        <textarea
                            value={formData.shortDescription}
                            onChange={e => setFormData({ ...formData, shortDescription: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded h-20"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Full Description</label>
                        <textarea
                            value={formData.fullDescription}
                            onChange={e => setFormData({ ...formData, fullDescription: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded h-32"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Features</label>
                            <div className="flex space-x-2 mb-2">
                                <input type="text" value={newFeature} onChange={e => setNewFeature(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addFeature())} className="flex-1 p-2 border rounded" placeholder="Add feature..." />
                                <button type="button" onClick={addFeature} className="bg-slate-200 p-2 rounded hover:bg-slate-300"><Plus className="w-5 h-5" /></button>
                            </div>
                            <ul className="space-y-1 text-sm">
                                {formData.features.map(f => (
                                    <li key={f} className="flex justify-between items-center bg-slate-50 p-2 rounded border">
                                        <span>{f}</span>
                                        <button type="button" onClick={() => removeFeature(f)} className="text-red-500 hover:text-red-700"><X className="w-4 h-4" /></button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Attractions Nearby</label>
                            <div className="flex space-x-2 mb-2">
                                <input type="text" value={newAttraction} onChange={e => setNewAttraction(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addAttraction())} className="flex-1 p-2 border rounded" placeholder="Add attraction..." />
                                <button type="button" onClick={addAttraction} className="bg-slate-200 p-2 rounded hover:bg-slate-300"><Plus className="w-5 h-5" /></button>
                            </div>
                            <ul className="space-y-1 text-sm">
                                {formData.attractions.map(a => (
                                    <li key={a} className="flex justify-between items-center bg-slate-50 p-2 rounded border">
                                        <span>{a}</span>
                                        <button type="button" onClick={() => removeAttraction(a)} className="text-red-500 hover:text-red-700"><X className="w-4 h-4" /></button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Cover Image URL</label>
                            <input
                                type="text"
                                value={formData.coverImage}
                                onChange={e => setFormData({ ...formData, coverImage: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Brochure Download URL</label>
                            <input
                                type="text"
                                value={formData.brochureUrl}
                                onChange={e => setFormData({ ...formData, brochureUrl: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Sort Order</label>
                            <input
                                type="number"
                                value={formData.order}
                                onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                className="w-full p-2 border border-slate-300 rounded"
                            />
                        </div>
                        <div className="flex items-center pt-6">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.showOnHome}
                                    onChange={e => setFormData({ ...formData, showOnHome: e.target.checked })}
                                    className="w-4 h-4"
                                />
                                <span className="text-slate-700 font-medium">Show on Homepage</span>
                            </label>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
