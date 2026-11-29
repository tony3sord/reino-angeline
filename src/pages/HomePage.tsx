import { useEffect, useMemo, useState } from "react";
import { Container } from "@mui/material";
import axios from "axios";
import AppHeader from "../components/layout/AppHeader";
import Footer from "../components/layout/Footer";
import ShareFab from "../components/layout/ShareFab";
import HeroSection from "../components/home/HeroSection";
import SectionTitle from "../components/common/SectionTitle";
import FilterChips from "../components/gallery/FilterChips";
import PhotoGrid from "../components/gallery/PhotoGrid";
import PhotoViewerDialog from "../components/gallery/PhotoViewerDialog";
import UploadDialog from "../components/upload/UploadDialog";
import type { PhotoFilter } from "../types";

export default function HomePage() {
  const [filter, setFilter] = useState<PhotoFilter>("all");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [photos, setPhotos] = useState<any[]>([]);
  const fetchPhotos = async () => {
    try {
      const response = await axios.get("http://localhost:3000/photos");

      const mappedPhotos = response.data.map((url: string, index: number) => ({
        id: index,
        thumbUrl: url,
        fullUrl: url,
        caption: `Foto ${index + 1}`,
        uploaderName: "Invitado",
        createdAt: new Date().toISOString(),
        source: "all",
      }));

      setPhotos(mappedPhotos);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    void fetchPhotos();
  }, []);

  const visiblePhotos = useMemo(
    () =>
      filter === "all"
        ? photos
        : photos.filter((photo) => photo.source === filter),
    [filter, photos],
  );

  return (
    <>
      <AppHeader photoCount={photos.length} />
      <main>
        <HeroSection onShare={() => setUploadOpen(true)} />
        <Container
          id="recuerdos"
          maxWidth="lg"
          sx={{ py: { xs: 6, md: 10 }, scrollMarginTop: "72px" }}
        >
          <SectionTitle
            title="Los tesoros del reino"
            subtitle="Cada foto es un recuerdo que brilla."
          />
          <FilterChips value={filter} onChange={setFilter} />
          <PhotoGrid photos={visiblePhotos} onSelect={setViewerIndex} />
        </Container>
      </main>
      <Footer />
      <ShareFab onClick={() => setUploadOpen(true)} />
      <PhotoViewerDialog
        photos={visiblePhotos}
        index={viewerIndex}
        onChange={setViewerIndex}
      />
      <UploadDialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploaded={() => void fetchPhotos()}
      />
    </>
  );
}
