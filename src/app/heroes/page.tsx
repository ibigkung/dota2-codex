import { getHeroes } from "@/lib/api";
import { HeroCard } from "@/components/HeroCard";

export const metadata = {
  title: "Heroes - Dota 2 Codex",
  description: "Browse all Dota 2 heroes, stats, and abilities.",
};

export default async function HeroesPage() {
  const heroes = await getHeroes();

  // Group heroes by primary attribute
  const strHeroes = heroes.filter(h => h.primary_attr === "str");
  const agiHeroes = heroes.filter(h => h.primary_attr === "agi");
  const intHeroes = heroes.filter(h => h.primary_attr === "int");
  const allHeroes = heroes.filter(h => h.primary_attr === "all");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Choose Your Hero</h1>
        <p className="text-muted max-w-2xl">
          From magical tacticians to fierce brutes and cunning rogues, Dota 2's hero pool is massive and limitlessly diverse. 
          Unleash incredible abilities and devastating ultimates on your way to victory.
        </p>
      </div>

      <div className="space-y-16">
        <HeroSection title="Strength" heroes={strHeroes} color="text-red-500" />
        <HeroSection title="Agility" heroes={agiHeroes} color="text-green-500" />
        <HeroSection title="Intelligence" heroes={intHeroes} color="text-blue-500" />
        <HeroSection title="Universal" heroes={allHeroes} color="text-yellow-500" />
      </div>
    </div>
  );
}

function HeroSection({ title, heroes, color }: { title: string, heroes: import("@/types/dota").HeroStat[], color: string }) {
  if (!heroes.length) return null;
  
  return (
    <section>
      <h2 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${color} drop-shadow-sm`}>
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {heroes.map(hero => (
          <HeroCard key={hero.id} hero={hero} />
        ))}
      </div>
    </section>
  );
}
