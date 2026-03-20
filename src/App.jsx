import React, { useState, useEffect } from 'react';
import {
  Code2,
  ShieldCheck,
  TrendingUp,
  CalendarDays,
  LayoutDashboard,
  Database,
  MessageSquare,
  PenTool,
  Terminal,
  Rocket,
  ArrowRight,
  Menu,
  X,
  Star,
  CheckCircle2,
  Lock
} from 'lucide-react';

// ==========================================
// DATA CONSTANTS (Mudah diedit oleh Marketing)
// ==========================================

const FEATURES_DATA = [
  {
    icon: Code2, iconColor: "text-indigo-400",
    title: "Custom Development",
    desc: "Kami tidak menggunakan template murahan. Setiap baris kode ditulis khusus untuk menyelesaikan masalah unik bisnis Anda."
  },
  {
    icon: TrendingUp, iconColor: "text-purple-400",
    title: "Scalable Architecture",
    desc: "Aplikasi dirancang untuk menangani ribuan hingga jutaan pengguna tanpa mengorbankan kecepatan dan performa."
  },
  {
    icon: ShieldCheck, iconColor: "text-emerald-400",
    title: "Secure by Default",
    desc: "Keamanan data adalah prioritas. Kami menerapkan enkripsi standar industri dan best practices keamanan web."
  }
];

const USE_CASES_DATA = [
  {
    icon: CalendarDays, iconColor: "text-indigo-400",
    title: "Sistem Booking & Reservasi",
    desc: "Kelola jadwal, antrean, dan pembayaran klien secara otomatis 24/7."
  },
  {
    icon: LayoutDashboard, iconColor: "text-purple-400",
    title: "Dashboard Admin & Analitik",
    desc: "Pantau performa bisnis, penjualan, dan metrik penting dalam satu layar interaktif."
  },
  {
    icon: Database, iconColor: "text-pink-400",
    title: "Aplikasi Internal Bisnis (ERP/CRM)",
    desc: "Sistem manajemen inventaris, HR, hingga manajemen pelanggan khusus perusahaan Anda."
  }
];

const PROCESS_DATA = [
  { number: "01", icon: MessageSquare, title: "Diskusi & Planning", desc: "Menganalisis kebutuhan bisnis, target user, dan merumuskan spesifikasi fitur secara detail." },
  { number: "02", icon: PenTool, title: "UI/UX Design", desc: "Membuat wireframe dan desain visual interaktif sebelum penulisan kode dimulai." },
  { number: "03", icon: Terminal, title: "Development", desc: "Siklus koding yang agile (sprints). Anda dapat melihat progress di server staging kami." },
  { number: "04", icon: Rocket, title: "Testing & Launch", desc: "QA menyeluruh, optimasi performa, setup domain/server, hingga produk siap rilis." }
];

const PORTFOLIO_DATA = [
  {
    tag: "Fintech / Dashboard",
    title: "Sistem Manajemen Keuangan Korporat",
    metric: "+150%", metricDesc: "Efisiensi Waktu Rekonsiliasi",
    gradient: "from-blue-600/20 to-indigo-600/20", borderColor: "border-blue-500/30"
  },
  {
    tag: "SaaS / EdTech",
    title: "Platform E-Learning & Sertifikasi",
    metric: "50k+", metricDesc: "Pengguna Aktif Bulanan",
    gradient: "from-purple-600/20 to-pink-600/20", borderColor: "border-purple-500/30"
  }
];

const TESTIMONIALS_DATA = [
  { name: "Budi Santoso", role: "CEO, LogistikPro", quote: "Komunikasi sangat lancar dan transparan. Web app kami selesai tepat waktu dengan kualitas UI/UX yang melebihi ekspektasi." },
  { name: "Siska Amanda", role: "Founder, Klinik Sehat", quote: "Migrasi dari sistem manual ke digital terasa sangat mudah berkat pendampingan tim. Server stabil meski trafik sedang tinggi." },
  { name: "Reza Pahlevi", role: "CTO, FinTech Jago", quote: "Fitur custom dashboard analitiknya sangat membantu kami dalam mengambil keputusan bisnis dengan lebih cepat dan akurat." }
];


// ==========================================
// MAIN COMPONENT
// ==========================================

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for navbar (Optimized with debounce & passive true)
  useEffect(() => {
    let debounceTimer;
    const handleScroll = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        setIsScrolled(window.scrollY > 20);
      }, 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('form-konsultasi')?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 font-sans selection:bg-indigo-500/30 overflow-x-hidden relative">

      {/* --- Floating WhatsApp Button --- */}
      <a href="https://wa.me/6285694318667" target="_blank" rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center gap-2 group">
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-300 ease-in-out whitespace-nowrap font-medium text-sm pl-0 group-hover:pl-1">
          Chat WhatsApp
        </span>
      </a>

      {/* --- Navigation --- */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-[#030712]/90 backdrop-blur-md border-b border-white/10 py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-white">DevStack<span className="text-[#8b5cf6]">.id</span></span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#layanan" className="hover:text-white transition-colors">Layanan</a>
            <a href="#proses" className="hover:text-white transition-colors">Proses</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#testimoni" className="hover:text-white transition-colors">Testimoni</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Login</button>
            <button onClick={scrollToForm} className="px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-full transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40">
              Konsultasi Gratis
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-slate-300" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* --- Mobile Menu --- */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#030712]/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col gap-6">
          <a href="#layanan" className="text-2xl font-semibold text-white" onClick={() => setMobileMenuOpen(false)}>Layanan</a>
          <a href="#proses" className="text-2xl font-semibold text-white" onClick={() => setMobileMenuOpen(false)}>Proses</a>
          <a href="#portfolio" className="text-2xl font-semibold text-white" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
          <a href="#testimoni" className="text-2xl font-semibold text-white" onClick={() => setMobileMenuOpen(false)}>Testimoni</a>
          <div className="mt-8 flex flex-col gap-4">
            <button className="w-full py-4 rounded-xl border border-white/10 text-white font-medium">Login</button>
            <button onClick={scrollToForm} className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-lg shadow-indigo-500/25">Konsultasi Gratis</button>
          </div>
        </div>
      )}

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 w-full flex flex-col items-center text-center">
        {/* Glowing Background Orbs (Optimized with transform-gpu will-change-transform) */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] -z-10 pointer-events-none transform-gpu will-change-transform"></div>
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] -z-10 pointer-events-none transform-gpu will-change-transform"></div>

        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-indigo-300 mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
            Tingkatkan efisiensi bisnis Anda hari ini
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Bangun Web App Sesuai <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Kebutuhan Bisnis Kamu
            </span>
          </h1>

          {/* Improved Copywriting (CRO) */}
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
            Hemat ratusan jam kerja manual dan tingkatkan skala bisnis Anda dengan aplikasi web custom yang cepat, aman, dan siap pakai dalam 4 minggu.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button onClick={scrollToForm} className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-lg transition-all shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] hover:shadow-[0_0_40px_-5px_rgba(79,70,229,0.7)] hover:scale-105 flex items-center justify-center gap-2">
              Konsultasi Gratis <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-lg transition-all flex items-center justify-center gap-2">
              Lihat Portfolio
            </button>
          </div>

          {/* Micro-copy for trust */}
          <div className="mt-6 flex flex-wrap justify-center gap-4 md:gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500/70" /> Tanpa kartu kredit</span>
            <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-emerald-500/70" /> Rahasia ide terjamin</span>
          </div>
        </div>

        {/* Trusted By Section (Social Proof) */}
        <div className="w-full border-y border-white/5 bg-white/[0.01] py-8 mt-16 md:mt-24 mb-10">
          <p className="text-center text-xs text-slate-500 font-bold tracking-widest uppercase mb-6">Dipercaya oleh Startup & Korporat Inovatif</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500 max-w-5xl mx-auto px-6">
            <div className="text-xl font-bold font-serif text-white">Acme Corp</div>
            <div className="text-xl font-bold font-mono text-white">TECH<span className="text-indigo-500">PULSE</span></div>
            <div className="text-xl font-bold text-white tracking-widest">LOGISTIK.IO</div>
            <div className="text-xl font-bold text-white italic">HealthCare+</div>
            <div className="text-xl font-bold font-sans text-white">FinGrow</div>
          </div>
        </div>

        {/* Dashboard Mockup Showcase */}
        <div className="w-full max-w-5xl relative mt-8">
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-10 top-1/2"></div>
          <div className="rounded-2xl border border-white/10 bg-[#0a0f1c]/80 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col transform-gpu will-change-transform">
            {/* Mockup Header */}
            <div className="h-12 border-b border-white/5 flex items-center px-4 gap-2 bg-white/[0.02]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
              <div className="mx-auto h-6 w-64 bg-white/5 rounded-md flex items-center justify-center">
                <span className="text-[10px] text-slate-500 font-mono">dashboard.yourbusiness.com</span>
              </div>
            </div>

            {/* Mockup Body */}
            <div className="flex h-[350px] md:h-[500px]">
              {/* Sidebar */}
              <div className="w-48 md:w-64 border-r border-white/5 p-4 hidden sm:flex flex-col gap-2">
                <div className="h-8 w-3/4 bg-white/10 rounded-md mb-6"></div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`h-10 rounded-lg flex items-center px-3 gap-3 ${i === 0 ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-500'}`}>
                    <div className={`w-5 h-5 rounded ${i === 0 ? 'bg-indigo-500/20' : 'bg-white/5'}`}></div>
                    <div className="h-3 w-20 bg-current rounded-full opacity-40"></div>
                  </div>
                ))}
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6 md:p-8 flex flex-col gap-6 bg-gradient-to-br from-transparent to-indigo-900/10">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="h-4 w-24 bg-slate-700/50 rounded mb-2"></div>
                    <div className="h-8 w-48 bg-white/10 rounded"></div>
                  </div>
                  <div className="h-10 w-32 bg-indigo-500/20 rounded-lg border border-indigo-500/30"></div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5"></div>
                      <div className="h-6 w-1/2 bg-white/10 rounded"></div>
                      <div className="h-3 w-1/3 bg-emerald-500/50 rounded mt-1"></div>
                    </div>
                  ))}
                </div>

                {/* Chart Area */}
                <div className="flex-1 rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col">
                  <div className="h-4 w-32 bg-white/10 rounded mb-6"></div>
                  <div className="flex-1 flex items-end justify-between gap-2 md:gap-4 px-2">
                    {[40, 70, 45, 90, 65, 85, 100, 55, 75, 50, 80, 60].map((h, i) => (
                      <div key={i} className="w-full relative group">
                        <div
                          className="w-full bg-gradient-to-t from-indigo-600/80 to-purple-400/80 rounded-t-sm transition-all duration-500 hover:opacity-80"
                          style={{ height: `${h}%` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Features Section (Refactored) --- */}
      <section id="layanan" className="py-24 px-6 md:px-12 bg-[#050b14] relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Keunggulan Teknologi Kami</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Dibangun dengan stack modern untuk memastikan aplikasi Anda siap bersaing dan berkembang di masa depan.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES_DATA.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <FeatureCard
                  key={idx}
                  icon={<IconComponent className={`w-6 h-6 ${feature.iconColor}`} />}
                  title={feature.title}
                  desc={feature.desc}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* --- Use Cases Section (Refactored) --- */}
      <section className="py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] -z-10 transform-gpu will-change-transform"></div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Solusi Digital Untuk <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                  Segala Kebutuhan
                </span>
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Apapun model bisnis Anda, kami dapat mendigitalkan prosesnya. Kurangi kerja manual dan tingkatkan produktivitas tim.
              </p>

              <div className="space-y-6">
                {USE_CASES_DATA.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <UseCaseItem
                      key={idx}
                      icon={<IconComponent className={`w-5 h-5 ${item.iconColor}`} />}
                      title={item.title}
                      desc={item.desc}
                    />
                  );
                })}
              </div>
            </div>

            {/* Abstract UI Composition */}
            <div className="relative h-[500px] rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[60px] rounded-full"></div>

              {/* Fake UI Element 1 */}
              <div className="absolute top-10 left-10 right-10 p-5 rounded-xl bg-[#0f172a] border border-white/10 shadow-2xl transform hover:-translate-y-1 transition-transform duration-500">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <CalendarDays className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">Booking Masuk</div>
                      <div className="text-xs text-slate-400">Hari ini, 14:00</div>
                    </div>
                  </div>
                  <div className="text-emerald-400 text-sm font-semibold">+Rp 1.500.000</div>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-3/4"></div>
                </div>
              </div>

              {/* Fake UI Element 2 */}
              <div className="absolute top-40 left-20 right-[-20px] p-5 rounded-xl bg-[#0f172a] border border-white/10 shadow-2xl transform hover:-translate-y-1 transition-transform duration-500 z-10">
                <div className="text-sm font-medium text-white mb-4">Traffic Analitik</div>
                <div className="flex items-end gap-2 h-24">
                  {[30, 45, 25, 60, 40, 80, 55, 90].map((h, i) => (
                    <div key={i} className="flex-1 bg-purple-500/20 rounded-t-sm relative group">
                      <div className="absolute bottom-0 left-0 right-0 bg-purple-500 rounded-t-sm" style={{ height: `${h}%` }}></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fake UI Element 3 */}
              <div className="absolute bottom-10 left-10 right-20 p-5 rounded-xl bg-[#0f172a] border border-white/10 shadow-2xl flex items-center gap-4 transform hover:-translate-y-1 transition-transform duration-500">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Database tersinkronisasi</div>
                  <div className="text-xs text-slate-400 mt-1">2,450 baris diupdate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Process Section (Refactored) --- */}
      <section id="proses" className="py-24 px-6 md:px-12 bg-[#050b14] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Proses Kerja Transparan</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Metodologi pengembangan kami memastikan Anda selalu tahu status proyek di setiap tahapan.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-indigo-500/50 via-purple-500/50 to-pink-500/50 z-0"></div>
            {PROCESS_DATA.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <ProcessStep
                  key={idx}
                  number={step.number}
                  icon={<IconComponent className="w-6 h-6" />}
                  title={step.title}
                  desc={step.desc}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* --- Portfolio Section (Refactored) --- */}
      <section id="portfolio" className="py-24 px-6 md:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Studi Kasus</h2>
              <p className="text-slate-400 max-w-xl text-lg">Melihat bagaimana solusi web kami telah membantu berbagai bisnis mencapai target mereka.</p>
            </div>
            <button className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-2 transition-colors group">
              Lihat Semua Karya <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {PORTFOLIO_DATA.map((port, idx) => (
              <PortfolioCard
                key={idx}
                tag={port.tag}
                title={port.title}
                metric={port.metric}
                metricDesc={port.metricDesc}
                gradient={port.gradient}
                borderColor={port.borderColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials (Refactored) --- */}
      <section id="testimoni" className="py-24 px-6 md:px-12 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">Dipercaya oleh Para Founders</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.map((testi, idx) => (
              <TestimonialCard
                key={idx}
                quote={testi.quote}
                name={testi.name}
                role={testi.role}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA Section (Upgraded with Direct Lead Form) --- */}
      <section id="form-konsultasi" className="py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-900/20 pointer-events-none transform-gpu will-change-transform"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="p-10 md:p-16 rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#030712] border border-indigo-500/30 shadow-[0_0_80px_-20px_rgba(79,70,229,0.3)] text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Siap Merealisasikan Ide Anda?</h2>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
              Jangan biarkan ide brilian Anda hanya sebatas wacana. Masukkan email Anda dan tim expert kami akan segera menghubungi Anda untuk diskusi teknis gratis.
            </p>

            {/* Direct Form Lead Capture */}
            <form className="max-w-md mx-auto mt-8 flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Masukkan email kerja Anda..."
                className="flex-1 bg-[#030712] border border-white/10 rounded-xl px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
              <button type="submit" className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:shadow-lg hover:shadow-indigo-500/25 transition-all whitespace-nowrap">
                Mulai Konsultasi
              </button>
            </form>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Respons dalam 2 jam kerja</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Analisis kebutuhan gratis</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> NDA / Kerahasiaan terjamin</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 px-6 md:px-12 border-t border-white/10 bg-[#030712]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="#" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-7 h-7 rounded bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">DevStack<span className="text-[#8b5cf6]">.id</span></span>
          </a>

          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>

          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} DevStack Agency. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors group">
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function UseCaseItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 cursor-pointer">
      <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-semibold text-white mb-1">{title}</h4>
        <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function ProcessStep({ number, icon, title, desc }) {
  return (
    <div className="relative z-10 flex flex-col items-center text-center">
      <div className="w-24 h-24 rounded-full bg-[#030712] border border-white/10 flex items-center justify-center mb-6 relative group shadow-xl">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="text-white relative z-10 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center border-4 border-[#030712]">
          {number}
        </div>
      </div>
      <h4 className="text-xl font-semibold text-white mb-3">{title}</h4>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function PortfolioCard({ tag, title, metric, metricDesc, gradient, borderColor }) {
  return (
    <div className={`rounded-3xl border ${borderColor} overflow-hidden group cursor-pointer bg-[#0a0f1c] hover:shadow-[0_0_30px_-10px_rgba(79,70,229,0.3)] transition-all duration-300`}>
      <div className={`h-64 w-full bg-gradient-to-br ${gradient} p-8 relative overflow-hidden flex items-center justify-center`}>
        <div className="absolute inset-0 backdrop-blur-[2px]"></div>
        <div className="relative z-10 w-full max-w-sm rounded-lg border border-white/20 bg-black/40 backdrop-blur-md shadow-2xl p-4 transform group-hover:scale-105 transition-transform duration-500">
          <div className="h-4 w-24 bg-white/20 rounded mb-4"></div>
          <div className="space-y-2">
            <div className="h-2 w-full bg-white/10 rounded"></div>
            <div className="h-2 w-5/6 bg-white/10 rounded"></div>
            <div className="h-2 w-4/6 bg-white/10 rounded"></div>
          </div>
          <div className="mt-6 flex justify-between items-end">
            <div className="h-8 w-16 bg-indigo-500/50 rounded"></div>
            <div className="h-6 w-6 rounded-full bg-white/20"></div>
          </div>
        </div>
      </div>
      <div className="p-8">
        <div className="text-sm font-medium text-indigo-400 mb-3">{tag}</div>
        <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-indigo-300 transition-colors">{title}</h3>

        <div className="flex items-center gap-4 pt-6 border-t border-white/10">
          <div className="text-3xl font-extrabold text-white">{metric}</div>
          <div className="text-sm text-slate-400 leading-tight">{metricDesc}</div>
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ quote, name, role }) {
  return (
    <div className="p-8 rounded-2xl bg-[#0a0f1c] border border-white/5 flex flex-col h-full hover:border-white/10 transition-colors shadow-lg">
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
        ))}
      </div>
      <p className="text-slate-300 text-lg leading-relaxed flex-1 italic mb-8">
        "{quote}"
      </p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-white font-bold text-lg border border-white/10 shadow-inner">
          {name.charAt(0)}
        </div>
        <div>
          <div className="font-semibold text-white">{name}</div>
          <div className="text-sm text-slate-500">{role}</div>
        </div>
      </div>
    </div>
  );
}