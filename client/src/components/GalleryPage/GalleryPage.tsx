// client/src/components/GalleryPage/GalleryPage.tsx
// Gallery page: fetches pictures, search box, responsive 3-col grid.
// Uses absolute image URLs so cards always render images.

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../api"; // ensure Vite picks env
import { api, API } from "../../api";
import "./GalleryPage.css";

type Picture = {
  id: string;
  src: string;        // e.g. "/static/art/xxx.jpg"
  title: string;
  artist: string;
  description: string;
};

export default function GalleryPage() {
  const [pics, setPics] = useState<Picture[]>([]);
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    load(q);
  }, [q]);

  async function load(query = "") {
    try {
      const r = await api<Picture[]>(
        `/api/pictures${query ? `?q=${encodeURIComponent(query)}` : ""}`
      );
      setPics(r);
    } catch (e: any) {
      setErr(e.message ?? "Failed to load");
    }
  }

  function fullSrc(src: string) {
    return src.startsWith("http") ? src : new URL(src, API).toString();
  }

  return (
    <div className="gallery-page">
      {/* Header */}
      <header className="gp-header">
        <h1 className="gp-title">Artisan Gallery</h1>
        <p className="gp-subtitle">
          Discover extraordinary artworks from contemporary masters and emerging artists
        </p>
        <div className="gp-search">
          <input
            placeholder="Search artworks or artists..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search artworks"
          />
          <span className="gp-search-icon" aria-hidden="true">🔍</span>
        </div>
      </header>

      <p className="gp-count">
        {pics.length} {pics.length === 1 ? "artwork found" : "artworks found"}
      </p>

      {err && <p style={{ color: "crimson", textAlign: "center" }}>Error: {err}</p>}

      {/* Grid */}
      <div className="gp-grid">
        {pics.map((p) => (
          <Link key={p.id} to={`/picture/${p.id}`} className="gp-card">
            <img className="gp-card-img" src={fullSrc(p.src)} alt={p.title} />
            <div className="gp-card-body">
              <h3 className="gp-card-title">{p.title}</h3>
              <p className="gp-card-artist">Artist: {p.artist}</p>
              <p className="gp-card-desc">{p.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
