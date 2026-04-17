"use client";

import Image from "next/image";

const LIST_BUTTONS = [
  {
    key: "watching",
    label: "Watching",
    iconOff: "eye-outline",
    iconOn: "eye",
    activeClass: "bg-sky-500/30 border-sky-400 text-sky-300",
  },
  {
    key: "favorite",
    label: "Favorite",
    iconOff: "heart-outline",
    iconOn: "heart",
    activeClass: "bg-rose-500/30 border-rose-400 text-rose-300",
  },
  {
    key: "finished",
    label: "Finished",
    iconOff: "checkmark-done-outline",
    iconOn: "checkmark-done",
    activeClass: "bg-violet-500/30 border-violet-400 text-violet-300",
  },
];

export default function ShowCard({ show, onAdd, listStatus, priority, onShowClick }) {
  return (
    <div className="group flex flex-col">
      {/* Show Poster */}
      <div
        onClick={() => onShowClick(show)}
        className="relative rounded-xl overflow-hidden aspect-[2/3] bg-white/5 w-full text-left cursor-pointer"
      >
        {show.image?.medium ? (
          <Image
            src={show.image.medium}
            alt={show.name}
            width={210}
            height={295}
            loading={priority ? "eager" : "lazy"}
            priority={priority}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/20 text-xs tracking-widest">
            NO IMAGE
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
          <div className="flex flex-col gap-1.5 w-full">
            {LIST_BUTTONS.map(({ key, label, iconOff, iconOn, activeClass }) => {
              const isActive = listStatus?.[key];
              return (
                <button
                  key={key}
                  onClick={(e) => {
                    e.stopPropagation();
                    onAdd(show, key);
                  }}
                  className={`flex items-center gap-2 w-full px-3 py-1.5 rounded-lg border text-xs backdrop-blur-sm transition-all cursor-pointer
                    ${isActive
                      ? activeClass
                      : "bg-white/10 border-white/15 text-white hover:bg-white/20"
                    }`}
                >
                  <ion-icon
                    name={isActive ? iconOn : iconOff}
                    className="text-sm flex-shrink-0"
                  ></ion-icon>
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Show Info */}
      <button
        className="pt-2.5 px-0.5 text-left w-full hover:opacity-80 transition-opacity cursor-pointer"
        onClick={() => onShowClick(show)}
      >
        <p className="text-sm font-medium text-white/90 truncate">{show.name}</p>
        <div className="flex items-center justify-between mt-0.5">
          <p className="text-xs text-white/40 truncate">
            {show.genres?.slice(0, 2).join(" · ")}
          </p>
          <span className={`text-xs flex-shrink-0 ml-2 flex items-center gap-0.5 ${show.rating?.average ? "text-amber-400" : "text-white/30"}`}>
            <ion-icon name="star" className="text-sm flex-shrink-0"></ion-icon>
            {show.rating?.average ?? "N/A"}
          </span>
        </div>
      </button>
    </div>
  );
}