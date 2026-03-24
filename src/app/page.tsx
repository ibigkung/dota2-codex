import { ArrowRight, BookOpen, Shield, Sword } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        {/* Abstract background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-dota-red/20 blur-[120px] rounded-full -z-10 pointer-events-none" />
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-shadow">
          Master the <span className="text-dota-red drop-shadow-md">Ancients</span>
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-10">
          The ultimate learning platform for Dota 2. Explore heroes, study items, and elevate your gameplay with comprehensive guides and real-time stats.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/heroes" className="px-8 py-4 bg-dota-red hover:bg-dota-red-hover text-white rounded font-medium transition-all shadow-lg flex items-center justify-center gap-2">
            Explore Heroes <Sword className="w-5 h-5" />
          </Link>
          <Link href="/guides" className="px-8 py-4 bg-dota-surface hover:bg-dota-surface-hover border border-border text-white rounded font-medium transition-all flex items-center justify-center gap-2 shadow-sm">
            Read Guides <BookOpen className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-dota-dark/50 border-t border-border px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-dota-surface hover:bg-dota-surface-hover transition-colors rounded-xl border border-border">
              <Sword className="w-10 h-10 text-dota-red mb-4" />
              <h3 className="text-xl font-bold mb-2">124+ Heroes</h3>
              <p className="text-muted text-sm leading-relaxed">
                Detailed breakdowns of every hero, their abilities with video examples, talent trees, and meta win rates.
              </p>
            </div>
            <div className="p-8 bg-dota-surface hover:bg-dota-surface-hover transition-colors rounded-xl border border-border">
              <Shield className="w-10 h-10 text-dota-red mb-4" />
              <h3 className="text-xl font-bold mb-2">Item Builds</h3>
              <p className="text-muted text-sm leading-relaxed">
                Interactive item recipes, cost analysis, and situational recommendations for any match.
              </p>
            </div>
            <div className="p-8 bg-dota-surface hover:bg-dota-surface-hover transition-colors rounded-xl border border-border">
              <BookOpen className="w-10 h-10 text-dota-red mb-4" />
              <h3 className="text-xl font-bold mb-2">Mechanics</h3>
              <p className="text-muted text-sm leading-relaxed">
                In-depth tutorials covering warding, laning, pulling, stacking, and advanced macro strategies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
