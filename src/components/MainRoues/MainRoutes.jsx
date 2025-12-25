import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";

// Lazy loaded components
const Home = lazy(() => import("./pages/Home"));
const Technology = lazy(() => import("./pages/Technology"));
const Sports = lazy(() => import("./pages/Sports"));
const Business = lazy(() => import("./pages/Business"));

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/business" element={<Business />} />
          
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
