// import { Box, Button, Container, Stack, Typography } from "@mui/material";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { keyframes } from "@emotion/react";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import Crown from "../decor/Crown";
import CountdownBadge from "./CountdownBadge";
import { CHILD_NAME, HERO_PHOTO } from "../../config";
import { colors } from "../../theme";

const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(8deg); }
`;

interface SparkleProps {
  top: string;
  left: string;
  size: number;
  delay: number;
}

function Sparkle({ top, left, size, delay }: SparkleProps) {
  return (
    <AutoAwesomeIcon
      sx={{
        position: "absolute",
        top,
        left,
        fontSize: size,
        color: colors.gold,
        opacity: 0.8,
        pointerEvents: "none",
        animation: `${float} 4s ease-in-out ${delay}s infinite`,
        "@media (prefers-reduced-motion: reduce)": { animation: "none" },
      }}
    />
  );
}

interface HeroSectionProps {
  onShare: () => void;
}

export default function HeroSection({ onShare }: HeroSectionProps) {
  const scrollToGallery = () => {
    document
      .getElementById("recuerdos")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 6, md: 10 },
        background:
          "linear-gradient(160deg, #FFE3F1 0%, #FFF8FB 45%, #E8DAFF 100%)",
      }}
    >
      <Sparkle top="8%" left="6%" size={28} delay={0} />
      <Sparkle top="18%" left="88%" size={36} delay={1} />
      <Sparkle top="60%" left="4%" size={22} delay={2} />
      <Sparkle top="82%" left="48%" size={26} delay={0.5} />
      <Sparkle top="70%" left="92%" size={30} delay={1.5} />

      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 5, md: 8 }}
          sx={{
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Stack
            spacing={3}
            sx={{
              alignItems: { xs: "center", md: "flex-start" },
              textAlign: { xs: "center", md: "left" },
              flex: 1,
            }}
          >
            <Crown sx={{ fontSize: 56, color: colors.gold }} />
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "4rem", md: "6rem" },
                lineHeight: 1.05,
                color: colors.roseDark,
              }}
            >
              {CHILD_NAME}
            </Typography>
            <Typography variant="h5" component="p" sx={{ fontWeight: 600 }}>
              ¡Feliz cumpleaños, princesa! Todo el reino celebra contigo.
            </Typography>
            <CountdownBadge />
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={scrollToGallery}
              >
                Descubre los recuerdos
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                size="large"
                startIcon={<PhotoCameraIcon />}
                onClick={onShare}
              >
                ¡Comparte tu recuerdo!
              </Button>
            </Stack>
          </Stack>

          <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <Box
              component="img"
              src={HERO_PHOTO}
              alt={`Foto de ${CHILD_NAME}`}
              sx={{
                width: { xs: "78%", sm: 320, md: 380 },
                aspectRatio: "4 / 5",
                objectFit: "cover",
                borderRadius: "999px 999px 32px 32px",
                border: `6px solid ${colors.gold}`,
                boxShadow: "0 20px 40px rgba(184, 58, 122, 0.25)",
              }}
            />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
