import { Box, Button, Container, Grid, Typography } from '@mui/material';

export function Hero() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
                fontWeight: 700,
                color: 'text.primary',
                mb: 2,
              }}
            >
              Lessons and insights{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>
                from 8 years
              </Box>
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
              Where to grow your business as a photographer: site or social media?
            </Typography>
            <Button variant="contained" color="primary" size="large">
              Register
            </Button>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                width: '100%',
                maxWidth: 400,
                height: { xs: 250, md: 350 },
                mx: 'auto',
                bgcolor: 'primary.light',
                opacity: 0.3,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
                alt="Illustration"
                sx={{
                  width: '90%',
                  height: '90%',
                  objectFit: 'contain',
                  borderRadius: 2,
                }}
              />
            </Box>
          </Grid>
        </Grid>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mt: 4 }}>
          {[1, 2, 3].map((i) => (
            <Box
              key={i}
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: i === 1 ? 'primary.main' : 'action.disabled',
              }}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
