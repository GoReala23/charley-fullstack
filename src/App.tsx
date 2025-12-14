// ==========================================================
// ♾️ App.tsx | Charley FullStack™ Frontend Router
// ==========================================================
// 🧠 Purpose:
// Top-level app shell that manages routes and global layout.
//
// 🧩 Usage:
// Automatically mounted in main.tsx → renders page components.
// ==========================================================

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreationLab from "./pages/CreationLab";
import "./styles/global.css";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lab" element={<CreationLab />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
