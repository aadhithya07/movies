import { useState } from "react";

function Search({ setResults }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false); // New: Loading state

  const searchMovies = async () => {
    // 1. Clear results if query is empty
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
       ' http://www.omdbapi.com/?i=tt3896198&apikey=7e8ce15a2'
      );
      
      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();

      if (data.Response === "True") {
        setResults(data.Search);
      } else {
        // Handle "Movie not found" errors from API
        setResults([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to fetch movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Allow user to press "Enter" to search
  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchMovies();
  };

  return (
    <div className="search-container">
      <input
        placeholder="Search for movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyPress} 
      />
      <button onClick={searchMovies} disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </div>
  );
}

export default Search;
