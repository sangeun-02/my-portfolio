import { NavLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

const MENUS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
];

/**
 * 상단 네비게이션 (Home / About Me / Projects)
 *
 * Example usage:
 * <Header />
 */
function Header() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: 'var(--color-bg-secondary)', borderBottom: '1px solid var(--color-border-on-dark)' }}
    >
      <Toolbar
        sx={{
          width: '100%',
          maxWidth: 900,
          mx: 'auto',
          px: { xs: 2, md: 3 },
          justifyContent: 'space-between',
        }}
      >
        <Typography
          variant="h6"
          component="div"
          sx={{ fontWeight: 800, color: 'var(--color-text-on-dark)', display: { xs: 'none', sm: 'block' } }}
        >
          My Portfolio
        </Typography>

        <Box component="nav" sx={{ display: 'flex', gap: { xs: 0.5, md: 1 } }}>
          {MENUS.map(({ label, to }) => (
            <Button
              key={to}
              component={NavLink}
              to={to}
              end={to === '/'}
              sx={{
                minHeight: 44,
                color: 'var(--color-text-on-dark)',
                fontWeight: 500,
                borderBottom: '3px solid transparent',
                borderRadius: 0,
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)' },
                '&.active': { borderBottomColor: 'var(--color-accent)', fontWeight: 700 },
              }}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
