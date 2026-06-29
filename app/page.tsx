import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#4527a0] font-sans text-white p-6 md:p-10 flex flex-col items-center relative overflow-hidden">
      {/* ── BACKGROUND ABSTRAK ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-[#673ab7] rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute top-[30%] -right-[10%] w-[40%] h-[40%] bg-[#5e35b1] rounded-full blur-[100px] opacity-50"></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-[#311b92] rounded-full blur-[100px] opacity-60"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-6xl mt-4">
        {/* Header - Logo */}
        <div className="flex flex-col items-center mb-6 mt-2">
          <div className="bg-white/10 p-3 rounded-[3rem] shadow-2xl border border-white/10 backdrop-blur-sm">
            <img
              src="/ChatGPT Image 29 Jun 2026, 19.58.30.png"
              alt="Logo SiMantap"
              className="w-40 h-40 md:w-56 md:h-56 object-contain rounded-[2.5rem]"
            />
          </div>
        </div>

        {/* Main Title & Info (Responsive) */}
        <main className="flex flex-col items-center text-center w-full mb-12 px-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4 tracking-tight">
            Sistem Informasi Manajemen
            <br className="hidden md:block" /> Peternakan Terpadu
          </h1>
          <p className="text-lg md:text-xl font-medium text-purple-200 mb-8">
            Bidang Peternakan dan Kesehatan Hewan
          </p>

          <Link
            href="/login"
            className="bg-white text-[#4527a0] hover:bg-gray-100 font-black px-10 py-4 rounded-full flex items-center gap-3 text-lg transition-transform hover:scale-105 shadow-xl"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
            LOGIN PETUGAS
          </Link>
        </main>

        {/* Modul Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <Link
            href="/bitpro"
            className="bg-emerald-600 p-8 rounded-3xl h-[280px] flex flex-col justify-between shadow-lg hover:bg-emerald-500 transition-all border border-emerald-500"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <svg
                className="w-9 h-9 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="1.5"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-1">Bitpro</h3>
              <p className="text-emerald-50 text-2xl font-semibold">
                Perbibitan & Produksi
              </p>
            </div>
          </Link>

          <Link
            href="/keswan"
            className="bg-blue-600 p-8 rounded-3xl h-[280px] flex flex-col justify-between shadow-lg hover:bg-blue-500 transition-all border border-blue-500"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <svg
                className="w-9 h-9 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="1.5"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-1">Keswan</h3>
              <p className="text-blue-50 text-2xl font-semibold">
                Kesehatan Hewan
              </p>
            </div>
          </Link>

          <Link
            href="/kesmavet"
            className="bg-purple-600 p-8 rounded-3xl h-[280px] flex flex-col justify-between shadow-lg hover:bg-purple-500 transition-all border border-purple-500"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <svg
                className="w-9 h-9 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="1.5"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-1">Kesmavet</h3>
              <p className="text-purple-50 text-2xl font-semibold">
                Kesmas Veteriner
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
