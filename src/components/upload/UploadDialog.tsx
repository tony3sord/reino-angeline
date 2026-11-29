import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import Crown from "../decor/Crown";
import { uploadPhoto } from "../../api/photos";
import { colors } from "../../theme";
import type { PhotoSource } from "../../types";

const MAX_SIZE_MB = 8;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const STEPS = ["Tu foto", "Tus datos", "Enviar"];

type Status = "idle" | "sending" | "done" | "error";

const previewSx = {
  width: "100%",
  maxWidth: 360,
  maxHeight: "45vh",
  objectFit: "contain",
  borderRadius: 3,
  border: `3px solid ${colors.gold}`,
} as const;

const visuallyHiddenSx = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  opacity: 0,
  pointerEvents: "none",
} as const;

function UploadFlow({
  onClose,
  onUploaded,
}: {
  onClose: () => void;
  onUploaded?: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [caption, setCaption] = useState("");
  const [website, setWebsite] = useState(""); // campo trampa antispam
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [source, setSource] = useState<PhotoSource | null>(null);

  // Libera la URL temporal de la vista previa al cambiarla o al cerrar
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (!selected) return;

    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setFileError("Formato no válido. Usa una foto JPG, PNG o WebP.");
      return;
    }
    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setFileError(`La foto pesa demasiado. El máximo es ${MAX_SIZE_MB} MB.`);
      return;
    }
    setFileError(null);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  };

  const handleSend = async () => {
    if (!file) return;
    setStatus("sending");
    try {
      await uploadPhoto({
        file,
        name: name.trim(),
        caption: caption.trim(),
        website,
        source: source || "guest",
      });
      setStatus("done");
      onUploaded?.();
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <>
        <DialogContent sx={{ textAlign: "center", py: 6 }}>
          <Crown sx={{ fontSize: 72, color: colors.gold }} />
          <Typography
            variant="h2"
            sx={{ fontSize: "3rem", color: colors.roseDark, mb: 1 }}
          >
            ¡Gracias!
          </Typography>
          <Typography>
            Tu recuerdo llegará al reino en cuanto sea aprobado 👑
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3 }}>
          <Button variant="contained" onClick={onClose}>
            Cerrar
          </Button>
        </DialogActions>
      </>
    );
  }

  const sending = status === "sending";
  const canGoNext =
    step === 0 ? file !== null : step === 1 ? consent && source !== null : true;

  return (
    <>
      <DialogTitle
        id="subida-titulo"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: '"Great Vibes", cursive',
          fontWeight: 400,
          fontSize: "2rem",
          color: colors.roseDark,
        }}
      >
        <span>¡Comparte tu recuerdo!</span>
        <IconButton aria-label="Cerrar" onClick={onClose} disabled={sending}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Stepper
          activeStep={step}
          alternativeLabel
          sx={{
            mb: 3,
            "& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed":
              {
                color: colors.roseDark,
              },
          }}
        >
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {step === 0 && (
          <Stack spacing={2} sx={{ alignItems: "center" }}>
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED_TYPES.join(",")}
              hidden
              onChange={handleFile}
            />
            {previewUrl ? (
              <>
                <Box
                  component="img"
                  src={previewUrl}
                  alt="Vista previa de tu foto"
                  sx={previewSx}
                />
                <Button
                  variant="outlined"
                  onClick={() => inputRef.current?.click()}
                >
                  Cambiar foto
                </Button>
              </>
            ) : (
              <Button
                onClick={() => inputRef.current?.click()}
                sx={{
                  width: "100%",
                  maxWidth: 360,
                  aspectRatio: "4 / 3",
                  flexDirection: "column",
                  gap: 1,
                  border: `3px dashed ${colors.gold}`,
                  borderRadius: 4,
                  color: colors.roseDark,
                  bgcolor: "primary.light",
                }}
              >
                <AddPhotoAlternateIcon sx={{ fontSize: 56 }} />
                Toca para elegir una foto
              </Button>
            )}
            {fileError && <Alert severity="warning">{fileError}</Alert>}
          </Stack>
        )}

        {step === 1 && (
          <Stack spacing={2.5}>
            <Box>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                ¿Eres familia o invitado?
              </Typography>
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={source}
                onChange={(_, value: PhotoSource | null) => {
                  if (value) setSource(value);
                }}
                aria-label="Relación con Angeline"
                sx={{
                  "& .MuiToggleButton-root": {
                    minHeight: 48,
                    fontWeight: 700,
                    color: "text.primary",
                  },
                  "& .MuiToggleButton-root.Mui-selected": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    borderColor: colors.gold,
                    "&:hover": { bgcolor: "primary.dark" },
                  },
                }}
              >
                <ToggleButton value="family">👨‍👩‍👧 Familia</ToggleButton>
                <ToggleButton value="guest">🎈 Invitado/a</ToggleButton>
              </ToggleButtonGroup>
            </Box>
            <TextField
              label="Tu nombre (opcional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              slotProps={{ htmlInput: { maxLength: 40 } }}
              fullWidth
            />
            <TextField
              label="Dedicatoria (opcional)"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              slotProps={{ htmlInput: { maxLength: 200 } }}
              helperText={`${caption.length}/200`}
              multiline
              minRows={3}
              fullWidth
            />
            {/* Campo trampa: las personas no lo ven, los bots sí lo rellenan */}
            <Box aria-hidden sx={visuallyHiddenSx}>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </Box>
            <FormControlLabel
              control={
                <Checkbox
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
              }
              label="Tengo permiso para compartir esta foto y sé que será revisada antes de publicarse. Si salen otros niños, cuento con el permiso de sus familias."
            />
          </Stack>
        )}

        {step === 2 && (
          <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
            {previewUrl && (
              <Box
                component="img"
                src={previewUrl}
                alt="Tu foto lista para enviar"
                sx={previewSx}
              />
            )}
            <Typography sx={{ fontWeight: 700 }}>
              {caption.trim() || "Sin dedicatoria"}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {name.trim() ? `De ${name.trim()}` : "Sin nombre"}
            </Typography>
            {sending && (
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Enviando... el castillo puede tardar un poquito en despertar ✨
              </Typography>
            )}
            {status === "error" && (
              <Alert severity="error">
                No pudimos enviar tu foto. Inténtalo de nuevo.
              </Alert>
            )}
          </Stack>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, justifyContent: "space-between" }}>
        {step > 0 ? (
          <Button onClick={() => setStep(step - 1)} disabled={sending}>
            Atrás
          </Button>
        ) : (
          <span />
        )}
        {step < 2 ? (
          <Button
            variant="contained"
            onClick={() => setStep(step + 1)}
            disabled={!canGoNext}
          >
            Siguiente
          </Button>
        ) : (
          <Button variant="contained" onClick={handleSend} disabled={sending}>
            {sending ? "Enviando..." : "Enviar mi recuerdo"}
          </Button>
        )}
      </DialogActions>
    </>
  );
}

interface UploadDialogProps {
  open: boolean;
  onClose: () => void;
  onUploaded?: () => void;
}

export default function UploadDialog({
  open,
  onClose,
  onUploaded,
}: UploadDialogProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="sm"
      fullWidth
      aria-labelledby="subida-titulo"
    >
      <UploadFlow onClose={onClose} onUploaded={onUploaded} />
    </Dialog>
  );
}
