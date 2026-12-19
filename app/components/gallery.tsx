import { GalleryViewer } from "./gallery-viewer";
import { Photo } from "./photo";

const photos = [
  [
    "/images/Theo/5.webp",
    "Above Kandy Lake",
    "Theo and two travellers looking out over Kandy Lake and the surrounding hills",
    "50% 28%",
  ],
  [
    "/images/Theo/1.webp",
    "Royal Botanical Gardens",
    "Theo and a traveller posing playfully along the royal palm avenue in Peradeniya",
    "50% 48%",
  ],
  [
    "/images/Theo/3.webp",
    "By the tuk-tuk",
    "Theo and two travellers smiling beside his tuk-tuk on a leafy Kandy road",
    "50% 24%",
  ],
  [
    "/images/Theo/7.webp",
    "Herbal tea break",
    "Theo and travellers sharing warm cups of herbal tea on a green veranda",
    "50% 32%",
  ],
  [
    "/images/Theo/theo.webp",
    "Kandy Lake Viewpoint",
    "Theo smiling with travellers at a viewpoint overlooking Kandy Lake",
    "55% 24%",
  ],
  [
    "/images/Theo/6.webp",
    "Ceylon tea tasting",
    "Theo and travellers enjoying a cup of Ceylon tea during a tea factory stop",
    "50% 22%",
  ],
  [
    "/images/Theo/9.webp",
    "Hilltop view over Kandy",
    "Theo and a traveller overlooking Kandy city and the lake from the hillside",
    "50% 36%",
  ],
  [
    "/images/Theo/2.webp",
    "Lunch stop in Kandy",
    "Theo sharing a relaxed lunch stop with a traveller in Kandy",
    "55% 22%",
  ],
  [
    "/images/Theo/8.webp",
    "Sunny ridge above Kandy",
    "Theo smiling with two travellers at a sunny hilltop viewpoint above Kandy",
    "50% 40%",
  ],
] as const;

export function Gallery() {
  return (
    <GalleryViewer photos={photos.map(([src, title, alt]) => [src, title, alt])}>
      {photos.map(([src, , alt, objectPosition], i) => (
        <Photo
          key={src}
          src={src}
          alt={alt}
          style={{ objectPosition }}
          sizes={
            i === 0
              ? "(max-width: 720px) 92vw, (max-width: 1440px) 39vw, 600px"
              : i === 4 || i === 7
                ? "(max-width: 720px) 46vw, (max-width: 1440px) 39vw, 600px"
                : "(max-width: 720px) 46vw, (max-width: 1440px) 32vw, 480px"
          }
        />
      ))}
    </GalleryViewer>
  );
}