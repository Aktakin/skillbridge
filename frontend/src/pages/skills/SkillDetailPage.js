import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Avatar,
  Button,
  Chip,
  Rating,
  Divider,
  Tab,
  Tabs,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
} from '@mui/material';
import {
  Star,
  Verified,
  Schedule,
  CheckCircle,
  Message,
  Favorite,
  FavoriteBorder,
  ShoppingCart,
  TrendingUp,
  Security,
  Refresh,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const SkillDetailPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState('basic');
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock skill data
  const skillData = {
    id: 1,
    title: "I will create a professional responsive website with modern design",
    description: "Transform your business with a stunning, professional website that captures your brand essence and drives results. I specialize in creating responsive, user-friendly websites using the latest technologies and design trends.",
    images: ["https://picsum.photos/600/400?random=20"],
    provider: {
      name: "Alex Chen",
      avatar: "https://i.pravatar.cc/100?img=10",
      title: "Full-Stack Developer & UI/UX Designer",
      rating: 4.9,
      reviews: 127,
      level: "Top Rated",
      isVerified: true,
      responseTime: "1 hour",
      location: "San Francisco, CA",
      bio: "Passionate full-stack developer with 8+ years of experience creating beautiful, functional websites."
    },
    tags: ["React", "Node.js", "MongoDB", "Responsive", "SEO"],
    packages: {
      basic: {
        name: "Basic Website",
        price: 299,
        description: "Perfect starter website for small businesses",
        features: [
          "Up to 5 pages",
          "Responsive design", 
          "Basic SEO optimization",
          "Contact form",
          "Social media integration",
          "Mobile-friendly"
        ],
        delivery: "5 days",
        revisions: 2
      },
      standard: {
        name: "Professional Website", 
        price: 599,
        description: "Complete business website with advanced features",
        features: [
          "Up to 10 pages",
          "Custom design",
          "Advanced SEO optimization", 
          "Blog functionality",
          "E-commerce integration",
          "Admin panel",
          "Email setup",
          "Analytics integration"
        ],
        delivery: "7 days",
        revisions: 4
      },
      premium: {
        name: "Enterprise Solution",
        price: 1299,
        description: "Full-featured website with custom functionality",
        features: [
          "Unlimited pages",
          "Custom development",
          "Advanced integrations",
          "User authentication", 
          "Payment processing",
          "Database design",
          "API development",
          "Performance optimization",
          "Security features",
          "6 months support"
        ],
        delivery: "14 days",
        revisions: "Unlimited"
      }
    }
  };

  const PackageCard = ({ packageKey, packageData, isSelected, onSelect }) => (
    <Card 
      sx={{ 
        height: '100%',
        cursor: 'pointer',
        border: isSelected ? 2 : 1,
        borderColor: isSelected ? 'primary.main' : 'divider',
        '&:hover': { borderColor: 'primary.main' }
      }}
      onClick={() => onSelect(packageKey)}
    >
      <CardContent>
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {packageData.name}
          </Typography>
          <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700, my: 1 }}>
            ${packageData.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {packageData.description}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Schedule sx={{ fontSize: 16, color: 'primary.main' }} />
            <Typography variant="body2">
              {packageData.delivery} delivery
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Refresh sx={{ fontSize: 16, color: 'primary.main' }} />
            <Typography variant="body2">
              {packageData.revisions} revisions
            </Typography>
          </Box>
        </Box>

        <List dense sx={{ p: 0 }}>
          {packageData.features.slice(0, 4).map((feature, index) => (
            <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 24 }}>
                <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
              </ListItemIcon>
              <ListItemText 
                primary={feature} 
                primaryTypographyProps={{ variant: 'body2' }}
              />
            </ListItem>
          ))}
          {packageData.features.length > 4 && (
            <Typography variant="caption" color="text.secondary" sx={{ ml: 3 }}>
              +{packageData.features.length - 4} more features
            </Typography>
          )}
        </List>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Left Column - Skill Details */}
        <Grid item xs={12} md={8}>
          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardMedia
                component="img"
                height="400"
                image={skillData.images[0]}
                alt={skillData.title}
                sx={{ objectFit: 'cover' }}
              />
            </Card>
          </motion.div>

          {/* Title and Provider Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Box sx={{ mb: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                {skillData.title}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar 
                  src={skillData.provider.avatar} 
                  sx={{ width: 48, height: 48 }}
                />
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {skillData.provider.name}
                    </Typography>
                    {skillData.provider.isVerified && (
                      <Verified sx={{ fontSize: 18, color: 'primary.main' }} />
                    )}
                    <Chip 
                      label={skillData.provider.level} 
                      size="small" 
                      color="error"
                    />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {skillData.provider.title}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Rating value={skillData.provider.rating} precision={0.1} size="small" readOnly />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {skillData.provider.rating}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ({skillData.provider.reviews} reviews)
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    Responds in {skillData.provider.responseTime}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {skillData.tags.map((tag) => (
                  <Chip 
                    key={tag} 
                    label={tag} 
                    size="small" 
                    variant="outlined"
                    color="primary"
                  />
                ))}
              </Box>
            </Box>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Paper sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                About This Service
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 3 }}>
                {skillData.description}
              </Typography>
              
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                What's Included:
              </Typography>
              <List>
                {skillData.packages[selectedPackage].features.map((feature, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircle color="success" />
                    </ListItemIcon>
                    <ListItemText primary={feature} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </motion.div>
        </Grid>

        {/* Right Column - Booking */}
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Package Selection */}
            <Card sx={{ mb: 3, position: 'sticky', top: 20 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Choose Your Package
                </Typography>
                
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  {Object.entries(skillData.packages).map(([key, pkg]) => (
                    <Grid item xs={12} key={key}>
                      <PackageCard
                        packageKey={key}
                        packageData={pkg}
                        isSelected={selectedPackage === key}
                        onSelect={setSelectedPackage}
                      />
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    size="large"
                    startIcon={<ShoppingCart />}
                    onClick={() => setBookingDialogOpen(true)}
                  >
                    Continue (${skillData.packages[selectedPackage].price})
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={() => setIsFavorite(!isFavorite)}
                  >
                    {isFavorite ? <Favorite color="error" /> : <FavoriteBorder />}
                  </Button>
                </Box>

                <Button variant="outlined" fullWidth startIcon={<Message />}>
                  Contact Seller
                </Button>
              </CardContent>
            </Card>

            {/* Seller Stats */}
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Why choose {skillData.provider.name}?
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TrendingUp sx={{ color: 'success.main' }} />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Top Rated Seller
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Consistently delivers high-quality work
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Schedule sx={{ color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Quick Response
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Responds within {skillData.provider.responseTime}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Security sx={{ color: 'info.main' }} />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Verified Professional
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Identity and skills verified
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Booking Dialog */}
      <Dialog 
        open={bookingDialogOpen} 
        onClose={() => setBookingDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Complete Your Order</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 3 }}>
            You're about to order: <strong>{skillData.packages[selectedPackage].name}</strong> for <strong>${skillData.packages[selectedPackage].price}</strong>
          </Alert>
          
          <TextField
            fullWidth
            label="Project Details"
            multiline
            rows={4}
            placeholder="Describe your project requirements in detail..."
            sx={{ mb: 2 }}
          />
          
          <TextField
            fullWidth
            label="Additional Notes (Optional)"
            multiline
            rows={2}
            placeholder="Any special requests or preferences..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBookingDialogOpen(false)}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={() => {
              setBookingDialogOpen(false);
              alert('🎉 Order placed successfully! Check your dashboard for updates.');
            }}
          >
            Place Order (${skillData.packages[selectedPackage].price})
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SkillDetailPage;