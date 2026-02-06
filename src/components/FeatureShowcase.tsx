import { Box, Button, Container, Grid, Typography } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';

interface FeatureShowcaseProps {
  title: string;
  titleHighlight?: string;
  description: string;
  imagePosition?: 'left' | 'right';
}

export function FeatureShowcase({
  title,
  titleHighlight,
  description,
  imagePosition = 'left',
}: FeatureShowcaseProps) {
  const textContent = (
    <Box>
      <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, mb: 2 }}>
        {title}{' '}
        {titleHighlight && (
          <Box component="span" sx={{ color: 'primary.main' }}>
            {titleHighlight}
          </Box>
        )}
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
        {description}
      </Typography>
      <Button variant="contained" color="primary">
        Learn More
      </Button>
    </Box>
  );

  const imageContent = (
    <Box
      sx={{
        width: '100%',
        maxWidth: 400,
        height: { xs: 250, md: 350 },
        mx: 'auto',
        bgcolor: 'action.hover',
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <LockIcon sx={{ fontSize: 80, color: 'primary.main', opacity: 0.5 }} />
    </Box>
  );

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {imagePosition === 'left' ? (
            <>
              <Grid size={{ xs: 12, md: 6 }}>
                {imageContent}
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                {textContent}
              </Grid>
            </>
          ) : (
            <>
              <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 2, md: 1 } }}>
                {textContent}
              </Grid>
              <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 1, md: 2 } }}>
                {imageContent}
              </Grid>
            </>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
