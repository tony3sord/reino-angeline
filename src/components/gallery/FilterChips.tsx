import { Box, Chip } from "@mui/material";
import type { PhotoFilter } from "../../types";
import { colors } from "../../theme";

const options: { value: PhotoFilter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "family", label: "De la familia" },
  { value: "guest", label: "De los invitados" },
];

interface FilterChipsProps {
  value: PhotoFilter;
  onChange: (value: PhotoFilter) => void;
}

export default function FilterChips({ value, onChange }: FilterChipsProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 1,
        mb: 4,
      }}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Chip
            key={option.value}
            label={option.label}
            clickable
            aria-pressed={selected}
            color={selected ? "primary" : "default"}
            variant={selected ? "filled" : "outlined"}
            onClick={() => onChange(option.value)}
            sx={{
              height: 40,
              fontWeight: 700,
              border: `2px solid ${selected ? colors.gold : "transparent"}`,
              borderColor: selected ? colors.gold : "primary.main",
            }}
          />
        );
      })}
    </Box>
  );
}
