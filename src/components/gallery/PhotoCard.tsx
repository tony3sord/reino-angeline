import { useState } from "react";
import {
  Box,
  Card,
  CardActionArea,
  Chip,
  Skeleton,
  Typography,
} from "@mui/material";
import { keyframes } from "@emotion/react";
import Crown from "../decor/Crown";
import { colors } from "../../theme";
import type { Photo } from "../../types";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Una foto se marca como "Nuevo" si tiene menos de estos días
const NEW_DAYS = 7;

function isRecent(isoDate: string): boolean {
  const ageMs = Date.now() - new Date(isoDate).getTime();
  return ageMs < NEW_DAYS * 86_400_000;
}

interface PhotoCardProps {
  photo: Photo;
  index: number;
  onOpen: () => void;
}

export default function PhotoCard({ photo, index, onOpen }: PhotoCardProps) {
  const [loaded, setLoaded] = useState(false);
  const caption = photo.caption ?? "Un recuerdo especial";

  return (
    <Card
      sx={{
        border: "2px solid",
        borderColor: "primary.light",
        transition:
          "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        animation: `${fadeUp} 0.5s ease backwards`,
        animationDelay: `${Math.min(index, 11) * 60}ms`,
        "@media (hover: hover)": {
          "&:hover": {
            transform: "translateY(-4px)",
            borderColor: colors.gold,
            boxShadow: "0 14px 32px rgba(184, 58, 122, 0.22)",
          },
        },
        "@media (prefers-reduced-motion: reduce)": {
          animation: "none",
          transition: "none",
        },
      }}
    >
      <CardActionArea onClick={onOpen} aria-label={`Ver recuerdo: ${caption}`}>
        <Box
          sx={{
            position: "relative",
            aspectRatio: "4 / 5",
            bgcolor: "primary.light",
          }}
        >
          {!loaded && (
            <Skeleton
              variant="rectangular"
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }}
            />
          )}
          <Box
            component="img"
            src={photo.fullUrl}
            alt={caption}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            sx={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: loaded ? 1 : 0,
              transition: "opacity 0.4s ease",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: 8,
              left: 8,
              width: 32,
              height: 32,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              bgcolor: "rgba(255, 255, 255, 0.9)",
              border: `1px solid ${colors.gold}`,
            }}
          >
            <Crown sx={{ fontSize: 18, color: colors.gold }} />
          </Box>
          {isRecent(photo.createdAt) && (
            <Chip
              label="Nuevo"
              size="small"
              color="primary"
              sx={{ position: "absolute", top: 8, right: 8, fontWeight: 700 }}
            />
          )}
        </Box>

        <Box sx={{ p: 1.5 }}>
          <Typography
            sx={{
              fontWeight: 700,
              lineHeight: 1.3,
              minHeight: "2.6em",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {caption}
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5, color: "text.secondary" }}>
            {photo.uploaderName ? `De ${photo.uploaderName}` : "Con cariño"}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  );
}
