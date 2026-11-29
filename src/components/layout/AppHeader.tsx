import { AppBar, Box, Chip, Toolbar, Typography } from '@mui/material';
import Crown from '../decor/Crown';
import { colors } from '../../theme';
import { CHILD_NAME } from '../../config';

interface AppHeaderProps {
  photoCount: number;
}

export default function AppHeader({ photoCount }: AppHeaderProps) {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        bgcolor: 'rgba(255, 248, 251, 0.85)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid',
        borderColor: 'primary.light',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Crown sx={{ color: colors.gold }} />
          <Typography
            component="span"
            sx={{
              fontFamily: '"Great Vibes", cursive',
              fontSize: '1.8rem',
              lineHeight: 1,
              color: colors.roseDark,
            }}
          >
            El Reino de {CHILD_NAME}
          </Typography>
        </Box>
        <Chip
          icon={<Crown />}
          label={`${photoCount} recuerdos`}
          variant="outlined"
          sx={{
            borderColor: colors.gold,
            fontWeight: 700,
            '& .MuiChip-icon': { color: colors.gold },
          }}
        />
      </Toolbar>
    </AppBar>
  );
}