// ArtGallery.jsx
// A single-file React component for a modern responsive art gallery.
// Tailwind CSS classes are used for styling (no Tailwind import here — ensure your project has Tailwind configured).
// Uses framer-motion for smooth animations and lucide-react for icons (both optional).
// Replace `GALLERY_IMAGES` with your own image URLs or import images and map them into the same shape.

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight, Search, Grid } from "lucide-react";

// Sample images (Unsplash) — replace these with your exported images or local imports.
const GALLERY_IMAGES = [
  { id: 1, src: "https://images.unsplash.com/photo-1526318472351-c75fcf070bc4?w=1600&q=80&auto=format&fit=crop", title: "Blue Horizon", artist: "A. Rivera", category: "Landscape", year: 2021 },
  { id: 2, src: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=1600&q=80&auto=format&fit=crop", title: "City Lines", artist: "M. Chen", category: "Urban", year: 2019 },
  { id: 3, src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&q=80&auto=format&fit=crop", title: "Still Life", artist: "L. Gomez", category: "Still Life", year: 2018 },
  { id: 4, src: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=1600&q=80&auto=format&fit=crop", title: "Gentle Waves", artist: "S. Nair", category: "Landscape", year: 2022 },
  { id: 5, src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80&auto=format&fit=crop", title: "Abstract Color", artist: "R. Ito", category: "Abstract", year: 2020 },
  { id: 6, src: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=1600&q=80&auto=format&fit=crop", title: "Forest Light", artist: "K. Silva", category: "Landscape", year: 2023 },
  { id: 7, src: "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=1600&q=80&auto=format&fit=crop", title: "Lines & Shapes", artist: "M. Cole", category: "Abstract", year: 2017 },
  { id: 8, src: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=1600&q=80&auto=format&fit=crop", title: "Quiet Alley", artist: "N. Patel", category: "Urban", year: 2024 }
];

export default function ArtGallery({ images = GALLERY_IMAGES }) {
  const [items, setItems] = useState(images);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [columns, setColumns] = useState(3);
  const lightboxRef = useRef(null);

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      if (width < 640) setColumns(1);
      else if (width < 1024) setColumns(2);
      else setColumns(3);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    // keyboard navigation for lightbox
    function onKey(e) {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
      if (e.key === "ArrowRight") nextLightbox();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  function openLightbox(index) {
    setLightboxIndex(index);
    // focus for accessibility
    setTimeout(() => lightboxRef.current?.focus(), 40);
  }
  function closeLightbox() {
    setLightboxIndex(null);
  }
  function prevLightbox() {
    setLightboxIndex((i) => (i === 0 ? filtered.length - 1 : i - 1));
  }
  function nextLightbox() {
    setLightboxIndex((i) => (i === filtered.length - 1 ? 0 : i + 1));
  }

  const categories = ["All", ...Array.from(new Set(images.map((i) => i.category)))];

  const filtered = items.filter((it) => {
    const matchesCategory = category === "All" || it.category === category;
    const matchesQuery =
      query.trim() === "" || `${it.title} ${it.artist} ${it.year}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  useEffect(() => {
    // For demo — if the `images` prop changes, reset list.
    setItems(images);
  }, [images]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Art Gallery</h1>
          <p className="text-gray-500 mt-1">Responsive gallery with lightbox, search and filters.</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center bg-white border rounded-md px-2 py-1 shadow-sm">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              aria-label="Search artworks"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, artist or year"
              className="outline-none placeholder-gray-400 text-sm w-52"
            />
          </div>

          <div className="hidden sm:block">
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border rounded-md px-3 py-1 bg-white text-sm"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button
            title="Toggle layout"
            onClick={() => setColumns((c) => (c === 1 ? 3 : c - 1))}
            className="p-2 border rounded-md ml-1"
          >
            <Grid className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main>
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`
          }}
        >
          {filtered.map((img, idx) => (
            <motion.figure
              key={img.id}
              layout
              whileHover={{ scale: 1.02 }}
              className="relative rounded-lg overflow-hidden bg-gray-50 shadow-sm"
            >
              <button
                onClick={() => openLightbox(idx)}
                className="block w-full h-full text-left"
                aria-label={`Open ${img.title} by ${img.artist}`}
              >
                <img
                  src={img.src}
                  alt={`${img.title} by ${img.artist}`}
                  className="w-full h-56 object-cover block"
                  loading="lazy"
                />
                <figcaption className="p-3">
                  <div className="font-semibold">{img.title}</div>
                  <div className="text-sm text-gray-500">{img.artist} • {img.year}</div>
                </figcaption>
              </button>
            </motion.figure>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500">No artworks match your search.</div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/60" onClick={closeLightbox} />

            <motion.div
              ref={lightboxRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              initial={{ y: 30, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -20, scale: 0.98 }}
              className="relative max-w-4xl w-full mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-3 border-b">
                <div className="text-sm font-medium">{filtered[lightboxIndex].title} — {filtered[lightboxIndex].artist}</div>
                <div className="flex items-center gap-2">
                  <button onClick={prevLightbox} className="p-2 rounded-md hover:bg-gray-100">
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  <button onClick={nextLightbox} className="p-2 rounded-md hover:bg-gray-100">
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <button onClick={closeLightbox} className="p-2 rounded-md hover:bg-gray-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                <div className="sm:col-span-2">
                  <img
                    src={filtered[lightboxIndex].src}
                    alt={filtered[lightboxIndex].title}
                    className="w-full h-[60vh] object-contain bg-gray-50 rounded-md"
                  />
                </div>

                <aside className="sm:col-span-1">
                  <h3 className="text-lg font-semibold mb-2">About this work</h3>
                  <p className="text-sm text-gray-600 mb-3">{filtered[lightboxIndex].title} by {filtered[lightboxIndex].artist}. {filtered[lightboxIndex].year} • {filtered[lightboxIndex].category}</p>

                  <div className="text-sm text-gray-700">
                    <strong>Details</strong>
                    <ul className="mt-2 list-disc list-inside text-gray-600">
                      <li>High-res image preview</li>
                      <li>Artist: {filtered[lightboxIndex].artist}</li>
                      <li>Category: {filtered[lightboxIndex].category}</li>
                    </ul>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button className="px-3 py-2 border rounded-md text-sm">Download</button>
                    <button className="px-3 py-2 border rounded-md text-sm">Share</button>
                  </div>
                </aside>
              </div>

              <div className="p-3 border-t">
                <div className="flex gap-2 overflow-x-auto">
                  {filtered.map((f, i) => (
                    <button
                      key={f.id}
                      onClick={() => setLightboxIndex(i)}
                      className={`shrink-0 rounded-md overflow-hidden w-20 h-12 border ${i === lightboxIndex ? "ring-2 ring-offset-2" : "opacity-70"}`}
                    >
                      <img src={f.src} alt={f.title} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-8 text-sm text-gray-500 text-center">Tip: Replace the sample image URLs with your images (import or public URLs). The component is accessible and keyboard-friendly.</footer>
    </div>
  );
}

/*
USAGE
1. Ensure your project has Tailwind CSS configured.
2. Install optional packages: framer-motion and lucide-react
   npm i framer-motion lucide-react
3. Place this file in your React app and import: import ArtGallery from './ArtGallery';
4. Provide your own images: <ArtGallery images={myImages} /> where myImages is an array of objects: {id, src, title, artist, category, year}

CUSTOMIZATION IDEAS
- Add categories or tags per user input
- Replace the grid with a masonry layout library
- Add server-driven pagination and lazy-loading of full-resolution images
- Add lightbox zoom and pinch gestures for mobile
*/
