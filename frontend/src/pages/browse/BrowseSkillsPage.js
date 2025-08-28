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
  ToggleButton,
  ToggleButtonGroup,
  Breadcrumbs,
  Link,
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
  GridView,
  ViewList,
  Sort,
  NavigateNext,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const BrowseSkillsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState(new Set());
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for skill advertisements
  const categories = [
    { name: 'All Categories', count: 156 },
    { name: 'Web Development', count: 45 },
    { name: 'Mobile Development', count: 23 },
    { name: 'Graphic Design', count: 38 },
    { name: 'Digital Marketing', count: 29 },
    { name: 'Writing & Translation', count: 21 },
    { name: 'Video & Animation', count: 18 },
    { name: 'Music & Audio', count: 12 },
    { name: 'Programming & Tech', count: 34 },
    { name: 'Business', count: 25 },
    { name: 'Lifestyle', count: 15 }
  ];

  const skillAds = [
    {
      id: 1,
      title: "I will create a stunning responsive website with modern design",
      description: "Professional website development with cutting-edge technology and responsive design. Perfect for businesses looking to establish a strong online presence.",
      provider: {
        name: "Alex Chen",
        avatar: "https://i.pravatar.cc/50?img=1",
        rating: 4.9,
        reviews: 127,
        level: "Top Rated",
        isVerified: true,
        responseTime: "1 hour",
        location: "San Francisco, CA"
      },
      category: "Web Development",
      tags: ["React", "Node.js", "MongoDB", "Responsive Design"],
      image: "https://picsum.photos/400/250?random=1",
      packages: {
        basic: { price: 299, delivery: "5 days" },
        standard: { price: 599, delivery: "7 days" },
        premium: { price: 1299, delivery: "14 days" }
      },
      orders: 89,
      featured: true,
      gallery: ["https://picsum.photos/400/250?random=1", "https://picsum.photos/400/250?random=2", "https://picsum.photos/400/250?random=3"]
    },
    {
      id: 2,
      title: "I will design a professional logo and complete brand identity",
      description: "Creative logo design and brand identity package that captures your business essence. From concept to final delivery with unlimited revisions.",
      provider: {
        name: "Sarah Wilson",
        avatar: "https://i.pravatar.cc/50?img=2",
        rating: 5.0,
        reviews: 234,
        level: "Top Rated",
        isVerified: true,
        responseTime: "30 min",
        location: "New York, NY"
      },
      category: "Graphic Design",
      tags: ["Logo Design", "Branding", "Vector Art", "Adobe Illustrator"],
      image: "https://picsum.photos/400/250?random=4",
      packages: {
        basic: { price: 25, delivery: "2 days" },
        standard: { price: 75, delivery: "3 days" },
        premium: { price: 150, delivery: "5 days" }
      },
      orders: 156,
      featured: false,
      gallery: ["https://picsum.photos/400/250?random=4", "https://picsum.photos/400/250?random=5"]
    },
    {
      id: 3,
      title: "I will boost your website to Google first page with proven SEO",
      description: "Advanced SEO strategies that get results. Comprehensive keyword research, on-page optimization, and link building to improve your search rankings.",
      provider: {
        name: "Mike Johnson",
        avatar: "https://i.pravatar.cc/50?img=3",
        rating: 4.8,
        reviews: 98,
        level: "Level 2",
        isVerified: false,
        responseTime: "2 hours",
        location: "Austin, TX"
      },
      category: "Digital Marketing",
      tags: ["SEO", "Google Ranking", "Keyword Research", "Analytics"],
      image: "https://picsum.photos/400/250?random=6",
      packages: {
        basic: { price: 100, delivery: "7 days" },
        standard: { price: 250, delivery: "14 days" },
        premium: { price: 500, delivery: "21 days" }
      },
      orders: 67,
      featured: true,
      gallery: ["https://picsum.photos/400/250?random=6"]
    },
    {
      id: 4,
      title: "I will create engaging social media content that converts",
      description: "Eye-catching social media designs and content strategy that drives engagement and sales. Custom graphics, posts, and stories for all platforms.",
      provider: {
        name: "Emma Davis",
        avatar: "https://i.pravatar.cc/50?img=4",
        rating: 4.7,
        reviews: 145,
        level: "Level 2",
        isVerified: true,
        responseTime: "1 hour",
        location: "Los Angeles, CA"
      },
      category: "Digital Marketing",
      tags: ["Social Media", "Content Creation", "Instagram", "Facebook"],
      image: "https://picsum.photos/400/250?random=7",
      packages: {
        basic: { price: 30, delivery: "2 days" },
        standard: { price: 80, delivery: "4 days" },
        premium: { price: 200, delivery: "7 days" }
      },
      orders: 92,
      featured: false,
      gallery: ["https://picsum.photos/400/250?random=7", "https://picsum.photos/400/250?random=8"]
    },
    {
      id: 5,
      title: "I will write compelling copy that converts visitors to customers",
      description: "Professional copywriting services for websites, ads, and marketing materials. Persuasive content that drives action and boosts conversions.",
      provider: {
        name: "David Kim",
        avatar: "https://i.pravatar.cc/50?img=5",
        rating: 4.9,
        reviews: 78,
        level: "Level 1",
        isVerified: false,
        responseTime: "3 hours",
        location: "Chicago, IL"
      },
      category: "Writing & Translation",
      tags: ["Copywriting", "Content Writing", "Sales Copy", "Marketing"],
      image: "https://picsum.photos/400/250?random=9",
      packages: {
        basic: { price: 40, delivery: "3 days" },
        standard: { price: 100, delivery: "5 days" },
        premium: { price: 200, delivery: "7 days" }
      },
      orders: 43,
      featured: false,
      gallery: ["https://picsum.photos/400/250?random=9"]
    },
    {
      id: 6,
      title: "I will develop a cross-platform mobile app for iOS and Android",
      description: "Native-quality mobile applications using React Native. Full-stack development with backend integration and modern UI/UX design.",
      provider: {
        name: "Lisa Zhang",
        avatar: "https://i.pravatar.cc/50?img=6",
        rating: 4.8,
        reviews: 56,
        level: "Level 2",
        isVerified: true,
        responseTime: "2 hours",
        location: "Seattle, WA"
      },
      category: "Mobile Development",
      tags: ["React Native", "iOS", "Android", "Mobile UI"],
      image: "https://picsum.photos/400/250?random=10",
      packages: {
        basic: { price: 200, delivery: "14 days" },
        standard: { price: 500, delivery: "21 days" },
        premium: { price: 1000, delivery: "30 days" }
      },
      orders: 34,
      featured: true,
      gallery: ["https://picsum.photos/400/250?random=10", "https://picsum.photos/400/250?random=11", "https://picsum.photos/400/250?random=12"]
    }
  ];

  const filteredSkills = skillAds.filter(skill => {
    const matchesSearch = skill.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         skill.description.toLowerCase().includes(searchTerm.toLowerCase());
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
          position: 'relative',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
          }
        }}
        onClick={() => navigate(`/skills/${skill.id}`)}
      >
        {skill.featured && (
          <Chip
            label="FEATURED"
            size="small"
            sx={{ 
              position: 'absolute', 
              top: 8, 
              right: 8,
              bgcolor: '#ff4081',
              color: 'white',
              fontWeight: 700,
              zIndex: 2,
              fontSize: '0.7rem'
            }}
          />
        )}
        
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="200"
            image={skill.image}
            alt={skill.title}
            sx={{ objectFit: 'cover' }}
          />
          <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
            <IconButton 
              size="small" 
              onClick={(e) => {
                e.stopPropagation();
                handleFavorite(skill.id);
              }}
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
          
          {skill.gallery && skill.gallery.length > 1 && (
            <Box sx={{ 
              position: 'absolute', 
              bottom: 8, 
              right: 8, 
              display: 'flex', 
              gap: 0.5 
            }}>
              {skill.gallery.slice(0, 3).map((_, index) => (
                <Box
                  key={index}
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    bgcolor: index === 0 ? 'white' : 'rgba(255,255,255,0.5)'
                  }}
                />
              ))}
            </Box>
          )}
        </Box>

        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 600, 
              mb: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.4
            }}
          >
            {skill.title}
          </Typography>

          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              mb: 2,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.5
            }}
          >
            {skill.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Avatar src={skill.provider.avatar} sx={{ width: 32, height: 32 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {skill.provider.name}
                </Typography>
                {skill.provider.isVerified && (
                  <Verified sx={{ fontSize: 16, color: 'primary.main' }} />
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Rating value={skill.provider.rating} precision={0.1} size="small" readOnly />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  {skill.provider.rating}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  ({skill.provider.reviews})
                </Typography>
              </Box>
            </Box>
            <Chip 
              label={skill.provider.level} 
              size="small" 
              color={getLevelColor(skill.provider.level)}
              sx={{ fontSize: '0.7rem' }}
            />
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {skill.tags.slice(0, 3).map((tag) => (
              <Chip 
                key={tag} 
                label={tag} 
                size="small" 
                variant="outlined"
                sx={{ fontSize: '0.7rem', height: 20 }}
              />
            ))}
            {skill.tags.length > 3 && (
              <Typography variant="caption" color="text.secondary">
                +{skill.tags.length - 3} more
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
            <Schedule sx={{ fontSize: 14 }} />
            <Typography variant="caption">
              {skill.provider.responseTime}
            </Typography>
            <LocationOn sx={{ fontSize: 14, ml: 1 }} />
            <Typography variant="caption">
              {skill.provider.location}
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Starting at
              </Typography>
              <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700 }}>
                ${skill.packages.basic.price}
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="caption" color="text.secondary">
                {skill.orders} orders
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/" sx={{ textDecoration: 'none' }}>
          Home
        </Link>
        <Typography color="text.primary">Top Rated</Typography>
      </Breadcrumbs>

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
            Discover Amazing Skills
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Find the perfect freelancer for your next project
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {filteredSkills.length} services available • Trusted by 10,000+ clients worldwide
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
                placeholder="What service are you looking for?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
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
                  sx={{ borderRadius: 2 }}
                >
                  {categories.map((category) => (
                    <MenuItem key={category.name} value={category.name}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                        <span>{category.name}</span>
                        <Chip label={category.count} size="small" />
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <Typography variant="body2" gutterBottom>
                Budget: ${priceRange[0]} - ${priceRange[1]}
              </Typography>
              <Slider
                value={priceRange}
                onChange={(e, newValue) => setPriceRange(newValue)}
                valueLabelDisplay="auto"
                min={0}
                max={1000}
                step={25}
                sx={{
                  '& .MuiSlider-thumb': {
                    width: 20,
                    height: 20,
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} md={2}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<FilterList />}
                onClick={() => setShowFilters(!showFilters)}
                sx={{ height: 56, borderRadius: 2 }}
              >
                Filters
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </motion.div>

      {/* Results Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {filteredSkills.length} Services Found
          </Typography>
          {selectedCategory && selectedCategory !== 'All Categories' && (
            <Typography variant="body2" color="text.secondary">
              in {selectedCategory}
            </Typography>
          )}
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Sort by</InputLabel>
            <Select
              value={sortBy}
              label="Sort by"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="relevance">Relevance</MenuItem>
              <MenuItem value="price_low">Price: Low to High</MenuItem>
              <MenuItem value="price_high">Price: High to Low</MenuItem>
              <MenuItem value="rating">Best Rating</MenuItem>
              <MenuItem value="reviews">Most Reviews</MenuItem>
              <MenuItem value="newest">Newest First</MenuItem>
            </Select>
          </FormControl>

          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newMode) => newMode && setViewMode(newMode)}
            size="small"
          >
            <ToggleButton value="grid">
              <GridView />
            </ToggleButton>
            <ToggleButton value="list">
              <ViewList />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {/* Skills Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {filteredSkills.map((skill) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={skill.id}>
              <SkillCard skill={skill} />
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Pagination */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <Pagination 
          count={Math.ceil(filteredSkills.length / 12)} 
          page={currentPage} 
          onChange={(e, page) => setCurrentPage(page)}
          color="primary"
          size="large"
          showFirstButton
          showLastButton
        />
      </Box>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Paper 
          sx={{ 
            p: 6, 
            mt: 8, 
            textAlign: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3
          }}
        >
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Ready to Start Your Project?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of satisfied clients who found their perfect match
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              size="large" 
              sx={{ 
                bgcolor: 'white', 
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' },
                px: 4
              }}
            >
              Post a Project
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              sx={{ 
                borderColor: 'white', 
                color: 'white',
                '&:hover': { borderColor: 'grey.100', bgcolor: 'rgba(255,255,255,0.1)' },
                px: 4
              }}
            >
              Learn More
            </Button>
          </Box>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default BrowseSkillsPage;
