import { Box, Typography } from '@mui/material';
import { colors } from '../../theme';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <Box sx={{ textAlign: 'center', mb: 4 }}>
      <Typography
        variant="h2"
        sx={{ fontSize: { xs: '2.6rem', md: '3.6rem' }, color: colors.roseDark }}
      >
        {title}
      </Typography>
      <Box
        aria-hidden
        sx={{
          mx: 'auto',
          mt: 1,
          width: 120,
          height: 3,
          borderRadius: 2,
          background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`,
        }}
      />
      {subtitle && (
        <Typography color="text.secondary" sx={{ mt: 2 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}