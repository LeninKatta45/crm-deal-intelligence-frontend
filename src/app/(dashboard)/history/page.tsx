'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Copy, Calendar, ArrowUpRight, Search } from 'lucide-react';
import { toast } from 'sonner';
import ThreeDCard from '@/components/ui-custom/ThreeDCard';
import { Input } from '@/components/ui/input';

export default function HistoryPage() {
    const [generations, setGenerations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/user/history');
                setGenerations(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard");
    };

    const filteredGenerations = generations.filter(gen =>
        (gen.prospect_url && gen.prospect_url.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (gen.goal && gen.goal.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) return <div className="text-white text-center mt-20">Loading history...</div>;

    return (
        <div className="container max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-white/5 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">History</h1>
                    <p className="text-[#A0A0B0]">Your past DM generations</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#606070]" size={16} />
                    <Input
                        placeholder="Search prospects..."
                        className="bg-[#1A1A24] border-white/10 pl-10 text-white placeholder:text-[#606070] focus:ring-[#6366F1]/20 rounded-xl"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGenerations.length > 0 ? (
                    filteredGenerations.map((gen) => (
                        <ThreeDCard key={gen.id} className="bg-[#1A1A24] p-6 rounded-2xl border border-white/5 hover:border-[#6366F1]/30 group flex flex-col h-full">
                            <div className="flex justify-between items-start mb-4 pb-4 border-b border-white/5">
                                <div>
                                    <h3 className="font-semibold text-white truncate max-w-[200px]" title={gen.prospect_url}>
                                        {gen.prospect_url || "Unknown Prospect"}
                                    </h3>
                                    <div className="flex items-center gap-2 text-xs text-[#606070] mt-1">
                                        <Calendar size={12} />
                                        {new Date(gen.created_at).toLocaleDateString()}
                                    </div>
                                </div>
                                <span className="text-[10px] uppercase font-bold bg-[#6366F1]/10 text-[#6366F1] px-2 py-1 rounded">
                                    {gen.goal}
                                </span>
                            </div>

                            <div className="space-y-4 flex-1">
                                {[gen.variant_1, gen.variant_2, gen.variant_3].map((v: any, i: number) => (
                                    <div key={i} className="bg-[#0A0A0F]/50 p-3 rounded-lg border border-white/5 hover:border-[#6366F1]/20 transition-colors relative group/item">
                                        <p className="text-sm text-[#A0A0B0] line-clamp-3 mb-2">{v.dm_text}</p>
                                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5">
                                            <span className="text-[10px] text-[#606070]">{v.strategy}</span>
                                            <button
                                                onClick={() => copyToClipboard(v.dm_text)}
                                                className="text-[#A0A0B0] hover:text-white opacity-0 group-hover/item:opacity-100 transition-opacity"
                                            >
                                                <Copy size={14} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ThreeDCard>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-3xl bg-white/[0.02]">
                        <p className="text-[#A0A0B0]">No history found.</p>
                        <Button variant="link" className="text-[#6366F1]" onClick={() => window.location.href = '/dashboard'}>
                            Generate your first DM
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}


