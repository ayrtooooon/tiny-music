export type TopFourAlbum = {
  id: string;
  title: string;
  artist: string;
};

function isAlbum(value: unknown): value is TopFourAlbum {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value && typeof value.id === "string" && value.id.trim().length > 0 &&
    "title" in value && typeof value.title === "string" && value.title.trim().length > 0 &&
    "artist" in value && typeof value.artist === "string" && value.artist.trim().length > 0
  );
}

export async function loadJohnDoesTopFour(): Promise<TopFourAlbum[] | null> {
  try {
    const origin = process.env.TINY_MUSIC_BACKEND_URL ?? "http://127.0.0.1:8080";
    const response = await fetch(new URL("/api/profiles/john-doe/top-4", origin), {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`Top 4 request failed with HTTP ${response.status}.`);
    }

    const albums: unknown = await response.json();
    if (
      !Array.isArray(albums) ||
      albums.length > 4 ||
      !albums.every(isAlbum) ||
      new Set(albums.map((album) => album.id)).size !== albums.length
    ) {
      throw new Error("The Top 4 response has an invalid format.");
    }

    return albums;
  } catch (error) {
    console.error("Could not load John Doe's Top 4:", error);
    return null;
  }
}
