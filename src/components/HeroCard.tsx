import Image from "next/image";
import Link from "next/link";
import { HeroStat } from "@/types/dota";
import { cn } from "@/lib/utils";

const IMAGE_BASE_URL = "https://cdn.cloudflare.steamstatic.com";

interface HeroCardProps {
  hero: HeroStat;
}

export function HeroCard({ hero }: HeroCardProps) {
  // Primary attribute colors for hover effects
  const attrColors = {
    str: "hover:border-red-500/50 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]",
    agi: "hover:border-green-500/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]",
    int: "hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]",
    all: "hover:border-yellow-500/50 hover:shadow-[0_0_15px_rgba(234,179,8,0.3)]"
  };

  const imageSrc = hero.img.startsWith("http") ? hero.img : `${IMAGE_BASE_URL}${hero.img}`;

  return (
    <Link href={`/heroes/${hero.id}`} className="block group">
      <div 
        className={cn(
          "relative overflow-hidden rounded-lg bg-dota-surface border border-transparent transition-all duration-300",
          attrColors[hero.primary_attr] || attrColors.str
        )}
      >
        <div className="aspect-[256/144] w-full relative">
          <Image
            src={imageSrc}
            alt={hero.localized_name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
        </div>
        
        <div className="absolute bottom-0 left-0 p-3 w-full flex items-center justify-between">
          <span className="text-white font-bold text-sm tracking-wide text-shadow">
            {hero.localized_name}
          </span>
          <div className="flex gap-1">
            {hero.roles.slice(0, 1).map(role => (
              <span key={role} className="text-[10px] uppercase font-semibold text-muted bg-black/50 px-1 rounded">
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
