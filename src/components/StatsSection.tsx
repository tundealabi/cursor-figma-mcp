import {
  Box,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CreditCardIcon from '@mui/icons-material/CreditCard';

const stats = [
  { icon: <ChatBubbleOutlineIcon />, value: '2,245,341', label: 'Members' },
  { icon: <DirectionsBikeIcon />, value: '46,328', label: 'Clubs' },
  { icon: <CalendarMonthIcon />, value: '828,867', label: 'Event Bookings' },
  { icon: <CreditCardIcon />, value: '1,926,436', label: 'Payments' },
];

export function StatsSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, mb: 2 }}>
              Helping a local{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>
                business reinvent itself
              </Box>
            </Typography>
            <Typography variant="body1" color="text.secondary">
              We reached here with our hard work and dedication
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Grid container spacing={3}>
              {stats.map((stat, i) => (
                <Grid size={{ xs: 12, sm: 6 }} key={i}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Box sx={{ color: 'primary.main', mt: 0.5 }}>
                      {stat.icon}
                    </Box>
                    <Box>
                      <Typography variant="h4" fontWeight={700}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
