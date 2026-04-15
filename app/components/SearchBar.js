"use clinet";

export default function SearchBar({ query, setQuery, onSearch, loading }) {
  return (
    <form onSubmit={onSearch} className="w-full">
      <div className="flex items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden focus-within:border-white/25 transition-colors">
        <ion-icon
          name="search-outline"
          class="text-white/40 text-lg px-4 flex-shrink-0"
        ></ion-icon>
        <input
          className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/30 text-sm py-4 pr-2"
          placeholder="Search any TV show..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-xs font-medium tracking-widest uppercase px-7 py-4 transition-colors flex-shrink-0 cursor-pointer"
        >
          {loading ? (
            <ion-icon name="hourglass-outline" class="text-base"></ion-icon>
          ) : (
            "Search"
          )}
        </button>
      </div>
    </form>
  );
}