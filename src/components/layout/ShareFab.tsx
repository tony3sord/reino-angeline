import { Fab } from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { colors } from "../../theme";

interface ShareFabProps {
  onClick: () => void;
}

export default function ShareFab({ onClick }: ShareFabProps) {
  return (
    <Fab
      variant="extended"
      color="primary"
      onClick={onClick}
      sx={{
        position: "fixed",
        right: 16,
        bottom: "calc(16px + env(safe-area-inset-bottom))",
        zIndex: 1100,
        border: `2px solid ${colors.gold}`,
        fontWeight: 700,
      }}
    >
      <PhotoCameraIcon sx={{ mr: 1 }} />
      ¡Comparte tu recuerdo!
    </Fab>
  );
}
