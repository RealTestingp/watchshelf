"use client";

import { useEffect, useState } from "react";
import Image from "next/image";



const LIST_CONFIG = [
  {
    key: "watching",
    label: "Watching",
    icon: "eye",
    text: "text-blue-400",
    border: "border-blue-400/30",
    bg: "bg-blue-400/10",
  },
  {
    key: "favorite",
    label: "Favorites",
    icon: "heart",
    text: "text-red-400",
    border: "border-red-400/30",
    bg: "bg-red-400/10",
  },
  {
    key: "finished",
    label: "Finished",
    icon: "checkmark-done-outline",
    text: "text-yellow-400",
    border: "border-yellow-400/30",
    bg: "bg-yellow-400/10",
  },
];

export default function MyLists({ lists, onRemove, onShowClick }) {
  const [mounted, setMounted] = useState(false);

  const [openLists, setOpenLists] = useState({
    watching: true,
    favorite: true,
    finished: true,
  });

  const toggleSection = (key) => {
    setOpenLists((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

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
          <ion-icon name="list-outline" className="text-white/50 text-base"></ion-icon>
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
            {LIST_CONFIG.map(({ key, label, icon, text, border, bg }) => {
              const items = safeLists[key] || [];
              if (items.length === 0) return null;
              return (
                <div key={key}>

                  {/* List label */}
                  <button onClick={() => toggleSection(key)} className={`w-full flex items-center gap-2 mb-2 pb-2 border-b ${border} cursor-pointer`}>
                    <ion-icon name={icon} className={`${text} text-sm`}></ion-icon>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${text}`}>
                      {label}
                    </span>
                    <span className={`ml-auto text-[10px] ${text} ${bg} border ${border} rounded-full px-2 py-0.5`}>
                      {items.length}
                    </span>
                    <span
                      className={`ml-2 text-sm transition-transform duration-200 ${
                        openLists[key] ? "rotate-0" : "-rotate-90"
                      }`}
                    >
                      <ion-icon name="chevron-down"></ion-icon>
                    </span>
                  </button>

                  {/* List shows */}
                    <ul className={`flex flex-col gap-1 overflow-hidden transition-all duration-300 ease-in-out ${ openLists[key]
                      ? "max-h-96 opacity-100 mt-1"
                      : "max-h-0 opacity-0 mt-0"
                  }`}>
                    {items.map((show) => (
                      <li
                        key={show.id}
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 transition-colors group/item"
                      >
                        {/* Clickable poster and name for MyList */}
                        <button
                          onClick={() => onShowClick(show)}
                          className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                          title={`View ${show.name} episodes`}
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
                          <span className="flex-1 text-xs text-white/70 truncate hover:text-white/90 transition-colors">
                            {show.name}
                          </span>
                        </button>

                        {/* Remove button */}
                        <button
                          onClick={() => onRemove(show.id, key)}
                          className="opacity-0 group-hover/item:opacity-100 text-white/30 hover:text-blue-400 transition-all cursor-pointer flex-shrink-0"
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