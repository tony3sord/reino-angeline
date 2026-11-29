import { Box, Container, Typography } from "@mui/material";
import Crown from "../decor/Crown";
import { colors } from "../../theme";
import { CHILD_NAME } from "../../config";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        pb: 12,
        textAlign: "center",
        bgcolor: "primary.light",
        borderTop: `3px solid ${colors.gold}`,
      }}
    >
      <Container maxWidth="sm">
        <Crown sx={{ color: colors.gold, fontSize: 36 }} />
        <Typography
          sx={{
            fontFamily: '"Great Vibes", cursive',
            fontSize: "2rem",
            color: colors.roseDark,
          }}
        >
          Con amor, para {CHILD_NAME}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
          Este álbum es privado y solo se comparte con la familia. Si quieres
          que se elimine alguna foto, avisa a quien te compartió el enlace.
        </Typography>
      </Container>
    </Box>
  );
}
