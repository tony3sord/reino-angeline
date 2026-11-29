import { useEffect, useState } from "react";
import { Chip } from "@mui/material";
import CakeIcon from "@mui/icons-material/Cake";
import { BIRTHDAY, TURNS_AGE } from "../../config";
import { colors } from "../../theme";

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(target: Date): Countdown {
  const diff = Math.max(0, target.getTime() - Date.now());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function buildLabel(countdown: Countdown): string {
  const { days, hours, minutes, seconds } = countdown;

  if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
    return `¡Hoy cumple ${TURNS_AGE} añitos! 🎉`;
  }

  return `Faltan ${days} ${days === 1 ? "día" : "días"} ${hours} ${hours === 1 ? "hora" : "horas"} ${minutes} ${minutes === 1 ? "minuto" : "minutos"} ${seconds} ${seconds === 1 ? "segundo" : "segundos"}`;
}

export default function CountdownBadge() {
  const [countdown, setCountdown] = useState(() => getCountdown(BIRTHDAY));

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getCountdown(BIRTHDAY));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Chip
      icon={<CakeIcon />}
      label={buildLabel(countdown)}
      sx={{
        height: 44,
        fontSize: 16,
        fontWeight: 700,
        bgcolor: "primary.light",
        border: `2px solid ${colors.gold}`,
        "& .MuiChip-icon": { color: colors.roseDark },
      }}
    />
  );
}
