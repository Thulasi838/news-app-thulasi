import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/News/Home";
import ResultsPage from "./components/News/NewsPage";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<ResultsPage />} />
        {/* Categories - Reusing ResultsPage */}
        <Route path="/sports" element={<ResultsPage category="sports" />} />
        <Route path="/business" element={<ResultsPage category="business" />} />
        <Route path="/entertainment" element={<ResultsPage category="entertainment" />} />
        {/* You can add health, technology, science here later */}
      </Routes>
    </div>
  );
};
export default App;