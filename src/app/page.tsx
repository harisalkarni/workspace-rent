import { WorkspaceCanvas } from '@/components/WorkspaceCanvas';
import { ItemSelector } from '@/components/ItemSelector';
import { SummaryPanel } from '@/components/SummaryPanel';

export default function Home() {
  return (
    <main
      className="min-h-screen w-full overflow-hidden relative"
      style={{ background: 'linear-gradient(145deg, #f5f0e8 0%, #ede6d8 40%, #e8e0d0 100%)' }}
    >
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div
          className="absolute rounded-full blur-[120px] opacity-40"
          style={{ width: 560, height: 560, top: '-10%', left: '-8%', background: 'radial-gradient(circle, #f0d090 0%, transparent 70%)' }}
        />
        <div
          className="absolute rounded-full blur-[100px] opacity-30"
          style={{ width: 400, height: 400, top: '30%', right: '-6%', background: 'radial-gradient(circle, #d4b090 0%, transparent 70%)' }}
        />
        <div
          className="absolute rounded-full blur-[140px] opacity-20"
          style={{ width: 480, height: 480, bottom: '-15%', left: '30%', background: 'radial-gradient(circle, #e0c890 0%, transparent 70%)' }}
        />
        {/* Fine grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px',
          }}
        />
      </div>

      {/* Main layout */}
      <div className="relative z-10 w-full h-screen p-4 md:p-5 lg:p-6 flex flex-col lg:flex-row gap-5 max-w-[1700px] mx-auto">

        {/* ── Left sidebar ──────────────────────────────────── */}
        <aside className="lg:w-[320px] xl:w-[340px] flex-shrink-0 flex flex-col gap-4 lg:h-full">

          {/* Brand header */}
          <div className="px-1 pt-1">
            {/* Logo row */}
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #c8a96e 0%, #a87840 100%)', boxShadow: '0 4px 12px rgba(168,120,64,0.35)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-black text-stone-900 tracking-tight leading-none">monis.rent</h1>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded-full">Bali</span>
                  <span className="text-[9px] text-stone-400 font-medium">Office rentals</span>
                </div>
              </div>
            </div>

            {/* Headline */}
            <h2 className="text-3xl xl:text-4xl font-black text-stone-900 leading-[1.05] tracking-tight mb-2">
              Build your<br />
              <span style={{
                background: 'linear-gradient(135deg, #c8a96e 0%, #a87840 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                dream desk.
              </span>
            </h2>
            <p className="text-[13px] text-stone-500 font-medium leading-relaxed max-w-[250px]">
              Pick your setup, see it come to life, and rent it — all in Bali.
            </p>
          </div>

          {/* Item selector — fills remaining height */}
          <div className="flex-1 overflow-hidden min-h-0">
            <ItemSelector />
          </div>

          {/* Footer note */}
          <p className="text-[11px] text-stone-400 font-medium text-center px-2 pb-1 flex-shrink-0">
            Free delivery · Setup included · Cancel anytime
          </p>
        </aside>

        {/* ── Canvas ────────────────────────────────────────── */}
        <div className="flex-1 relative lg:h-full h-[55vw] min-h-[360px]">
          <WorkspaceCanvas />

          {/* Floating cart / checkout */}
          <div className="absolute bottom-5 right-5 z-50">
            <SummaryPanel />
          </div>

          {/* Step indicator top-left */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <div className="flex items-center gap-2 bg-white/60 backdrop-blur-xl border border-white/80 rounded-full px-3 py-1.5 shadow-sm">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-stone-200" />
                <span className="w-1.5 h-1.5 rounded-full bg-stone-200" />
              </div>
              <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider">Live preview</span>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
