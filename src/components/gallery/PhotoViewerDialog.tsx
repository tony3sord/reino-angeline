import { useCallback, useEffect, useRef } from "react";
import type { TouchEvent as ReactTouchEvent } from "react";
import {
  Box,
  Dialog,
  IconButton,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { colors } from "../../theme";
import type { Photo } from "../../types";

interface PhotoViewerDialogProps {
  photos: Photo[];
  index: number | null; // null = cerrado
  onChange: (index: number | null) => void;
}

const navButtonSx = {
  position: "absolute",
  zIndex: 1,
  bgcolor: "rgba(255, 255, 255, 0.85)",
  "&:hover": { bgcolor: "#FFFFFF" },
} as const;

export default function PhotoViewerDialog({
  photos,
  index,
  onChange,
}: PhotoViewerDialogProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const touchStartX = useRef<number | null>(null);

  const count = photos.length;
  const photo = index !== null ? photos[index] : null;
  const position = index !== null ? index + 1 : 0;

  const goPrev = useCallback(() => {
    if (index !== null && count > 0) onChange((index - 1 + count) % count);
  }, [index, count, onChange]);

  const goNext = useCallback(() => {
    if (index !== null && count > 0) onChange((index + 1) % count);
  }, [index, count, onChange]);

  useEffect(() => {
    if (index === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, goPrev, goNext]);

  const handleTouchStart = (event: ReactTouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: ReactTouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 50) return;
    if (deltaX > 0) goPrev();
    else goNext();
  };

  return (
    <Dialog
      open={index !== null}
      onClose={() => onChange(null)}
      fullScreen={fullScreen}
      maxWidth="md"
      fullWidth
      aria-labelledby="visor-titulo"
    >
      {photo && (
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            height: fullScreen ? "100%" : "auto",
            bgcolor: "background.paper",
          }}
        >
          <IconButton
            aria-label="Cerrar"
            onClick={() => onChange(null)}
            sx={{ ...navButtonSx, top: 8, right: 8, zIndex: 2 }}
          >
            <CloseIcon />
          </IconButton>

          <Box
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            sx={{
              position: "relative",
              flex: 1,
              minHeight: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#2A1F33",
              touchAction: "pan-y",
            }}
          >
            {count > 1 && (
              <IconButton
                aria-label="Foto anterior"
                onClick={goPrev}
                sx={{ ...navButtonSx, left: 8 }}
              >
                <ArrowBackIosNewIcon />
              </IconButton>
            )}
            <Box
              component="img"
              src={photo.fullUrl}
              alt={photo.caption ?? "Recuerdo del cumpleaños"}
              sx={{
                display: "block",
                maxWidth: "100%",
                maxHeight: "72vh",
                objectFit: "contain",
              }}
            />
            {count > 1 && (
              <IconButton
                aria-label="Foto siguiente"
                onClick={goNext}
                sx={{ ...navButtonSx, right: 8 }}
              >
                <ArrowForwardIosIcon />
              </IconButton>
            )}
          </Box>

          <Box
            sx={{
              p: 2,
              textAlign: "center",
              borderTop: `3px solid ${colors.gold}`,
            }}
          >
            <Typography
              id="visor-titulo"
              sx={{ fontWeight: 700, fontSize: "1.1rem" }}
            >
              {photo.caption ?? "Un recuerdo especial"}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {photo.uploaderName ? `De ${photo.uploaderName} · ` : ""}
              {position} / {count}
            </Typography>
          </Box>
        </Box>
      )}
    </Dialog>
  );
}
