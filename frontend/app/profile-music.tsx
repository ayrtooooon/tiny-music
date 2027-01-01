"use client";

import { useState } from "react";
import type { TopFourAlbum } from "./top-four";

const catalog = [
  { id: "heaven-or-las-vegas", title: "Heaven or Las Vegas", artist: "Cocteau Twins", cover: "cover-cocteau" },
  { id: "dynamo", title: "Dynamo", artist: "Soda Stereo", cover: "cover-dynamo" },
  { id: "loveless", title: "Loveless", artist: "My Bloody Valentine", cover: "cover-loveless" },
  { id: "bloom", title: "Bloom", artist: "Beach House", cover: "cover-bloom" },
  { id: "dummy", title: "Dummy", artist: "Portishead", cover: "cover-dummy" },
  { id: "vespertine", title: "Vespertine", artist: "Björk", cover: "cover-vespertine" },
];

type Album = TopFourAlbum & { cover?: string };

const limit = 4;
const recommendedAlbumId = "heaven-or-las-vegas";

export function ProfileMusic({
  profileName,
  initialTopFour,
}: {
  profileName: string;
  initialTopFour: TopFourAlbum[];
}) {
  const catalogById = new Map<string, Album>(catalog.map((album) => [album.id, album]));
  const initialAlbums = initialTopFour.map((album) => ({
    ...album,
    cover: catalogById.get(album.id)?.cover,
  }));
  for (const album of initialAlbums) catalogById.set(album.id, album);
  const recommendedAlbum = initialAlbums.find((album) => album.id === recommendedAlbumId);
  const [{ albums, recommendation }, setSelection] = useState<{
    albums: Album[];
    recommendation: { album: Album; note: string } | null;
  }>({
    albums: initialAlbums,
    recommendation: recommendedAlbum
      ? { album: recommendedAlbum, note: "Si te gustan las guitarras de Dynamo, probá este disco." }
      : null,
  });
  const isFull = albums.length === limit;

  function toggleAlbum(album: Album) {
    setSelection((current) => {
      if (current.albums.some((entry) => entry.id === album.id)) {
        return {
          albums: current.albums.filter((entry) => entry.id !== album.id),
          recommendation: current.recommendation?.album.id === album.id ? null : current.recommendation,
        };
      }

      if (current.albums.length >= limit) return current;

      return { ...current, albums: [...current.albums, album] };
    });
  }

  return (
    <>
      <nav className="panel profile-index" aria-labelledby="index-heading">
        <h2 className="panel-bar" id="index-heading">En esta ficha</h2>
        <ul>
          <li><a href="#top-4">Top 4</a></li>
          {recommendation && <li><a href="#empeza-por-aca">Empezá por acá</a></li>}
          <li><a href="#catalogo">Elegir discos</a></li>
        </ul>
      </nav>

      <div className="profile-content grid min-w-0 content-start gap-2">
        <section className="panel" aria-labelledby="top-4">
          <h2 id="top-4" className="panel-bar">Top 4 de {profileName}</h2>
          {albums.length === 0 ? (
            <p className="empty-selection">Tu Top 4 está vacío. Elegí un disco del catálogo para empezar.</p>
          ) : (
            <ol className="album-shelf grid grid-cols-2 sm:grid-cols-4">
              {albums.map((album) => (
                <li key={album.id} className="min-w-0">
                  <span className={`album-cover ${album.cover ?? ""}`} aria-hidden="true" />
                  <strong>{album.title}</strong>
                  <span className="album-artist">{album.artist}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        {recommendation && (
          <section className="panel recommendation-panel" aria-labelledby="empeza-por-aca">
            <h2 id="empeza-por-aca" className="panel-bar">Empezá por acá</h2>
            <div className="recommendation-body flex items-start gap-3">
              <span className={`album-cover ${recommendation.album.cover ?? ""}`} aria-hidden="true" />
              <div className="min-w-0">
                <h3>{recommendation.album.title}</h3>
                <p className="album-artist">{recommendation.album.artist}</p>
                <blockquote>«{recommendation.note}»</blockquote>
              </div>
            </div>
          </section>
        )}

        <section className="panel" aria-labelledby="catalogo">
          <h2 id="catalogo" className="panel-bar">Elegir discos</h2>
          <p role="status" className="catalog-status">
            <strong>{albums.length} de {limit} discos elegidos.</strong>{" "}
            {isFull ? "Desmarcá un disco para elegir otro." : "Marcá los discos que querés en tu Top 4."}
          </p>
          <fieldset className="album-catalog grid sm:grid-cols-2">
            <legend className="sr-only">Catálogo de prueba</legend>
            {Array.from(catalogById.values(), (album) => {
              const isSelected = albums.some((entry) => entry.id === album.id);

              return (
                <label className="catalog-option" key={album.id}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={isFull && !isSelected}
                    onChange={() => toggleAlbum(album)}
                  />
                  <span className="min-w-0">
                    <strong>{album.title}</strong>
                    <span className="album-artist">{album.artist}</span>
                  </span>
                </label>
              );
            })}
          </fieldset>
        </section>
      </div>
    </>
  );
}
