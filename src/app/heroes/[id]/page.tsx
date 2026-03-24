import { getHeroById, getHeroes } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Shield, Sword, Heart, Droplets } from "lucide-react";
import { notFound } from "next/navigation";

// Generate static params for all heroes to enable SSG
export async function generateStaticParams() {
  const heroes = await getHeroes();
  return heroes.map((hero) => ({
    id: hero.id.toString(),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const hero = await getHeroById(resolvedParams.id);
  if (!hero) return { title: "Hero Not Found" };
  
  return {
    title: `${hero.localized_name} - Dota 2 Codex`,
    description: `Stats, abilities, and guides for ${hero.localized_name}.`,
  };
}

export default async function HeroDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const hero = await getHeroById(resolvedParams.id);

  if (!hero) {
    notFound();
  }

  const IMAGE_BASE_URL = "https://cdn.cloudflare.steamstatic.com";
  const imageSrc = hero.img.startsWith("http") ? hero.img : `${IMAGE_BASE_URL}${hero.img}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link href="/heroes" className="inline-flex items-center gap-2 text-muted hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to Heroes
      </Link>
      
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left Column: Hero Image & Roles */}
        <div className="space-y-6">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-2xl border border-border">
            <Image
              src={imageSrc}
              alt={hero.localized_name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-6">
              <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow drop-shadow-lg">
                {hero.localized_name}
              </h1>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {hero.roles.map((role) => (
              <span key={role} className="px-3 py-1 bg-dota-surface border border-border rounded-full text-sm font-medium text-white shadow-sm">
                {role}
              </span>
            ))}
            <span className="px-3 py-1 bg-dota-red/20 border border-dota-red/50 rounded-full text-sm font-medium text-dota-red shadow-sm">
              {hero.attack_type}
            </span>
          </div>
        </div>

        {/* Right Column: Base Stats */}
        <div className="bg-dota-surface/50 border border-border rounded-2xl p-6 md:p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Sword className="text-dota-red w-6 h-6" /> Base Stats
          </h2>
          
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="flex bg-dota-darker rounded-lg p-4 border border-border/50 items-center justify-between">
              <div className="flex items-center gap-3">
                <Heart className="text-green-500 w-5 h-5" />
                <span className="text-muted text-sm uppercase">Health</span>
              </div>
              <span className="font-bold text-lg">{hero.base_health}</span>
            </div>
            
            <div className="flex bg-dota-darker rounded-lg p-4 border border-border/50 items-center justify-between">
              <div className="flex items-center gap-3">
                <Droplets className="text-blue-500 w-5 h-5" />
                <span className="text-muted text-sm uppercase">Mana</span>
              </div>
              <span className="font-bold text-lg">{hero.base_mana}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Attack" value={`${hero.base_attack_min}-${hero.base_attack_max}`} />
            <StatCard label="Armor" value={hero.base_armor} />
            <StatCard label="Speed" value={hero.move_speed} />
            <StatCard label="Range" value={hero.attack_range} />
            <StatCard label="Attack Rate" value={hero.attack_rate} />
            <StatCard label="Proj Speed" value={hero.projectile_speed || "Instant"} />
          </div>

          <div className="mt-8 pt-8 border-t border-border/50">
            <h3 className="text-lg font-bold mb-4">Attributes</h3>
            <div className="space-y-3">
              <AttributeBar 
                name="Strength" 
                base={hero.base_str} 
                gain={hero.str_gain} 
                isPrimary={hero.primary_attr === "str"} 
                color="bg-red-500" 
              />
              <AttributeBar 
                name="Agility" 
                base={hero.base_agi} 
                gain={hero.agi_gain} 
                isPrimary={hero.primary_attr === "agi"} 
                color="bg-green-500" 
              />
              <AttributeBar 
                name="Intelligence" 
                base={hero.base_int} 
                gain={hero.int_gain} 
                isPrimary={hero.primary_attr === "int" || hero.primary_attr === "all"} 
                color="bg-blue-500" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string, value: string | number }) {
  return (
    <div className="bg-dota-darker flex flex-col items-center justify-center p-4 rounded-lg border border-border/50">
      <span className="text-muted text-xs uppercase tracking-wider mb-1 text-center">{label}</span>
      <span className="font-bold text-[15px]">{value}</span>
    </div>
  );
}

function AttributeBar({ name, base, gain, isPrimary, color }: { name: string; base: number; gain: number; isPrimary: boolean; color: string }) {
  return (
    <div className={`p-3 rounded-lg flex items-center justify-between ${isPrimary ? 'bg-dota-surface border border-border shadow-md' : 'bg-transparent'}`}>
      <div className="flex items-center gap-3 w-1/3">
        <div className={`w-3 h-3 rounded-full ${color} shadow-[0_0_8px_currentColor]`} />
        <span className={`font-medium ${isPrimary ? 'text-white font-bold' : 'text-muted'}`}>{name}</span>
      </div>
      <div className="flex-1 flex justify-end gap-4 text-sm items-center">
        <span className="text-white font-semibold w-8 text-right">{base}</span>
        <span className="text-muted w-14 font-mono text-xs">+ {gain}</span>
      </div>
    </div>
  );
}
