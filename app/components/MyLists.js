"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const LIST_CONFIG = [
  {
    key: "watching",
    label: "Watching",
    icon: "eye",
    dot: "bg-sky-400",
    text: "text-sky-400",
    border: "border-sky-400/30",
    bg: "bg-sky-400/10",
  },
  {
    key: "favorite",
    label: "Favorites",
    icon: "heart",
    dot: "bg-rose-400",
    text: "text-rose-400",
    border: "border-rose-400/30",
    bg: "bg-rose-400/10",
  },
  {
    key: "finished",
    label: "Finished",
    icon: "checkmark-done-outline",
    dot: "bg-violet-400",
    text: "text-violet-400",
    border: "border-violet-400/30",
    bg: "bg-violet-400/10",
  },
];

export default function MyLists({ lists, onRemove }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const safeLists = mounted ? lists : { watching: [], favorite: [], finished: [] };
  const total = Object.values(safeLists).flat().length;

  return (
    <aside className="w-72 min-h-screen bg-[#0d0d1a] border-r border-white/[0.06] flex flex-col">
      {/* List Header */}
      <div className="px-5 py-6 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <ion-icon name="layers-outline" className="text-white/50 text-base"></ion-icon>
          <h2 className="text-sm font-semibold tracking-widest uppercase text-white/70">My Lists
          </h2>
        </div>
        {total > 0 && (
          <span className="text-[10px] bg-white/8 text-white/40 border border-white/10 rounded-full px-2 py-0.5">
            {total}
          </span>
        )}
      </div>

      {/* List Content */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        {total === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <ion-icon name="tv-outline" className="text-4xl text-white/15"></ion-icon>
            <p className="text-xs text-white/30 leading-relaxed">Hover over a show<br />to add it to a list</p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {LIST_CONFIG.map(({ key, label, icon, dot, text, border, bg }) => {
              const items = safeLists[key] || [];
              if (items.length === 0) return null;
              return (
                <div key={key}>

                  {/* List label */}
                  <div className={`flex items-center gap-2 mb-2 pb-2 border-b ${border}`}>
                    <ion-icon name={icon} className={`${text} text-sm`}></ion-icon>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${text}`}>
                      {label}
                    </span>
                    <span className={`ml-auto text-[10px] ${text} ${bg} border ${border} rounded-full px-2 py-0.5`}>
                      {items.length}
                    </span>
                  </div>

                  {/* List shows */}
                  <ul className="flex flex-col gap-1">
                    {items.map((show) => (
                      <li
                        key={show.id}
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 transition-colors group/item"
                      >
                        {show.image?.medium ? (
                          <Image
                            src={show.image.medium}
                            alt={show.name}
                            width={32}
                            height={44}
                            className="w-8 h-11 object-cover rounded-md flex-shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-11 rounded-md bg-white/5 flex-shrink-0" />
                        )}
                        <span className="flex-1 text-xs text-white/70 truncate">
                          {show.name}
                        </span>
                        <button
                          onClick={() => onRemove(show.id, key)}
                          className="opacity-0 group-hover/item:opacity-100 text-white/30 hover:text-rose-400 transition-all cursor-pointer"
                        >
                          <ion-icon name="close-outline" className="text-base"></ion-icon>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}