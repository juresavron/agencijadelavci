export type MediaLicense = "Pexels" | "CC0";

export type LibraryAsset = {
  url: string;
  name: string;
  credit: string;
  sourceUrl: string;
  license: MediaLicense;
  width: number;
  height: number;
  bytes?: number;
};

const builtinAssets: LibraryAsset[] = [
  { url: "/images/slovenia-bled-hero.webp", name: "Lake Bled · desktop", credit: "Pixabay, via Pexels", sourceUrl: "https://www.pexels.com/photo/scenic-view-of-lake-against-sky-during-sunset-258136/", license: "CC0", width: 2000, height: 1126 },
  { url: "/images/slovenia-bled-mobile.webp", name: "Lake Bled · mobile", credit: "Pixabay, via Pexels", sourceUrl: "https://www.pexels.com/photo/scenic-view-of-lake-against-sky-during-sunset-258136/", license: "CC0", width: 850, height: 1280 },
  { url: "/images/workshop-support.webp", name: "Workshop tools", credit: "Anna Shvets, via Pexels", sourceUrl: "https://www.pexels.com/photo/carpentry-with-professionals-tools-on-table-5711901/", license: "Pexels", width: 1120, height: 1680 },
  { url: "/images/document-support.webp", name: "Paperwork", credit: "cottonbro studio, via Pexels", sourceUrl: "https://www.pexels.com/photo/black-pen-and-eyeglasses-on-blank-paper-7012252/", license: "Pexels", width: 1120, height: 1680 },
  { url: "/images/slovenia-share.jpg", name: "Lake Bled · social preview", credit: "Pixabay, via Pexels", sourceUrl: "https://www.pexels.com/photo/scenic-view-of-lake-against-sky-during-sunset-258136/", license: "CC0", width: 1200, height: 630 },
];

/** Metadata for verified bundled assets; no filesystem or storage writes. */
export function getMediaLibrary(): LibraryAsset[] {
  return builtinAssets.map((asset) => ({ ...asset }));
}
