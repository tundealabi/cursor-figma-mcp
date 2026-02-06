import { Box, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import GroupWorkIcon from '@mui/icons-material/GroupWork';

const features = [
  {
    icon: <GroupsIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
    title: 'Membership Organisations',
    description:
      'Our membership management software provides full automation of membership renewals and payments.',
  },
  {
    icon: <BusinessCenterIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
    title: 'National Associations',
    description:
      'Our membership management software provides full automation of membership renewals and payments.',
  },
  {
    icon: <GroupWorkIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
    title: 'Clubs And Groups',
    description:
      'Our membership management software provides full automation of membership renewals and payments.',
  },
];

export function CommunitySection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          align="center"
          sx={{
            fontSize: { xs: '1.5rem', md: '2.25rem' },
            mb: 2,
            maxWidth: 600,
            mx: 'auto',
          }}
        >
          Manage your entire community in a single system
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 6, color: 'text.secondary' }}>
          Who is Nextcent suitable for?
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  boxShadow: '0px 2px 4px rgba(171, 190, 209, 0.2)',
                  borderRadius: 2,
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h3" sx={{ mb: 1, fontSize: '1.25rem' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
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
