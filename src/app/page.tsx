import Link from 'next/link';
import { Play, Shield, Zap, Layers } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/5 bg-neutral-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Play className="h-5 w-5 text-white fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight">StreamForge</span>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/dashboard" 
              className="text-sm font-medium bg-white text-neutral-950 px-4 py-2 rounded-full hover:bg-neutral-200 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-neutral-950/0 to-neutral-950/0" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-indigo-400 mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
              v1.0.0 Beta Release
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Master Your Streaming Infrastructure
            </h1>
            
            <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl leading-relaxed">
              The ultimate educational dashboard for testing DASH, HLS, and DRM workflows. 
              Debug streams, manage playlists, and analyze playback performance in real-time.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link 
                href="/dashboard" 
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
              >
                <Play className="h-5 w-5 fill-current" />
                Start Streaming Now
              </Link>
              <Link 
                href="https://github.com/yourusername/streamforge" 
                target="_blank"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-medium transition-all backdrop-blur-sm flex items-center justify-center gap-2"
              >
                View on GitHub
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-neutral-950 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="h-6 w-6 text-yellow-400" />}
              title="Lightning Fast Playback"
              description="Optimized Shaka Player integration for seamless DASH and HLS streaming with instant start times."
            />
            <FeatureCard 
              icon={<Shield className="h-6 w-6 text-emerald-400" />}
              title="Secure DRM Testing"
              description="Native support for ClearKey DRM testing with auto-detection and manual key configuration utilities."
            />
            <FeatureCard 
              icon={<Layers className="h-6 w-6 text-blue-400" />}
              title="Advanced Playlist Management"
              description="Parse, organize, and persistent .m3u playlists with a modern interface designed for power users."
            />
          </div>
        </div>
      </section>

      {/* Tech Stack Footer */}
      <footer className="py-12 border-t border-white/5 text-center">
        <p className="text-neutral-500 text-sm">
          Built with Next.js 14, TailwindCSS, Shaka Player, and PostgreSQL.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
      <div className="h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-neutral-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
