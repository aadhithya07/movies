import { useState } from "react";

function Search({ setResults }) {
  const [query, setQuery] = useState("");

  const searchMovies = async () => {
    if (!query) return;

    const res = await fetch(
      `https://www.omdbapi.com/?s=${query}&apikey=7e8ce15a`
    );
    const data = await res.json();

    console.log(data); // DEBUG

    if (data.Response === "True") {
      setResults(data.Search);
    } else {
      setResults([]);
    }
  };

  return (
    <div>
      <input
        placeholder="Search for movies"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchMovies}>Search</button>
    </div>
  );
}

export default Search;
