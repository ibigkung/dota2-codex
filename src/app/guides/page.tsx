import { BookOpen, Map, ShieldAlert, Swords } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Guides & Mechanics - Dota 2 Codex",
  description: "Learn the core mechanics and advanced strategies of Dota 2.",
};

export default function GuidesPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold tracking-tight mb-4 flex items-center gap-3 justify-center md:justify-start">
          <BookOpen className="w-10 h-10 text-dota-red" /> 
          Mechanics & Guides
        </h1>
        <p className="text-muted max-w-2xl">
          Dota 2 is a game of infinite depth. Master the core mechanics, understand the map, and learn how to secure victory.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <GuideCard 
          title="The Map & Vision"
          description="Understanding the lanes, jungle, high ground advantage, and how to effectively use Observer and Sentry wards."
          icon={<Map className="w-8 h-8 text-blue-400" />}
          href="/guides" 
        />
        <GuideCard 
          title="Laning & Farming"
          description="Last hitting, denying, creep aggro, pulling, and stacking neutral camps to maximize your gold and XP."
          icon={<Swords className="w-8 h-8 text-yellow-500" />}
          href="/guides"
        />
        <GuideCard 
          title="Roles & Positions"
          description="Breaking down Positions 1 through 5. Hard Carry, Mid, Offlane, Soft Support, and Hard Support responsibilities."
          icon={<ShieldAlert className="w-8 h-8 text-red-500" />}
          href="/guides"
        />
        <GuideCard 
          title="Roshan & Objectives"
          description="When to take early towers, how to breach high ground, and securing the Aegis of the Immortal."
          icon={<BookOpen className="w-8 h-8 text-green-500" />}
          href="/guides"
        />
      </div>

      <div className="mt-16 bg-dota-surface border border-border rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-6 border-b border-border/50 pb-4">Latest Updates & Resources</h2>
        <div className="space-y-6 mt-6">
          <div className="">
            <span className="text-dota-red font-bold text-sm tracking-wider uppercase">Patch 7.35</span>
            <h3 className="text-xl font-semibold mt-1 text-white">Major Gameplay Update</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Major changes to Roshan's pit, new items added, and comprehensive hero rebalancing. The map has been expanded with new neutral camps and twin gates for instant teleportation across the map.
            </p>
          </div>
          <div className="pt-4 border-t border-border/50">
            <span className="text-green-500 font-bold text-sm tracking-wider uppercase">New Player Experience</span>
            <h3 className="text-xl font-semibold mt-1 text-white">Welcome to Dota</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Dota 2 features a comprehensive tutorial system in-game. We highly recommend playing the Dragon's Blood tutorial scenarios and bot matches before your first unranked pub match.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GuideCard({ title, description, icon, href }: { title: string, description: string, icon: React.ReactNode, href: string }) {
  return (
    <Link href={href} className="group flex flex-col p-6 bg-dota-surface/50 hover:bg-dota-surface border border-border rounded-xl transition-all hover:border-dota-red/50 hover:shadow-lg">
      <div className="mb-4 p-3 bg-dota-darker w-max rounded-lg border border-border/50 group-hover:border-dota-red/50 transition-colors shadow-inner">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 group-hover:text-dota-red transition-colors">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{description}</p>
    </Link>
  );
}
