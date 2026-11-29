export type PhotoSource = "family" | "guest";

export type PhotoFilter = "all" | PhotoSource;

export interface Photo {
  id: string;
  thumbUrl: string;
  fullUrl: string;
  uploaderName?: string;
  caption?: string;
  source: PhotoSource;
  createdAt: string;
}
