'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function DashboardPage() {
  const router = useRouter();
  const [sites, setSites] = useState<any[]>([]);

  const fetchSites = async () => {
    const { data } = await supabase.from('user_sites').select('*').order('updated_at', { ascending: false });
    if (data) setSites(data);
  };

  useEffect(() => { fetchSites(); }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-10 text-white">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Site Management Console</h1>
          <button onClick={() => router.push('/admin/builder')} className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-500">Create New Project</button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sites.map((site) => (
            <div key={site.id} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <h3 className="text-xl font-bold mb-4">/{site.site_slug}</h3>
              <div className="flex gap-2">
                <button onClick={() => router.push(`/admin/builder?edit=${site.site_slug}`)} className="flex-1 bg-slate-800 py-2 rounded-lg text-xs">Edit</button>
                <button onClick={() => window.open(`/site/${site.site_slug}`, '_blank')} className="flex-1 bg-emerald-700 py-2 rounded-lg text-xs">Preview</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}