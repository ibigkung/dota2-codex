import Image from "next/image";
import { ItemStat } from "@/types/dota";

const IMAGE_BASE_URL = "https://cdn.cloudflare.steamstatic.com";

interface ItemCardProps {
  item: ItemStat;
}

export function ItemCard({ item }: ItemCardProps) {
  const imageSrc = item.img.startsWith("http") ? item.img : `${IMAGE_BASE_URL}${item.img}`;

  return (
    <div className="group relative bg-dota-surface border border-border rounded-lg transition-all hover:border-dota-red/50 hover:shadow-[0_0_15px_rgba(194,53,40,0.15)] cursor-pointer">
      <div className="flex p-3 gap-4 items-center relative z-10 bg-dota-surface rounded-lg h-full">
        <div className="relative w-16 h-[46px] flex-shrink-0 bg-black/50 rounded shadow-inner border border-white/5">
          <Image
            src={imageSrc}
            alt={item.dname || "Item"}
            fill
            sizes="64px"
            className="object-cover rounded-sm"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-sm truncate group-hover:text-dota-red transition-colors">
            {item.dname}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1.5 text-[#fadb14]">
              {/* Gold coin indicator */}
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 shadow-[0_0_5px_rgba(234,179,8,0.5)] border border-yellow-200/20" />
              <span className="text-xs font-bold font-mono">{item.cost === 0 ? "Free" : item.cost}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hover details */}
      {(item.mc || item.cd || item.lore) && (
        <div className="absolute left-0 top-full mt-2 w-72 bg-dota-darker border border-border rounded-lg p-4 z-50 text-sm text-muted shadow-2xl transition-all opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 pointer-events-none">
          <h4 className="text-white font-bold mb-3 border-b border-border/50 pb-2">{item.dname}</h4>
          
          <div className="flex gap-4 mb-3">
            {item.mc && (
              <span className="text-blue-400 font-bold flex items-center gap-1.5 bg-blue-500/10 px-2 py-1 rounded">
                <div className="w-2.5 h-2.5 rounded bg-blue-500 shadow-[0_0_4px_currentColor]" /> {item.mc}
              </span>
            )}
            {item.cd && (
              <span className="text-green-400 font-bold flex items-center gap-1 bg-green-500/10 px-2 py-1 rounded">
                ⏱ {item.cd}s
              </span>
            )}
          </div>
          
          {item.lore && <p className="italic text-white/50 text-xs leading-relaxed border-t border-border/50 pt-2">{item.lore}</p>}
        </div>
      )}
    </div>
  );
}
