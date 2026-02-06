import { Box, Container, Grid, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export function TestimonialSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                width: '100%',
                maxWidth: 200,
                height: 200,
                mx: 'auto',
                bgcolor: '#1a1a1a',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h2" sx={{ color: 'white', fontWeight: 700 }}>
                T
              </Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
              Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui,
              vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero
              ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit
              elit. Morbi laoreet elit at ligula molestie, nec molestie mi tincidunt.
            </Typography>
            <Typography variant="subtitle1" fontWeight={600}>
              Tim Smith
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              British Dragon Boat Racing Association
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 2,
                flexDirection: { xs: 'column', sm: 'row' },
                alignSelf: { xs: 'flex-start', sm: 'center' },
              }}
            >
              <Box sx={{ display: 'flex', gap: 1 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Box
                    key={i}
                    sx={{
                      width: 40,
                      height: 32,
                      bgcolor: 'action.hover',
                      borderRadius: 1,
                    }}
                  />
                ))}
              </Box>
              <Typography
                component="a"
                href="#"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  color: 'primary.main',
                  textDecoration: 'none',
                  fontWeight: 600,
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                Meet all customers <ArrowForwardIcon fontSize="small" />
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
