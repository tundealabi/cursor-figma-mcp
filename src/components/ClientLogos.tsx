import { Box, Container, Typography } from '@mui/material';

const LOGO_PLACEHOLDERS = ['Logo 1', 'Logo 2', 'Logo 3', 'Logo 4', 'Logo 5', 'Logo 6', 'Logo 7'];

export function ClientLogos() {
  return (
    <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          align="center"
          sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, mb: 1 }}
        >
          Our Clients
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 4, color: 'text.secondary' }}>
          We have been working with some Fortune 500+ clients
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: { xs: 3, md: 6 },
            alignItems: 'center',
          }}
        >
          {LOGO_PLACEHOLDERS.map((logo, i) => (
            <Box
              key={i}
              sx={{
                width: { xs: 80, sm: 100 },
                height: 40,
                bgcolor: 'action.hover',
                borderRadius: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {logo}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
