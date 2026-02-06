import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';

const navLinks = ['Home', 'Service', 'Feature', 'Product', 'Testimonial', 'FAQ'];

function Logo() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Box
        component="span"
        sx={{
          width: 24,
          height: 24,
          borderRadius: '50%',
          bgcolor: 'primary.main',
          display: 'inline-block',
          transform: 'rotate(-45deg)',
        }}
      />
      <Typography variant="h6" fontWeight={700} color="text.primary">
        Nexcent
      </Typography>
    </Box>
  );
}

export function Header() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: 'background.default', color: 'text.primary', py: 1 }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Logo />
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
            {navLinks.map((link) => (
              <Typography
                key={link}
                variant="body2"
                component="a"
                href="#"
                sx={{
                  color: 'text.primary',
                  textDecoration: 'none',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                {link}
              </Typography>
            ))}
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            <Button color="inherit" sx={{ color: 'text.primary' }}>
              Login
            </Button>
            <Button variant="contained" color="primary">
              Sign up
            </Button>
          </Box>
          <IconButton
            size="large"
            onClick={handleMenu}
            sx={{ display: { md: 'none' }, color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        sx={{ display: { md: 'none' } }}
      >
        {navLinks.map((link) => (
          <MenuItem key={link} onClick={handleClose}>
            {link}
          </MenuItem>
        ))}
        <MenuItem onClick={handleClose}>Login</MenuItem>
        <MenuItem onClick={handleClose}>Sign up</MenuItem>
      </Menu>
    </AppBar>
  );
}
