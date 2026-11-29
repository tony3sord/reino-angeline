import { Box, Typography } from "@mui/material";
import PhotoCard from "./PhotoCard";
import type { Photo } from "../../types";

interface PhotoGridProps {
  photos: Photo[];
  onSelect: (index: number) => void;
}

export default function PhotoGrid({ photos, onSelect }: PhotoGridProps) {
  console.log(photos);

  if (photos.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 6 }}>
        <Typography sx={{ color: "text.secondary" }}>
          Aún no hay recuerdos aquí. ¡Sé el primero en compartir uno! 👑
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          sm: "repeat(3, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: { xs: 1.5, md: 3 },
      }}
    >
      {photos.map((photo, i) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          index={i}
          onOpen={() => onSelect(i)}
        />
      ))}
    </Box>
  );
}
