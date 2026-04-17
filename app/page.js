"use client"

import { useEffect, useState } from "react";
import { searchShows, getPopularShows } from "./lib/ShowService";
import MyLists from "./components/MyLists";
import SearchBar from "./components/SearchBar";
import ShowCard from "./components/ShowCard";
import ShowInfo from "./components/ShowInfo";

const EMPTY = {
    watching: [],
    favorite: [],
    finished: [],
  };

export default function Home() {

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [message, setMessage] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [lists, setLists] = useState(EMPTY);

  const [selectedShow, setSelectedShow] = useState(null);

  const [watchedEpisodes, setWatchedEpisodes] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("showLists");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setLists(JSON.parse(saved));
    } catch {}
    try {
      const savedWatched = localStorage.getItem("watchedEpisodes");
      if (savedWatched) setWatchedEpisodes(JSON.parse(savedWatched));
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getPopularShows();
      setResults(data);
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("showLists", JSON.stringify(lists));
    }
  }, [lists, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("watchedEpisodes", JSON.stringify(watchedEpisodes));
    }
  }, [watchedEpisodes, mounted]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const data = await searchShows(query);
    setResults(data);
    setLoading(false);
  };

  const handleAdd = (show, listKey) => {
    setLists((prev) => {
      const exists = prev[listKey].some((s) => s.id === show.id);
      return {
        ...prev,
        [listKey]: exists
          ? prev[listKey].filter((s) => s.id !== show.id)
          : [...prev[listKey], show],
      };
    });
  };

  const handleRemove = (showId, listKey) => {
    setLists((prev) => ({
      ...prev,
      [listKey]: prev[listKey].filter((s) => s.id !== showId),
    }));
  };

  const handleToggleEpisode = (key) => {
    setWatchedEpisodes((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const getListStatus = (show) => ({
    watching: lists.watching.some((s) => s.id === show.id),
    favorite: lists.favorite.some((s) => s.id === show.id),
    finished: lists.finished.some((s) => s.id === show.id),
  });

  const totalAdded = mounted ? Object.values(lists).flat().length : 0;

  const exportLists = () => {
    const exportData = { exportedAt: new Date().toISOString(), lists };
    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
    )}T${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
    link.download = `watchshelf-lists-${timestamp}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Export successful");
    setTimeout(() => setMessage(null), 2000);
  };

  const importLists = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        setLists({
          watching: imported.lists?.watching || [],
          favorite: imported.lists?.favorite || [],
          finished: imported.lists?.finished || [],
        });
        setMessage("Import successful");
      } catch {
        setMessage("Import failed");
      }
      setTimeout(() => setMessage(null), 2000);
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  return (
    <div className="flex min-h-screen bg-[#08080f] text-white">
      <div
        className={`fixed inset-y-0 left-0 z-40 transition-transform duration-300 lg:static lg:translate-x-0 lg:flex lg:flex-shrink-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <MyLists lists={lists} onRemove={handleRemove} onShowClick={setSelectedShow} />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#08080f]/80 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <ion-icon name="tv" className="text-blue-500 text-xl"></ion-icon>
            <span className="text-lg font-bold tracking-[0.2em] uppercase text-white">
              WATCHSHELF
            </span>
          </div>

          {/* Export Lists */}
          <div className="flex items-center gap-2">
            <button
              onClick={exportLists}
              className="hidden sm:flex bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 text-xs px-3 py-2 rounded-lg"
            >
              Export Lists
            </button>

            {/* Import Lists */}
            <label className="hidden sm:flex bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 text-xs px-3 py-2 rounded-lg cursor-pointer">
              Import Lists
              <input type="file" accept=".json" onChange={importLists} className="hidden" />
            </label>
          </div>

          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 text-xs px-3 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <ion-icon name="layers-outline" className="text-base"></ion-icon>
            My Lists
            {totalAdded > 0 && (
              <span className="bg-blue-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                {totalAdded}
              </span>
            )}
          </button>
        </header>

        {message && (
          <div className="px-6 py-2 text-sm text-white/80">{message}</div>
        )}

        {/* Search Bar */}
        <section className="px-6 pt-7 pb-0">
          <SearchBar
            query={query} setQuery={setQuery} onSearch={handleSearch} loading={loading} />
        </section>

        <section className="px-6 pt-7 pb-6 flex-1">
          <p className="text-[11px] uppercase tracking-[0.15em] text-white/30 mb-4">
            {query && results.length > 0 ? `Results for "${query}"` : "Top Rated Shows"}
          </p>

          {/* Show Cards Section */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="aspect-[2/3] rounded-xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
              <ion-icon name="search-outline" className="text-5xl text-white/10"></ion-icon>
              <p className="text-sm text-white/30">No Shows Found</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
              {results.map((show, index) => (
                <ShowCard
                  key={show.id}
                  show={show}
                  onAdd={handleAdd}
                  listStatus={getListStatus(show)}
                  priority={index < 4}
                  onShowClick={setSelectedShow}
                />
              ))}
            </div>
          )}
        </section>
      </div>

        {/* Show Info */}
        {selectedShow && (
        <ShowInfo
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          watchedEpisodes={watchedEpisodes}
          onToggleEpisode={handleToggleEpisode}
        />
      )}
    </div>
  );
}
