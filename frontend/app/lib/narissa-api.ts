export type ArtworkSummary = {
  slug: string;
  title: string;
  category: string;
  medium: string;
  size: string | null;
  priceInr: number;
  availability: string;
  featured: boolean;
  printAvailable: boolean;
  primaryMediaKey: string | null;
};

export type ArtworkMedia = {
  type: "IMAGE" | "VIDEO";
  storageKey: string;
  altText: string | null;
  sortOrder: number;
  primary: boolean;
};

export type ArtworkDetail = ArtworkSummary & {
  description: string | null;
  substrate: string | null;
  yearCreated: number | null;
  printEditionLimit: number | null;
  media: ArtworkMedia[];
};

export class NarissaApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "NarissaApiError";
  }
}

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080").replace(/\/$/, "");

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, { cache: "no-store" });

  if (!response.ok) {
    throw new NarissaApiError(`Narissa API request failed for ${path}`, response.status);
  }

  return response.json() as Promise<T>;
}

export function getPublicArtworks(): Promise<ArtworkSummary[]> {
  return request<ArtworkSummary[]>("/api/v1/public/artworks");
}

export function getPublicArtwork(slug: string): Promise<ArtworkDetail> {
  return request<ArtworkDetail>(`/api/v1/public/artworks/${encodeURIComponent(slug)}`);
}

export function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatAvailability(value: string): string {
  return value.toLowerCase().replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function toneForCategory(category: string): string {
  return {
    "Paintings": "ochre",
    "Charcoal Art": "plum",
    "Watercolours": "sage",
    "Pastel Art": "rose",
    "Portraits": "portrait",
    "Crafts": "craft",
  }[category] ?? "ochre";
}
