import React, { useState, useEffect } from "react";

/** Search destinations as the user types and link each result to its detail page. */
function SearchBar({ onSearch, baseUrl }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    // Debounce requests so each keystroke does not trigger a separate search.
    const delayDebounceFn = setTimeout(async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `/destination/api/search/?q=${encodeURIComponent(query)}`,
        );
        const data = await response.json();
        setResults(data.results);
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="search-container relative">
      <label className="input input-primary text-primary">
        <i
          className="fa-solid fa-magnifying-glass h-[1em] opacity-50"
          aria-hidden="true"
        />
        <input
          type="text"
          name="searchbar"
          className="grow text-primary placeholder:text-primary/60"
          placeholder="Search Destinations..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {isLoading && <div className="spinner">Loading...</div>}

      {results.length > 0 && (
        <ul className="results-dropdown absolute z-999 bg-base-200 top-full left-0 p-2 border border-primary rounded-xl text-primary ">
          {results.map((item) => {
            const dynamicUrl = baseUrl
              ? baseUrl.replace("0", item.id)
              : `/destinations/details/${item.id}/`;

            return (
              <li
                key={item.id}
                className="search-result-item border border-primary rounded-xl m-2"
              >
                <a href={dynamicUrl} className="search-result-link">
                  <img
                    src={item.image_url}
                    srcSet={item.image_url_srcset}
                    sizes="80px"
                    width="80"
                    height="80"
                    alt={item.name}
                    crossOrigin="anonymous"
                    loading="lazy"
                    decoding="async"
                    className="w-20 h-auto rounded-t-xl"
                  />

                  <div className="search-result-text text-center">
                    <span className="destination-name">{item.name}</span>
                    <span className="destination-country">{item.country}</span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
export default SearchBar;
