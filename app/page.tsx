'use client';

import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white font-sans">
      <div className="text-center space-y-4 p-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl max-w-sm w-full">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          🚀 Web Builder Pro
        </h1>
        <p className="text-sm text-slate-400">
          ระบบจัดการและสร้างหน้าเซลเพจเว็บไซต์ของพี่บ่าว
        </p>
        <button 
          onClick={() => router.push('/dashboard')} 
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-xl text-sm transition shadow-lg shadow-blue-600/20"
        >
          📊 เข้าสู่แดชบอร์ดจัดการเว็บไซต์
        </button>
      </div>
    </div>
  );
}