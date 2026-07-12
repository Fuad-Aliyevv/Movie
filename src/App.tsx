import { useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "./components/Header";
import { movies } from "./data/movies";

function App() {
  const { t } = useTranslation();

  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header />

      <div className="container">
        <h1>{t("title")} 🎬</h1>

        <input
          type="text"
          placeholder={t("search")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="movies">
          {filteredMovies.map((movie) => (
            <div className="card" key={movie.id}>
              <img
                src={movie.image}
                alt={movie.title}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/200x300";
                }}
              />

              <h3>{movie.title}</h3>
              <p>{movie.year}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;