"use client"
import React, { useState } from 'react';
import { Cloud, MapPin, ChevronLeft, Info, ArrowRightLeft, TrendingUp, Wallet } from 'lucide-react';
import Link from 'next/link';

export default function MarketDetailPage() {
  const [side, setSide] = useState<'yes' | 'no'>('yes');
  const [amount, setAmount] = useState<string>('100');

  const market = {
    title: "내일 오후 2시에 서울 강남구에 비가 올까요?",
    location: "서울 강남구",
    description: "기상청 자동기상관측장비(AWS) 강남 지점의 데이터(2026.03.31 14:00)를 기준으로 하며, 시간당 강수량이 0.5mm 이상 측정될 시 '예'로 처리됩니다.",
    yesRate: 1.85,
    noRate: 2.10
  };

  const expectedProfit = (Number(amount) * (side === 'yes' ? market.yesRate : market.noRate)).toFixed(0);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900 font-sans">
      {/* Navigation - Same as Main */}
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Cloud className="text-blue-600 w-8 h-8 fill-blue-600" />
            <span className="text-xl font-black tracking-tight">WEATHERATE</span>
          </Link>
          <div className="bg-blue-50 px-4 py-2 rounded-full border border-blue-100 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-bold text-blue-700">1,250 P</span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <Link href="/" className="flex items-center gap-1 text-slate-400 hover:text-blue-600 mb-8 text-sm font-bold transition w-fit group">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Markets
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-10">
          {/* Main Info */}
          <div className="space-y-8">
            <section className="bg-white border border-slate-200 rounded-3xl p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[11px] font-black text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {market.location}
                </span>
                <span className="text-xs text-slate-400 font-medium">마감: 2026.03.31 14:00</span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 mb-8 leading-tight">{market.title}</h1>
              
              {/* Chart Area */}
              <div className="h-72 w-full bg-slate-50 rounded-2xl border border-slate-100 flex items-end p-6 gap-2 relative overflow-hidden group">
                 {[30, 45, 35, 60, 55, 75, 45, 65, 80, 50, 40].map((h, i) => (
                   <div key={i} className="flex-1 bg-blue-100 group-hover:bg-blue-200 transition-colors rounded-t-sm" style={{ height: `${h}%` }}></div>
                 ))}
                 <div className="absolute top-6 right-6 flex items-center gap-2 text-xs font-bold text-blue-600 bg-white px-3 py-1.5 rounded-lg shadow-sm border border-slate-100">
                    <TrendingUp className="w-3.5 h-3.5" /> Live Trend
                 </div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Info className="w-4 h-4 text-slate-400" /> 예측 세부 규칙
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{market.description}</p>
            </section>
          </div>

          {/* Betting Panel */}
          <aside>
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sticky top-24 shadow-xl border-t-4 border-t-blue-600">
              <h2 className="text-lg font-bold text-slate-900 mb-6">결과 예측하기</h2>
              
              <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
                <button 
                  onClick={() => setSide('yes')}
                  className={`flex-1 py-3 rounded-lg text-sm font-black transition ${side === 'yes' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >YES</button>
                <button 
                  onClick={() => setSide('no')}
                  className={`flex-1 py-3 rounded-lg text-sm font-black transition ${side === 'no' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >NO</button>
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <label className="text-[10px] text-slate-400 font-black mb-2 block uppercase tracking-widest">금액 입력</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 text-2xl font-black text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">P</span>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 space-y-3 border border-slate-100">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-400 font-medium">현재 배당률</span>
                    <span className={side === 'yes' ? 'text-blue-600' : 'text-red-600'}>{side === 'yes' ? '그렇다' : '아니다'} {side === 'yes' ? market.yesRate : market.noRate}x</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                    <span className="text-sm font-bold text-slate-600">예상 수익</span>
                    <span className={`text-2xl font-black ${side === 'yes' ? 'text-blue-600' : 'text-red-600'}`}>{expectedProfit} P</span>
                  </div>
                </div>
              </div>

              <button className={`w-full py-4 rounded-2xl font-black text-white shadow-lg transition-transform active:scale-[0.98] ${side === 'yes' ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-200' : 'bg-red-600 hover:bg-red-700 shadow-red-200'}`}>
                베팅 승인
              </button>
              <p className="text-[10px] text-slate-400 mt-5 text-center font-medium leading-normal">
                본 예측은 기상청 공식 데이터를 기반으로 정산됩니다.<br/>베팅 시 포인트가 즉시 차감됩니다.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}