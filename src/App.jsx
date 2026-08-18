import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./Pages/Home";
import { ProjectDetailPage } from "./components/ProjectsDetailPage";
import { NotFound } from "./Pages/NotFound";
import { ThemeToggle } from "./components/ThemeToggle"; // Import ThemeToggle

function App() {
  return (
    <BrowserRouter>
      {/* ThemeToggle rendered outside Routes stays visible on all pages */}
      <ThemeToggle />

      <Routes>
        <Route index element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;