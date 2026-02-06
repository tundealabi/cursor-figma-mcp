import {
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import SendIcon from '@mui/icons-material/Send';

const companyLinks = ['About us', 'Blog', 'Contact us', 'Pricing', 'Testimonials'];
const supportLinks = ['Help center', 'Terms of service', 'Legal', 'Privacy policy', 'Status'];

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#263238',
        color: 'white',
        py: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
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
              <Typography variant="h6" fontWeight={700}>
                Nexcent
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 2 }}>
              Copyright © 2020 Nexcent Inc. All rights reserved
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton sx={{ color: 'white' }} size="small">
                <InstagramIcon />
              </IconButton>
              <IconButton sx={{ color: 'white' }} size="small">
                <LinkedInIcon />
              </IconButton>
              <IconButton sx={{ color: 'white' }} size="small">
                <TwitterIcon />
              </IconButton>
              <IconButton sx={{ color: 'white' }} size="small">
                <YouTubeIcon />
              </IconButton>
            </Box>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2 }}>
              Company
            </Typography>
            {companyLinks.map((link) => (
              <Typography
                key={link}
                component="a"
                href="#"
                sx={{
                  display: 'block',
                  color: 'rgba(255,255,255,0.7)',
                  textDecoration: 'none',
                  mb: 1,
                  '&:hover': { color: 'white' },
                }}
              >
                {link}
              </Typography>
            ))}
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2 }}>
              Support
            </Typography>
            {supportLinks.map((link) => (
              <Typography
                key={link}
                component="a"
                href="#"
                sx={{
                  display: 'block',
                  color: 'rgba(255,255,255,0.7)',
                  textDecoration: 'none',
                  mb: 1,
                  '&:hover': { color: 'white' },
                }}
              >
                {link}
              </Typography>
            ))}
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2 }}>
              Stay up to date
            </Typography>
            <Box sx={{ display: 'flex', gap: 0 }}>
              <TextField
                size="small"
                placeholder="Your email address"
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  },
                }}
              />
              <Button
                variant="contained"
                color="primary"
                sx={{ minWidth: 48, px: 1 }}
              >
                <SendIcon />
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
