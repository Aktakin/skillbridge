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
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Paper,
  IconButton,
  Pagination,
  Divider,
  InputAdornment,
} from '@mui/material';
import {
  Search,
  FilterList,
  Star,
  Verified,
  Schedule,
  LocationOn,
  TrendingUp,
  Favorite,
  FavoriteBorder,
  Share,
  Visibility,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const SkillsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState(new Set());

  // Mock data for skills marketplace
  const categories = [
    'All Categories',
    'Web Development',
    'Mobile Development', 
    'Graphic Design',
    'Digital Marketing',
    'Writing & Translation',
    'Video & Animation',
    'Music & Audio',
    'Programming & Tech',
    'Business',
    'Lifestyle'
  ];

  const skillsData = [
    {
      id: 1,
      title: "I will create a professional responsive website",
      provider: {
        name: "Alex Chen",
        avatar: "https://i.pravatar.cc/40",
        rating: 4.9,
        reviews: 127,
        level: "Top Rated",
        isVerified: true,
        responseTime: "1 hour"
      },
      category: "Web Development",
      tags: ["React", "Node.js", "MongoDB", "Responsive"],
      image: "https://picsum.photos/300/200",
      packages: {
        basic: { price: 50, delivery: "3 days" },
        standard: { price: 150, delivery: "5 days" },
        premium: { price: 300, delivery: "7 days" }
      },
      description: "Professional website development with modern design and functionality",
      orders: 89,
      location: "San Francisco, CA"
    },
    {
      id: 2,
      title: "I will design a stunning logo for your business",
      provider: {
        name: "Sarah Wilson",
        avatar: "https://i.pravatar.cc/40",
        rating: 5.0,
        reviews: 234,
        level: "Top Rated",
        isVerified: true,
        responseTime: "30 min"
      },
      category: "Graphic Design",
      tags: ["Logo Design", "Brand Identity", "Vector", "Adobe Illustrator"],
      image: "https://picsum.photos/300/200",
      packages: {
        basic: { price: 25, delivery: "2 days" },
        standard: { price: 75, delivery: "3 days" },
        premium: { price: 150, delivery: "5 days" }
      },
      description: "Creative logo design that captures your brand essence",
      orders: 156,
      location: "New York, NY"
    },
    {
      id: 3,
      title: "I will boost your website SEO ranking to first page",
      provider: {
        name: "Mike Johnson",
        avatar: "https://i.pravatar.cc/40",
        rating: 4.8,
        reviews: 98,
        level: "Level 2",
        isVerified: false,
        responseTime: "2 hours"
      },
      category: "Digital Marketing",
      tags: ["SEO", "Google Ranking", "Keyword Research", "Backlinks"],
      image: "https://picsum.photos/300/200",
      packages: {
        basic: { price: 100, delivery: "7 days" },
        standard: { price: 250, delivery: "14 days" },
        premium: { price: 500, delivery: "21 days" }
      },
      description: "Professional SEO services to improve your search rankings",
      orders: 67,
      location: "Austin, TX"
    },
    {
      id: 4,
      title: "I will create engaging social media content",
      provider: {
        name: "Emma Davis",
        avatar: "https://i.pravatar.cc/40",
        rating: 4.7,
        reviews: 145,
        level: "Level 2",
        isVerified: true,
        responseTime: "1 hour"
      },
      category: "Digital Marketing",
      tags: ["Social Media", "Content Creation", "Instagram", "Facebook"],
      image: "https://picsum.photos/300/200",
      packages: {
        basic: { price: 30, delivery: "2 days" },
        standard: { price: 80, delivery: "4 days" },
        premium: { price: 200, delivery: "7 days" }
      },
      description: "Eye-catching social media content that drives engagement",
      orders: 92,
      location: "Los Angeles, CA"
    },
    {
      id: 5,
      title: "I will write compelling copy for your website",
      provider: {
        name: "David Kim",
        avatar: "https://i.pravatar.cc/40",
        rating: 4.9,
        reviews: 78,
        level: "Level 1",
        isVerified: false,
        responseTime: "3 hours"
      },
      category: "Writing & Translation",
      tags: ["Copywriting", "Content Writing", "SEO Writing", "Blog Posts"],
      image: "https://picsum.photos/300/200",
      packages: {
        basic: { price: 40, delivery: "3 days" },
        standard: { price: 100, delivery: "5 days" },
        premium: { price: 200, delivery: "7 days" }
      },
      description: "Professional copywriting that converts visitors to customers",
      orders: 43,
      location: "Chicago, IL"
    },
    {
      id: 6,
      title: "I will develop a mobile app for iOS and Android",
      provider: {
        name: "Lisa Zhang",
        avatar: "https://i.pravatar.cc/40",
        rating: 4.8,
        reviews: 56,
        level: "Level 2",
        isVerified: true,
        responseTime: "2 hours"
      },
      category: "Mobile Development",
      tags: ["React Native", "iOS", "Android", "Cross-platform"],
      image: "https://picsum.photos/300/200",
      packages: {
        basic: { price: 200, delivery: "14 days" },
        standard: { price: 500, delivery: "21 days" },
        premium: { price: 1000, delivery: "30 days" }
      },
      description: "Native-quality mobile apps for both iOS and Android platforms",
      orders: 34,
      location: "Seattle, WA"
    }
  ];

  const filteredSkills = skillsData.filter(skill => {
    const matchesSearch = skill.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = !selectedCategory || selectedCategory === 'All Categories' || 
                           skill.category === selectedCategory;
    const matchesPrice = skill.packages.basic.price >= priceRange[0] && 
                        skill.packages.basic.price <= priceRange[1];
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const handleFavorite = (skillId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(skillId)) {
      newFavorites.delete(skillId);
    } else {
      newFavorites.add(skillId);
    }
    setFavorites(newFavorites);
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Top Rated': return 'error';
      case 'Level 2': return 'warning';
      case 'Level 1': return 'info';
      default: return 'default';
    }
  };

  const SkillCard = ({ skill }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card 
        sx={{ 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: 4
          }
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="180"
            image={skill.image}
            alt={skill.title}
            sx={{ objectFit: 'cover' }}
          />
          <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
            <IconButton 
              size="small" 
              onClick={() => handleFavorite(skill.id)}
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.9)',
                '&:hover': { bgcolor: 'rgba(255,255,255,1)' }
              }}
            >
              {favorites.has(skill.id) ? 
                <Favorite color="error" /> : 
                <FavoriteBorder />
              }
            </IconButton>
          </Box>
          <Chip
            label={skill.category}
            size="small"
            sx={{ 
              position: 'absolute', 
              bottom: 8, 
              left: 8,
              bgcolor: 'rgba(0,0,0,0.7)',
              color: 'white'
            }}
          />
        </Box>

        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 600, 
              mb: 1,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {skill.title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Avatar src={skill.provider.avatar} sx={{ width: 24, height: 24 }} />
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {skill.provider.name}
            </Typography>
            {skill.provider.isVerified && (
              <Verified sx={{ fontSize: 16, color: 'primary.main' }} />
            )}
            <Chip 
              label={skill.provider.level} 
              size="small" 
              color={getLevelColor(skill.provider.level)}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Rating value={skill.provider.rating} precision={0.1} size="small" readOnly />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {skill.provider.rating}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ({skill.provider.reviews})
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {skill.tags.slice(0, 3).map((tag) => (
              <Chip 
                key={tag} 
                label={tag} 
                size="small" 
                variant="outlined"
                sx={{ fontSize: '0.7rem' }}
              />
            ))}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
            <Schedule sx={{ fontSize: 16 }} />
            <Typography variant="caption">
              Responds in {skill.provider.responseTime}
            </Typography>
            <LocationOn sx={{ fontSize: 16, ml: 1 }} />
            <Typography variant="caption">
              {skill.location}
            </Typography>
          </Box>

          <Divider sx={{ my: 1 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Starting at
              </Typography>
              <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700 }}>
                ${skill.packages.basic.price}
              </Typography>
            </Box>
            <Button 
              variant="contained" 
              size="small"
              href={`/skills/${skill.id}`}
            >
              View Details
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
            }}
          >
            Find the Perfect Freelancer
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Browse thousands of talented professionals ready to bring your ideas to life
          </Typography>
        </Box>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 3 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search for any service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  label="Category"
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <Typography variant="body2" gutterBottom>
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </Typography>
              <Slider
                value={priceRange}
                onChange={(e, newValue) => setPriceRange(newValue)}
                valueLabelDisplay="auto"
                min={0}
                max={1000}
                step={25}
              />
            </Grid>

            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <MenuItem value="relevance">Relevance</MenuItem>
                  <MenuItem value="price_low">Price: Low to High</MenuItem>
                  <MenuItem value="price_high">Price: High to Low</MenuItem>
                  <MenuItem value="rating">Best Rating</MenuItem>
                  <MenuItem value="reviews">Most Reviews</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>
      </motion.div>

      {/* Results Summary */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">
          {filteredSkills.length} services available
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" size="small" startIcon={<FilterList />}>
            More Filters
          </Button>
          <Button variant="outlined" size="small" startIcon={<TrendingUp />}>
            Pro Services
          </Button>
        </Box>
      </Box>

      {/* Skills Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {filteredSkills.map((skill) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={skill.id}>
            <SkillCard skill={skill} />
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Pagination 
          count={10} 
          page={currentPage} 
          onChange={(e, page) => setCurrentPage(page)}
          color="primary"
          size="large"
        />
      </Box>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Paper 
          sx={{ 
            p: 4, 
            mt: 6, 
            textAlign: 'center',
            background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            color: 'white'
          }}
        >
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Have a skill to offer?
          </Typography>
          <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
            Join thousands of freelancers earning money doing what they love
          </Typography>
          <Button 
            variant="contained" 
            size="large" 
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main',
              '&:hover': { bgcolor: 'grey.100' }
            }}
            href="/skills/create"
          >
            Start Selling Your Skills
          </Button>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default SkillsPage;
