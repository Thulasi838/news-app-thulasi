import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const [localQuery, setLocalQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (localQuery.trim()) {
      // Navigates to the results page with the search term
      navigate(`/results?q=${localQuery}`);
    }
  };

  return (
    <div className="home-wrapper">
      <div className="hero-section">
        <h1 className="hero-title">
          News APP To <span className="highlight">Search</span>,{" "}
          <span className="highlight">Discover</span> <br />
          And <span className="highlight">Monitor</span> Global{" "}
          <span className="highlight">News</span>
        </h1>

        <p className="hero-subtitle">
          Your gateway to <span className="highlight">real-time</span>,
          <span className="orange-text"> reliable</span> global news.
        </p>

        <form className="hero-search-container" onSubmit={handleSearchSubmit}>
          <div className="search-input-group">
            <input
              type="text"
              placeholder="Enter a Topic or Keyword..."
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="hero-input"
            />
            <button type="submit" className="hero-search-btn">
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Home;
