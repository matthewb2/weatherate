import React from 'react';
import { Cloud, Search, MapPin, TrendingUp, Wallet, Bell } from 'lucide-react';
import Link from 'next/link';

const MARKETS = [
  { id: '1', location: "서울 강남구", question: "내일 오후 2시에 비가 올까요?", yes: 1.85, no: 2.10, vol: "15.4k" },
  { id: '2', location: "부산 해운대구", question: "최고 기온이 30도를 넘을까요?", yes: 3.20, no: 1.35, vol: "8.2k" },
  { id: '3', location: "제주 제주시", question: "초속 15m 이상의 강풍이 불까요?", yes: 2.05, no: 1.90, vol: "22.1k" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Cloud className="text-blue-600 w-8 h-8 fill-blue-600" />
            <span className="text-xl font-black tracking-tight text-slate-800">WEATHERATE</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-500">
              <Link href="/" className="text-blue-600 border-b-2 border-blue-600 pb-5 translate-y-[2px]">Markets</Link>
              <Link href="#" className="hover:text-slate-800 transition">Activity</Link>
              <Link href="#" className="hover:text-slate-800 transition">Rankings</Link>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 px-4 py-2 rounded-full border border-blue-100 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-bold text-blue-700">1,250 <span className="text-blue-400 font-medium ml-0.5">P</span></span>
              </div>
              <button className="p-2 hover:bg-slate-100 rounded-full transition">
                <Bell className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">날씨 예측 시장</h1>
          <p className="text-slate-500 font-medium">당신의 지역 날씨 지식을 사용하여 수익을 창출하세요.</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto w-full md:w-auto">
            {['전체', '강수량', '온도', '풍속'].map((tag, i) => (
              <button key={tag} className={`px-5 py-2 rounded-lg text-sm font-bold transition whitespace-nowrap ${i === 0 ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
                {tag}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="마켓 검색..." 
              className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition shadow-sm"
            />
          </div>
        </div>

        {/* Market Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MARKETS.map((m) => (
            <div key={m.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:border-blue-200 transition-all group flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <MapPin className="w-3.5 h-3.5" /> {m.location}
                </div>
                <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" /> {m.vol} P
                </div>
              </div>
              <Link href={`/market/${m.id}`} className="text-lg font-bold text-slate-800 mb-8 leading-snug group-hover:underline decoration-blue-500 decoration-2 underline-offset-4">
                {m.question}
              </Link>
              
              <div className="grid grid-cols-2 gap-3 mt-auto">
                <button className="bg-[#EBFDFF] hover:bg-[#D7F9FF] border border-[#B6F1FF] text-[#006E85] py-3 rounded-xl transition-all font-bold flex flex-col items-center">
                  <span className="text-[10px] opacity-60 mb-0.5">YES</span>
                  <span className="text-lg">{m.yes}x</span>
                </button>
                <button className="bg-[#FFF1F1] hover:bg-[#FFE4E4] border border-[#FFD2D2] text-[#B91C1C] py-3 rounded-xl transition-all font-bold flex flex-col items-center">
                  <span className="text-[10px] opacity-60 mb-0.5">NO</span>
                  <span className="text-lg">{m.no}x</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}