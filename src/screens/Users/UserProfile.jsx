import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardMedia, Typography, Button, Box } from "@mui/material";
import userData from "./Userdata";

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = userData.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <Box sx={{ p: 5, textAlign: "center" }}>
        <Typography variant="h5" color="error">User not found!</Typography>
        <Button variant="contained" onClick={() => navigate("/")}>Back</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
      <Card sx={{ maxWidth: 500, p: 3, boxShadow: 4, borderRadius: 3 }}>
        <CardMedia
          component="img"
          height="300"
          image={user.image}
          alt={user.name}
          sx={{ borderRadius: 2, objectFit: "cover" }}
        />
        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="h5" gutterBottom>{user.name}</Typography>
          <Typography variant="body1" color="text.secondary">{user.role}</Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>📧 {user.email}</Typography>
          <Typography variant="body2">📞 {user.phone}</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>Joined: {user.joined}</Typography>
          <Button 
            variant="outlined" 
            sx={{ mt: 3 }} 
            onClick={() => navigate("/")}
          >
            Back to Users
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
