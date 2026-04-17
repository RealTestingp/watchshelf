"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export async function getShowEpisodes(showId) {
  const response = await fetch(`https://api.tvmaze.com/shows/${showId}/episodes`);
  if (!response.ok) throw new Error ("Failed to fetch episodes");
  return response.json();
}

export default function ShowInfo({ show, onClose, watchedEpisodes, onToggleEpisode }) {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSeason, setActiveSeason] = useState(1);
  const [summaryExpanded, setSummaryExpanded] = useState(false);

  // Episodes by Season
  const seasons = episodes.reduce((accumulator, ep) => {
    if (!accumulator[ep.season]) accumulator[ep.season] = [];
    accumulator[ep.season].push(ep);
    return accumulator;
  }, {});

  const seasonNumbers = Object.keys(seasons).sort((a, b) => a - b);

  const watchedKey = (ep) => `${show.id}-S${ep.season}E${ep.number}`;

  const seasonWatchedCount = (seasonNum) =>
    (seasons[seasonNum] || []).filter((ep) => watchedEpisodes[watchedKey(ep)]).length;

  const totalWatched = episodes.filter((ep) => watchedEpisodes[watchedKey(ep)]).length;

  const markSeasonAll = (seasonNum) => {
    const eps = seasons[seasonNum] || [];
    const allWatched = eps.every((ep) => watchedEpisodes[watchedKey(ep)]);
    eps.forEach((ep) => {
      if (allWatched) {
        if (watchedEpisodes[watchedKey(ep)]) onToggleEpisode(watchedKey(ep));
      } else {
        if (!watchedEpisodes[watchedKey(ep)]) onToggleEpisode(watchedKey(ep));
      }
    });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError(null);
    getShowEpisodes(show.id)
      .then((data) => {
        setEpisodes(data);
        if (data.length > 0) setActiveSeason(data[0].season);
      })
      .catch(() => setError("Failed to load episodes"))
      .finally(() => setLoading(false));
  }, [show.id]);

  // Get Show Summary
  const stripHtml = (html) => 
    html ? html.replace(/<[^>]*>/g, "") : "No description available.";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Blur Background */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

      {/* Show Info */}
      <div
        className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#0d0d1a] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.04), 0 32px 80px rgba(0,0,0,0.8)" }}
      >
      <div className="flex gap-4 p-5 border-b border-white/[0.06]">
        {/* Poster */}
        {show.image?.medium && (
          <div className="w-24 h-36 flex-shrink-0 rounded-lg overflow-hidden border border-white/10 shadow-md">
            <Image
              src={show.image.medium}
              alt={show.name}
              width={96}
              height={144}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col">
          <h2 className="text-lg font-bold text-white leading-tight mb-1">
            {show.name}
          </h2>

          <div className="flex items-center gap-3 flex-wrap mb-2">
            {show.network?.name && (
              <span className="text-[11px] text-white/40">
                {show.network.name}
              </span>
            )}
            {show.genres?.length > 0 && (
              <span className="text-[11px] text-white/40">
                {show.genres.slice(0, 2).join(" · ")}
              </span>
            )}
            {show.rating?.average && (
              <span className="flex items-center gap-1 text-[11px] text-amber-400">
                <ion-icon name="star" style={{ width: 12, height: 12 }} />
                {show.rating.average}
              </span>
            )}
          </div>

          {/* Summary */}
          <div>
            <p
              className={`text-xs text-white/45 leading-relaxed ${
                summaryExpanded ? "" : "line-clamp-3"
              }`}
            >
              {stripHtml(show.summary)}
            </p>

            <button
              onClick={() => setSummaryExpanded((prev) => !prev)}
              className="mt-1 block mx-auto text-[10px] text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
            >
              {summaryExpanded ? "Show less" : "Show more"}
            </button>
          </div>
        </div>

        {/* Close button or just click off */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 hover:bg-black/70 border border-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
        >
          <ion-icon name="close-outline" style={{ display: "block", width: 20, height: 20 }} />
        </button>
      </div>

        {/* Seasons and Episodes Lists */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Seasons List */}
          {!loading && seasonNumbers.length > 0 && (
            <div className="w-28 flex-shrink-0 border-r border-white/[0.06] overflow-y-auto py-3 px-2 flex flex-col gap-1">
              {seasonNumbers.map((s) => {
                const count = seasons[s]?.length || 0;
                const watched = seasonWatchedCount(s);
                const isActive = activeSeason === s;
                return (
                  <button
                    key={s}
                    onClick={() => setActiveSeason(s)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-all cursor-pointer flex flex-col gap-0.5 ${
                      isActive
                        ? "bg-blue-600/20 border border-blue-600/40 text-blue-300"
                        : "text-white/40 hover:text-white/70 hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <span className="font-semibold tracking-wide">S{s}</span>
                    <span className={`text-[10px] ${isActive ? "text-blue-400/70" : "text-white/25"}`}>
                      {watched}/{count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Episodes List */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex flex-col gap-2 p-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-12 rounded-lg bg-white/5 animate-pulse" />
                ))}
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
                <ion-icon name="alert-circle-outline" style={{ display: "block", width: 32, height: 32 }} className="text-white/20"></ion-icon>
                <p className="text-sm text-white/30">{error}</p>
              </div>
            ) : (
              <div className="p-3">
                {seasons[activeSeason] && (
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-[11px] uppercase tracking-[0.15em] text-white/30">
                      Season {activeSeason} · {seasons[activeSeason].length} episodes
                    </span>
                    <button
                      onClick={() => markSeasonAll(activeSeason)}
                      className="text-[10px] text-white/30 hover:text-blue-400 transition-colors cursor-pointer tracking-wide uppercase"
                    >
                      {seasons[activeSeason].every((ep) => watchedEpisodes[watchedKey(ep)])
                        ? "Unmark all"
                        : "Mark all"}
                    </button>
                  </div>
                )}

                <ul className="flex flex-col gap-1">
                  {(seasons[activeSeason] || []).map((ep) => {
                    const key = watchedKey(ep);
                    const watched = !!watchedEpisodes[key];
                    return (
                      <li key={ep.id}>
                        <button
                          onClick={() => onToggleEpisode(key)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all cursor-pointer text-left group/ep ${
                            watched
                              ? "bg-blue-950/30 border-blue-600/20 hover:bg-blue-950/50"
                              : "bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.06] hover:border-white/10"
                          }`}
                        >
                          <div className={`flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            watched
                              ? "bg-blue-600 border-blue-500"
                              : "border-white/20 group-hover/ep:border-white/40"
                          }`}>
                            {watched && (
                              <ion-icon
                                name="checkmark"
                                style={{ display: "block", width: 10, height: 10, color: "white" }}
                              ></ion-icon>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-2">
                              <span className={`text-[10px] font-mono flex-shrink-0 ${watched ? "text-blue-400/60" : "text-white/25"}`}>
                                E{String(ep.number).padStart(2, "0")}
                              </span>
                              <span className={`text-xs font-medium truncate ${watched ? "text-white/50 line-through decoration-blue-600/40" : "text-white/80"}`}>
                                {ep.name}
                              </span>
                            </div>
                          </div>

                          {ep.airdate && (
                            <span className={`text-[10px] flex-shrink-0 ${watched ? "text-white/20" : "text-white/20"}`}>
                              {ep.airdate}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
};
