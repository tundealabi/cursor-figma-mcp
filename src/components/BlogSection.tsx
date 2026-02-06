import { Box, Card, CardContent, CardMedia, Container, Grid, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const posts = [
  {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=250&fit=crop',
    title: 'Creating Streamlined Safeguarding Processes with OneFillen',
  },
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
    title: 'What are your safeguarding responsibilities and how can you manage them?',
  },
  {
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=250&fit=crop',
    title: 'Revamping the Membership Model with Triplelash Software',
  },
];

export function BlogSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          align="center"
          sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, mb: 2 }}
        >
          Caring is the new marketing
        </Typography>
        <Typography
          variant="body1"
          align="center"
          sx={{ mb: 6, color: 'text.secondary', maxWidth: 600, mx: 'auto' }}
        >
          The Nextcent blog is the best place to read about the latest membership insights,
          trends and more. See who&apos;s joining the community, read about how our community
          are increasing their membership income and lot&apos;s more.
        </Typography>
        <Grid container spacing={3}>
          {posts.map((post, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  boxShadow: '0px 2px 4px rgba(171, 190, 209, 0.2)',
                  borderRadius: 2,
                  overflow: 'hidden',
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={post.image}
                  alt={post.title}
                />
                <CardContent>
                  <Typography variant="h3" sx={{ mb: 2, fontSize: '1.125rem' }}>
                    {post.title}
                  </Typography>
                  <Typography
                    component="a"
                    href="#"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      color: 'primary.main',
                      textDecoration: 'none',
                      fontWeight: 600,
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    Readmore <ArrowForwardIcon fontSize="small" />
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
