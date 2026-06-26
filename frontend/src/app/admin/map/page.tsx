"use client";

import { useState, useEffect } from "react";
import { Filter, Search, Map as MapIcon, Layers, Loader2 } from "lucide-react";
import { fetchAPI } from "@/lib/api";

export default function MapView() {
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [filterWard, setFilterWard] = useState("All Wards");
  const [filterStatus, setFilterStatus] = useState("All Statuses");
  const [openCount, setOpenCount] = useState(0);
  const [complaints, setComplaints] = useState<any[]>([]);

  useEffect(() => {
    const loadComplaints = async () => {
      try {
        const data = await fetchAPI('/api/complaints');
        setComplaints(data);
        setOpenCount(data.filter((c: any) => c.status === 'open' || c.status === 'escalated').length);
      } catch (err) {
        console.error('Failed to load complaint data for map:', err);
      }
    };
    loadComplaints();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]';
      case 'in_progress': return 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.8)]';
      case 'assigned': return 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]';
      case 'resolved': return 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)]';
      case 'escalated': return 'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]';
      default: return 'bg-slate-500 shadow-[0_0_15px_rgba(148,163,184,0.8)]';
    }
  };

  // Generate pseudo-random positions for pins based on complaint data
  const getPinPosition = (index: number) => {
    const positions = [
      { top: '20%', left: '30%' },
      { top: '30%', left: '50%' },
      { top: '45%', left: '25%' },
      { top: '60%', left: '60%' },
      { top: '75%', left: '40%' },
      { top: '35%', left: '70%' },
      { top: '55%', left: '35%' },
      { top: '25%', left: '65%' },
    ];
    return positions[index % positions.length];
  };

  return (
    <div className="space-y-6 pt-6 min-h-[calc(100vh-64px)] selection:bg-orange-500 selection:text-white flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">Live Analytics Map</h1>
            <p className="text-slate-400 mt-1 font-medium">New Delhi Civic Zones</p>
        </div>
        <div className="flex bg-slate-900 rounded-xl border border-slate-800 p-1 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
            <button className="bg-slate-800 text-white font-bold py-2 px-4 rounded-lg shadow-sm transition-colors text-sm flex items-center space-x-2 border border-slate-700">
                <MapIcon size={16} /><span>Heatmap</span>
            </button>
            <button className="text-slate-400 hover:text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm hover:bg-slate-800/50 flex items-center space-x-2">
                <Layers size={16} /><span>Satellite</span>
            </button>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-800 overflow-hidden flex-1 flex flex-col ring-1 ring-orange-500/20">
        
        {/* Top Filters Row */}
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4">
                <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="bg-slate-900 border border-slate-700 text-white text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-500/50 font-semibold cursor-pointer">
                    <option>All Categories</option>
                    <option>Garbage</option>
                    <option>Drainage</option>
                    <option>Pothole</option>
                    <option>Water Leak</option>
                    <option>Streetlight</option>
                </select>
                <select value={filterWard} onChange={(e) => setFilterWard(e.target.value)} className="bg-slate-900 border border-slate-700 text-white text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-500/50 font-semibold cursor-pointer">
                    <option>All Wards</option>
                    <option>Ward 42</option>
                    <option>Ward 18</option>
                    <option>Ward 55</option>
                    <option>Connaught Place</option>
                </select>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="bg-slate-900 border border-slate-700 text-white text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-500/50 font-semibold cursor-pointer">
                    <option>All Statuses</option>
                    <option>Open Only</option>
                    <option>In Progress</option>
                </select>
            </div>
            
            <div className="bg-orange-500/10 text-orange-400 border border-orange-500/20 px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                <span>{openCount} Open Complaints</span>
            </div>
        </div>

        {/* Map Area */}
        <div className="relative flex-1 bg-slate-950 min-h-[500px] overflow-hidden">
            <div className="absolute inset-0 bg-slate-950/80 pointer-events-none z-10" style={{backgroundImage: 'radial-gradient(circle at center, transparent 0%, #020617 100%)'}}></div>
            
            <iframe 
                width="100%" 
                height="100%" 
                style={{border:0, filter: 'invert(100%) hue-rotate(180deg) contrast(120%) opacity(0.8)'}} 
                loading="lazy" 
                allowFullScreen 
                referrerPolicy="no-referrer-when-downgrade" 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112064.24949162955!2d77.10659020993078!3d28.62739281358782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1715012345678!5m2!1sen!2sin">
            </iframe>

            {/* Dynamic complaint pins from real data */}
            {complaints.slice(0, 8).map((c: any, i: number) => {
              const pos = getPinPosition(i);
              return (
                <div
                  key={c.id || i}
                  className={`absolute w-5 h-5 rounded-full border-[3px] border-slate-900 z-20 ${getStatusColor(c.status)}`}
                  style={{ top: pos.top, left: pos.left }}
                  title={`${c.ticket_id} - ${c.category}`}
                ></div>
              );
            })}

            {complaints.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 bg-orange-500 rounded-full border-4 border-slate-900 shadow-[0_0_20px_rgba(249,115,22,0.8)] animate-bounce relative">
                        <div className="absolute -inset-4 bg-orange-500/20 rounded-full animate-ping"></div>
                    </div>
                </div>
              </div>
            )}

            {/* Map Legend */}
            <div className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.8)] z-30">
                <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3">Status Legend</h4>
                <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                        <div className="w-3.5 h-3.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                        <span className="text-slate-300 text-sm font-semibold">Open</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="w-3.5 h-3.5 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.8)]"></div>
                        <span className="text-slate-300 text-sm font-semibold">In Progress</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
                        <span className="text-slate-300 text-sm font-semibold">Assigned</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                        <span className="text-slate-300 text-sm font-semibold">Resolved</span>
                    </div>
                </div>
            </div>
            
        </div>
      </div>
    </div>
  );
}
