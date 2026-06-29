import Link from 'next/link';

export default function BitproPage() {
  const menus = [
    { title: 'Database KTT', desc: 'Data master kelompok', icon: 'database' },
    { title: 'Identitas KTT', desc: 'Data legalitas', icon: 'users' },
    { title: 'Monev KTT', desc: 'Monitoring aset', icon: 'trending-up' },
    { title: 'Kegiatan KTT', desc: 'Log aktivitas', icon: 'calendar' },
    {
      title: 'Populasi & Produksi',
      desc: 'Statistik ternak',
      icon: 'pie-chart',
    },
    { title: 'Data Farm', desc: 'Info jenis usaha', icon: 'home' },
  ];

  // Memperbaiki fungsi getIcon dengan Fragment <> agar tidak error
  const getIcon = (name: string) => {
    switch (name) {
      case 'database':
        return (
          <>
            <path d="M12 2c-4 0-8 1.5-8 4v12c0 2.5 4 4 8 4s8-1.5 8-4V6c0-2.5-4-4-8-4Z" />
            <path d="M4 12c0 2.5 4 4 8 4s8-1.5 8-4M4 18c0 2.5 4 4 8 4s8-1.5 8-4" />
          </>
        );
      case 'users':
        return (
          <>
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </>
        );
      case 'trending-up':
        return (
          <>
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </>
        );
      case 'calendar':
        return (
          <>
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </>
        );
      case 'pie-chart':
        return (
          <>
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
            <path d="M22 12A10 10 0 0 0 12 2v10z" />
          </>
        );
      case 'home':
        return (
          <>
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#059669] p-10 font-sans text-white">
      <div className="text-center mb-10">
        <Link
          href="/"
          className="inline-block text-emerald-100 hover:text-white font-bold transition-all"
        >
          ← Kembali ke Beranda
        </Link>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <div className="mb-12">
          <h1 className="text-5xl font-black mb-4">Modul Bitpro</h1>
          <p className="text-xl text-emerald-100">
            Sistem Manajemen Perbibitan dan Produksi Peternakan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {menus.map((menu, index) => (
            <Link
              key={index}
              href={`/bitpro/${menu.title.toLowerCase().replace(/ /g, '-')}`}
              className="bg-white/10 p-8 rounded-[2.5rem] border border-white/20 hover:bg-white/20 transition-all shadow-xl flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  {getIcon(menu.icon)}
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">{menu.title}</h3>
              <p className="text-emerald-100">{menu.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
