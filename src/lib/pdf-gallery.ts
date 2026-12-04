import activitiesPage18 from "@/assets/pdf-original-hd/sevakund/sevakund-page-18.jpg";
import activitiesPage19 from "@/assets/pdf-original-hd/sevakund/sevakund-page-19.jpg";
import mediaPage20 from "@/assets/pdf-original-hd/sevakund/sevakund-page-20.jpg";
import mediaPage21 from "@/assets/pdf-original-hd/sevakund/sevakund-page-21.jpg";
import { curatedGalleryImages } from "@/lib/original-images";

export type GalleryImage = (typeof curatedGalleryImages)[number] & {
  title: string;
  tag: string;
};

function pickCuratedImage(fileName: string) {
  const image = curatedGalleryImages.find((item) => item.fileName === fileName);
  if (!image) {
    throw new Error(`Missing curated gallery image: ${fileName}`);
  }

  return image;
}

function createGalleryImage(fileName: string, title: string, tag: string): GalleryImage {
  return {
    ...pickCuratedImage(fileName),
    title,
    tag,
  };
}

export const homepageGalleryImages: GalleryImage[] = [
  createGalleryImage("community-relief.jpg", "Community relief support", "Field Work"),
  createGalleryImage("education-support.jpg", "Education support and outreach", "Education"),
  createGalleryImage("women-event.jpg", "Women's event highlights", "Community"),
  createGalleryImage("field-work.jpg", "Ground-level service moments", "Outreach"),
  createGalleryImage("agriculture-community.jpg", "Rural and plantation activity", "Agriculture"),
  createGalleryImage("programs-collage.jpg", "Programs and distribution drives", "Highlights"),
];

export const galleryFieldImages: GalleryImage[] = homepageGalleryImages;

export const galleryMediaImages: GalleryImage[] = [
  createGalleryImage("media-coverage.jpg", "Press and public coverage", "Media"),
  createGalleryImage("founder-awards.jpg", "Ceremony and recognition moments", "Recognition"),
];

export const pdfGalleryImages = [...galleryFieldImages, ...galleryMediaImages];
export const galleryHeroImage = galleryFieldImages[0]?.src ?? galleryMediaImages[0]?.src;

export const profileGalleryPages = [
  { src: activitiesPage18, title: "Trust activities, page 18" },
  { src: activitiesPage19, title: "Trust activities, page 19" },
  { src: mediaPage20, title: "Newspaper coverage, page 20" },
  { src: mediaPage21, title: "Newspaper coverage, page 21" },
];
