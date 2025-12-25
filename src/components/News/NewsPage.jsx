import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./NewsPage.css";

// We accept a 'category' prop now (passed from App.js)
function ResultsPage({ category }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  
  // Note: Date filtering is usually only supported on the 'everything' endpoint
  // but we will keep the state here to prevent errors, even if we disable it for categories.
  const [dateRange, setDateRange] = useState(""); 
  const pageSize = 10;

  const location = useLocation();
  const navigate = useNavigate();
  
  // Extract search query from URL (e.g., ?q=bitcoin)
  const query = new URLSearchParams(location.search).get("q");

  // Helper for dates
  const getDateString = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  useEffect(() => {
    const fetchNews = async () => {
      const API_KEY = "f6a25285644d464580123ac2116bd555";
      let url = "";

      // LOGIC: Determine which API Endpoint to use
      
      if (query) {
        // CASE 1: SEARCH MODE (User typed in search bar)
        // Endpoint: /everything
        url = `https://newsapi.org/v2/everything?q=${query}&language=en&pageSize=${pageSize}&page=${currentPage}&apiKey=${API_KEY}`;
        
        if (dateRange !== "") {
          const fromDate = getDateString(parseInt(dateRange));
          url += `&from=${fromDate}`;
        }

      } else if (category) {
        // CASE 2: CATEGORY MODE (User clicked Navbar link)
        // Endpoint: /top-headlines
        // Note: category param only works with top-headlines
        url = `https://newsapi.org/v2/top-headlines?category=${category}&country=us&pageSize=${pageSize}&page=${currentPage}&apiKey=${API_KEY}`;
      
      } else {
        // CASE 3: HOME PAGE (General Top Headlines)
        url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=${pageSize}&page=${currentPage}&apiKey=${API_KEY}`;
      }

      try {
        setLoading(true);
        const response = await axios.get(url);
        setNews(response.data.articles);
        // NewsAPI caps results at 100 for free tier
        setTotalResults(response.data.totalResults > 100 ? 100 : response.data.totalResults);
        setLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (error) {
        console.error("Error fetching news:", error);
        setLoading(false);
      }
    };

    fetchNews();
    
    // Rerun this effect if query, category, page, or date changes
  }, [query, category, currentPage, dateRange]); 

  // Determine Title based on mode
  const pageTitle = query 
    ? `Results for "${query}"` 
    : category 
      ? `${category.charAt(0).toUpperCase() + category.slice(1)} News` 
      : "Top Headlines";

  return (
    <div className="results-wrapper">
      <div className="results-header">
        <div className="header-left">
          {/* Only show Back button if we are searching */}
          {query && <button onClick={() => navigate("/")} className="back-btn">← Back</button>}
          <h2>{pageTitle}</h2>
        </div>

        {/* Only show date filter if we are in Search Mode (API limitation) */}
        {query && (
          <div className="header-right">
            <select 
              className="date-dropdown" 
              value={dateRange} 
              onChange={(e) => {
                setDateRange(e.target.value);
                setCurrentPage(1); 
              }}
            >
              <option value="">All Time</option>
              <option value="0">Today</option>
              <option value="7">Last 7 Days</option>
              <option value="15">Last 15 Days</option>
              <option value="30">Last 1 Month</option>
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <>
          <div className="five-column-grid">
            {news.map((article, index) => (
              <div key={index} className="mini-card">
                {/* Fallback image if urlToImage is null */}
                <img 
                  src={article.urlToImage || "https://via.placeholder.com/300x200?text=No+Image"} 
                  alt="news" 
                />
                <div className="mini-card-content">
                  <p className="source">{article.source.name}</p>
                  <h3>{article.title ? article.title.substring(0, 50) + "..." : "No Title"}</h3>
                  <a href={article.url} target="_blank" rel="noreferrer">Read More</a>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {totalResults > pageSize && (
            <div className="pagination">
              <button 
                disabled={currentPage === 1} 
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="page-btn"
              >Previous</button>
              <span className="page-info">
                Page <strong>{currentPage}</strong> of {Math.ceil(totalResults / pageSize)}
              </span>
              <button 
                disabled={currentPage === Math.ceil(totalResults / pageSize)} 
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="page-btn"
              >Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ResultsPage;