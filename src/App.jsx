import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Work from "./pages/Work.jsx";

// "/" is Home. Projects lives on that page, in the section after the hero.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Navigate to="/#projects" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/work/:id" element={<Work />} />
      </Routes>
    </BrowserRouter>
  );
}
