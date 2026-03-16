"use client";

import { useEffect, useState } from "react";
import { User, Mail, Phone, Briefcase, MessageSquare, Clock } from "lucide-react";

export default function LeadsAdmin() {
    const [leads, setLeads] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchLeads = async () => {
        try {
            const res = await fetch("/api/leads");
            const data = await res.json();
            setLeads(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeads();
    }, []);

    const updateStatus = async (id: string, status: string) => {
        try {
            await fetch(`/api/leads/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            fetchLeads();
        } catch (err) {
            alert("Failed to update status");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this lead?")) return;
        await fetch(`/api/leads/${id}`, { method: "DELETE" });
        fetchLeads();
    };

    if (loading) return <div className="p-8">Loading...</div>;

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'New': return 'bg-cyan-100 text-cyan-700';
            case 'Contacted': return 'bg-blue-100 text-blue-700';
            case 'Qualified': return 'bg-yellow-100 text-yellow-700';
            case 'Converted': return 'bg-green-100 text-green-700';
            case 'Lost': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Leads</h1>
                <div className="text-sm text-slate-500">
                    Total: <span className="font-bold text-slate-900">{leads.length}</span>
                </div>
            </div>

            <div className="space-y-4">
                {leads.map((lead) => (
                    <div key={lead._id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-grow">
                                <div className="flex items-center gap-3 mb-3">
                                    <h3 className="text-xl font-bold text-slate-900">{lead.name}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyles(lead.status)}`}>
                                        {lead.status}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600">
                                    <div className="flex items-center">
                                        <Mail className="w-4 h-4 mr-2 text-slate-400" />
                                        {lead.email}
                                    </div>
                                    <div className="flex items-center">
                                        <Phone className="w-4 h-4 mr-2 text-slate-400" />
                                        {lead.phone}
                                    </div>
                                    {lead.projectName && (
                                        <div className="flex items-center col-span-2">
                                            <Briefcase className="w-4 h-4 mr-2 text-slate-400" />
                                            Interested in: <span className="font-bold ml-1">{lead.projectName}</span>
                                        </div>
                                    )}
                                    {lead.teamMember && (
                                        <div className="flex items-center col-span-2 mt-1">
                                            <User className="w-4 h-4 mr-2 text-slate-400" />
                                            Preferred Person: <span className="font-bold ml-1">{lead.teamMember}</span>
                                        </div>
                                    )}
                                </div>

                                {lead.message && (
                                    <div className="mt-3 p-3 bg-slate-50 rounded-lg">
                                        <div className="flex items-start">
                                            <MessageSquare className="w-4 h-4 mr-2 text-slate-400 mt-0.5" />
                                            <p className="text-sm text-slate-700">{lead.message}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-center mt-3 text-xs text-slate-400">
                                    <Clock className="w-3 h-3 mr-1" />
                                    Submitted: {new Date(lead.createdAt).toLocaleString()}
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2 pt-4 border-t border-slate-100 flex-wrap">
                            <button onClick={() => updateStatus(lead._id, 'New')} className="px-3 py-1.5 text-xs font-medium rounded bg-cyan-100 text-cyan-700 hover:bg-cyan-200">
                                Set New
                            </button>
                            <button onClick={() => updateStatus(lead._id, 'Contacted')} className="px-3 py-1.5 text-xs font-medium rounded bg-blue-100 text-blue-700 hover:bg-blue-200">
                                Contacted
                            </button>
                            <button onClick={() => updateStatus(lead._id, 'Qualified')} className="px-3 py-1.5 text-xs font-medium rounded bg-yellow-100 text-yellow-700 hover:bg-yellow-200">
                                Qualified
                            </button>
                            <button onClick={() => updateStatus(lead._id, 'Converted')} className="px-3 py-1.5 text-xs font-medium rounded bg-green-100 text-green-700 hover:bg-green-200">
                                Converted
                            </button>
                            <button onClick={() => updateStatus(lead._id, 'Lost')} className="px-3 py-1.5 text-xs font-medium rounded bg-red-100 text-red-700 hover:bg-red-200">
                                Lost
                            </button>
                            <button onClick={() => handleDelete(lead._id)} className="ml-auto px-3 py-1.5 text-xs font-medium rounded bg-slate-100 text-slate-700 hover:bg-slate-200">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

                {leads.length === 0 && (
                    <div className="text-center py-16 text-slate-400">
                        <User className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p>No leads yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
