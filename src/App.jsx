import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Layout from "./components/Layout";
import Pagenotfound from "./components/Pagenotfound";
import Login from "./pages/Login";
import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/privacy" element={<Privacy />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Pagenotfound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
