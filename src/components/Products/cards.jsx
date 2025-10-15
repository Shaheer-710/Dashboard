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
import dishes from './caardData';

export default function MultiActionAreaCard() {
  return (
    <Box sx={{ flexGrow: 1, p: 4, backgroundColor: '#fafafa' }}>
      <Grid 
        container 
        spacing={3} 
        justifyContent="center"
        alignItems="stretch"
      >
        {dishes.map((dish) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={dish.id}>
            <Card 
              sx={{ 
                maxWidth: 345, 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                boxShadow: 3, 
                borderRadius: 3,
                transition: 'transform 0.2s ease',
                '&:hover': { transform: 'scale(1.03)', boxShadow: 6 }
              }}
            >
              <CardActionArea sx={{ flexGrow: 1 }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={dish.image}
                  alt={dish.name}
                />
                <CardContent>
                  <Typography 
                    gutterBottom 
                    variant="h6" 
                    component="div"
                    sx={{ textAlign: 'center', fontWeight: 600 }}
                  >
                    {dish.name}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: 'text.secondary', textAlign: 'center' }}
                  >
                    {dish.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
              <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
