'use client';

import { useState } from 'react';
import Link from 'next/link';
// Import supabase jika sudah di-setup:
// import { supabase } from '../supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Logika login Supabase bisa diletakkan di sini nantinya
    // const { error } = await supabase.auth.signInWithPassword({ email, password });

    setTimeout(() => {
      setLoading(false);
    }, 1000); // Simulasi loading sementara
  };

  return (
    <div className="min-h-screen bg-[#4527a0] font-sans text-white p-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* ── BACKGROUND ABSTRAK (Konsisten dengan halaman utama) ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-[#673ab7] rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute top-[30%] -right-[10%] w-[40%] h-[40%] bg-[#5e35b1] rounded-full blur-[100px] opacity-50"></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-[#311b92] rounded-full blur-[100px] opacity-60"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Tombol Kembali ke Beranda */}
        <div className="mb-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center text-purple-200 hover:text-white transition-colors font-medium text-sm"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Kembali ke Beranda
          </Link>
        </div>

        {/* Kartu Login */}
        <div className="bg-white rounded-[2rem] shadow-2xl p-8 md:p-10 text-gray-800 border border-white/20">
          <div className="flex flex-col items-center mb-8">
            <img
              src="/ChatGPT Image 29 Jun 2026, 19.58.30.png"
              alt="Logo SiMantap"
              className="w-20 h-20 object-contain rounded-2xl mb-4 shadow-sm"
            />
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              SiMantap
            </h2>
            <p className="text-gray-500 font-medium text-center mt-1">
              Silakan masuk untuk mengelola data
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Email Petugas
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@kebumen.go.id"
                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#4527a0] focus:ring-2 focus:ring-[#4527a0]/20 outline-none transition-all text-gray-700 font-medium placeholder:text-gray-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Kata Sandi
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#4527a0] focus:ring-2 focus:ring-[#4527a0]/20 outline-none transition-all text-gray-700 font-medium placeholder:text-gray-400"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4527a0] hover:bg-[#311b92] text-white font-black text-lg py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2 mt-2"
            >
              {loading ? 'Memproses...' : 'Masuk ke Sistem'}
              {!loading && (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
