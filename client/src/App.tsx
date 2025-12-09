// client/src/App.tsx
// Defines application routes using React Router.

import { Routes, Route, Navigate } from "react-router-dom";
import GalleryPage from "./components/GalleryPage/GalleryPage";
import PicturePage from "./components/PicturePage/PicturePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<GalleryPage />} />
      <Route path="/picture/:id" element={<PicturePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
