import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import TrainerPage from "./pages/TrainerPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/trainer" element={<TrainerPage />} />
    </Routes>
  );
}
