import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import userData from './Userdata'; 
import { useNavigate } from 'react-router-dom';

export default function UserCards() {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1, p: 4, backgroundColor: '#fafafa' }}>
      <Grid
        container
        spacing={3}
        justifyContent="center"
        alignItems="stretch"
      >
        {userData.map((user) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={user.id}>
            <Card
              sx={{
                maxWidth: 345,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 3,
                borderRadius: 3,
                transition: 'transform 0.2s ease',
                '&:hover': { transform: 'scale(1.03)', boxShadow: 6 },
              }}
            >
              <CardActionArea sx={{ flexGrow: 1 }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={user.image}
                  alt={user.name}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography
                    gutterBottom
                    variant="h6"
                    component="div"
                    sx={{ textAlign: 'center', fontWeight: 600 }}
                  >
                    {user.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', textAlign: 'center', mb: 1 }}
                  >
                    {user.role}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', textAlign: 'center' }}
                  >
                    📧 {user.email}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', textAlign: 'center' }}
                  >
                    📞 {user.phone}
                  </Typography>
                </CardContent>
              </CardActionArea>
              <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                <Button
                  onClick={() => navigate(`/users/${user.id}`)}
                  variant="contained"
                  color="primary"
                  size="small"
                >
                  View Profile
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
