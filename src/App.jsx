import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ThemeColors from "./Components/Shared/ui";
import Mainlayout from "./layout/Mainlayout";
import Home from "./Pages/Home";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Mainlayout />}>
        <Route index element={<Home />} />
        </Route>
        <Route path="/theme" element={<ThemeColors />} />
      </Routes>
    </Router>
  );
};

export default App;
