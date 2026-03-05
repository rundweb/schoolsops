import React from "react";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./layouts/LoginPage";
import Dashboard from "./layouts/Dashboard";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
};

export default App;
