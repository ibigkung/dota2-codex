import { HeroStat, ItemStat } from "@/types/dota";
import { cache } from "react";

const OPENDOTA_BASE_URL = "https://api.opendota.com/api";

export const getHeroes = cache(async (): Promise<HeroStat[]> => {
  try {
    const res = await fetch(`${OPENDOTA_BASE_URL}/heroStats`, {
      next: { revalidate: 86400 }
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch heroes: ${res.statusText}`);
    }
    
    const data: HeroStat[] = await res.json();
    return data.sort((a, b) => a.localized_name.localeCompare(b.localized_name));
  } catch (error) {
    console.error("Error fetching hero stats:", error);
    return [];
  }
});

export const getHeroById = cache(async (id: number | string): Promise<HeroStat | undefined> => {
  const heroes = await getHeroes();
  return heroes.find(h => h.id.toString() === id.toString());
});

export const getItems = cache(async (): Promise<ItemStat[]> => {
  try {
    const res = await fetch(`${OPENDOTA_BASE_URL}/constants/items`, {
      next: { revalidate: 86400 }
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch items: ${res.statusText}`);
    }
    
    const data: Record<string, ItemStat> = await res.json();
    
    const itemsArray = Object.values(data).filter(item => item.id && item.dname);
    return itemsArray.sort((a, b) => (a.cost || 0) - (b.cost || 0));
  } catch (error) {
    console.error("Error fetching items:", error);
    return [];
  }
});
