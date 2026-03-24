import { getItems } from "@/lib/api";
import { ItemCard } from "@/components/ItemCard";

export const metadata = {
  title: "Items - Dota 2 Codex",
  description: "Browse all Dota 2 items, recipes, and costs.",
};

export default async function ItemsPage() {
  const items = await getItems();

  // Categorize items by cost roughly
  const basics = items.filter(i => (i.cost ?? 0) > 0 && (i.cost ?? 0) <= 1000);
  const upgrades = items.filter(i => (i.cost ?? 0) > 1000 && (i.cost ?? 0) <= 4000);
  const luxury = items.filter(i => (i.cost ?? 0) > 4000);
  const neutral = items.filter(i => i.cost === 0 && !i.created && i.id);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Armory</h1>
        <p className="text-muted max-w-2xl">
          Discover hundreds of items to enhance your hero. From necessary consumables to divine weapons of ultimate power.
        </p>
      </div>

      <div className="space-y-16">
        <ItemSection title="Basic Items (< 1000 Gold)" items={basics} />
        <ItemSection title="Upgrades (1000 - 4000 Gold)" items={upgrades} />
        <ItemSection title="Luxury (> 4000 Gold)" items={luxury} />
        <ItemSection title="Neutral / Special Items" items={neutral} />
      </div>
    </div>
  );
}

function ItemSection({ title, items }: { title: string, items: import("@/types/dota").ItemStat[] }) {
  if (!items.length) return null;
  
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-white drop-shadow-sm border-b border-border pb-3">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {items.map(item => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
