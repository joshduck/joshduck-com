import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Speaking from "./pages/Speaking";
import Resume from "./pages/Resume";
import PeriodicTable from "./pages/PeriodicTable";
import NotFound from "./pages/NotFound";

export const pages = {
  "/": Home,
  "/resume.html": Resume,
  "/periodic-table.html": PeriodicTable,
  "/projects.html": Projects,
  "/speaking.html": Speaking
};

export default function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        {Object.entries(pages).map(([path, Component]) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
