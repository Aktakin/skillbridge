import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Button,
  Chip,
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
  LinearProgress,
} from '@mui/material';
import {
  Search,
  FilterList,
  Star,
  Verified,
  Schedule,
  LocationOn,
  TrendingUp,
  AttachMoney,
  Assignment,
  Person,
  Visibility,
  GridView,
  ViewList,
  NavigateNext,
  AccessTime,
  Send,
  BookmarkBorder,
  Bookmark,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const RequestsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [budgetRange, setBudgetRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [savedRequests, setSavedRequests] = useState(new Set());
  const [viewMode, setViewMode] = useState('grid');

  // Mock data for client requests
  const categories = [
    { name: 'All Categories', count: 89 },
    { name: 'Web Development', count: 23 },
    { name: 'Mobile Development', count: 12 },
    { name: 'Graphic Design', count: 18 },
    { name: 'Digital Marketing', count: 15 },
    { name: 'Writing & Translation', count: 11 },
    { name: 'Video & Animation', count: 8 },
    { name: 'Business Consulting', count: 9 },
    { name: 'Data Analysis', count: 7 }
  ];

  const jobRequests = [
    {
      id: 1,
      title: "Modern E-commerce Website Development",
      description: "Looking for an experienced developer to create a modern, responsive e-commerce website with payment integration, user accounts, and admin panel. The site should be built with React/Next.js and have a clean, professional design.",
      client: {
        name: "Jennifer Martinez",
        avatar: "https://i.pravatar.cc/50?img=20",
        rating: 4.8,
        reviews: 23,
        verified: true,
        memberSince: "2022",
        location: "San Francisco, CA"
      },
      category: "Web Development",
      budget: {
        min: 2000,
        max: 4000,
        type: "fixed"
      },
      deadline: "6 weeks",
      skills: ["React", "Next.js", "Node.js", "Payment Integration", "Responsive Design"],
      postedTime: "2 hours ago",
      proposals: 12,
      urgency: "medium",
      requirements: [
        "5+ years experience with React",
        "Portfolio of e-commerce projects",
        "Experience with payment gateways",
        "Responsive design expertise"
      ],
      featured: true
    },
    {
      id: 2,
      title: "Brand Identity Design Package",
      description: "Startup looking for a creative designer to develop complete brand identity including logo, business cards, letterhead, and brand guidelines. We're in the fintech space and need a modern, trustworthy design.",
      client: {
        name: "Michael Chen",
        avatar: "https://i.pravatar.cc/50?img=21",
        rating: 4.9,
        reviews: 41,
        verified: true,
        memberSince: "2021",
        location: "New York, NY"
      },
      category: "Graphic Design",
      budget: {
        min: 800,
        max: 1500,
        type: "fixed"
      },
      deadline: "3 weeks",
      skills: ["Logo Design", "Brand Identity", "Adobe Creative Suite", "Print Design"],
      postedTime: "5 hours ago",
      proposals: 8,
      urgency: "high",
      requirements: [
        "3+ years brand design experience",
        "Fintech or financial services portfolio",
        "Adobe Creative Suite proficiency",
        "Print design knowledge"
      ],
      featured: false
    },
    {
      id: 3,
      title: "iOS and Android Mobile App Development",
      description: "Need a cross-platform mobile app for food delivery service. App should include user registration, restaurant listings, order placement, payment processing, and real-time tracking.",
      client: {
        name: "Sarah Johnson",
        avatar: "https://i.pravatar.cc/50?img=22",
        rating: 4.7,
        reviews: 15,
        verified: false,
        memberSince: "2023",
        location: "Austin, TX"
      },
      category: "Mobile Development",
      budget: {
        min: 5000,
        max: 8000,
        type: "fixed"
      },
      deadline: "8 weeks",
      skills: ["React Native", "iOS", "Android", "API Integration", "Real-time Features"],
      postedTime: "1 day ago",
      proposals: 15,
      urgency: "medium",
      requirements: [
        "React Native expertise",
        "Published mobile apps",
        "API integration experience",
        "Real-time functionality knowledge"
      ],
      featured: true
    },
    {
      id: 4,
      title: "Content Marketing Strategy & Implementation",
      description: "Growing SaaS company needs a content marketing specialist to develop and execute a comprehensive content strategy. Includes blog posts, social media content, email campaigns, and SEO optimization.",
      client: {
        name: "David Wilson",
        avatar: "https://i.pravatar.cc/50?img=23",
        rating: 4.6,
        reviews: 32,
        verified: true,
        memberSince: "2020",
        location: "Seattle, WA"
      },
      category: "Digital Marketing",
      budget: {
        min: 1500,
        max: 3000,
        type: "monthly"
      },
      deadline: "Ongoing",
      skills: ["Content Strategy", "SEO", "Social Media", "Email Marketing", "Analytics"],
      postedTime: "3 hours ago",
      proposals: 9,
      urgency: "low",
      requirements: [
        "5+ years content marketing experience",
        "SaaS industry knowledge",
        "SEO and analytics expertise",
        "Portfolio of successful campaigns"
      ],
      featured: false
    },
    {
      id: 5,
      title: "Data Analysis and Visualization Dashboard",
      description: "Healthcare startup needs a data analyst to create interactive dashboards for patient data visualization. Must handle sensitive data with proper security measures and create actionable insights.",
      client: {
        name: "Dr. Emily Rodriguez",
        avatar: "https://i.pravatar.cc/50?img=24",
        rating: 4.9,
        reviews: 18,
        verified: true,
        memberSince: "2022",
        location: "Boston, MA"
      },
      category: "Data Analysis",
      budget: {
        min: 3000,
        max: 5500,
        type: "fixed"
      },
      deadline: "5 weeks",
      skills: ["Python", "Data Visualization", "Healthcare Data", "Security", "Dashboard Design"],
      postedTime: "6 hours ago",
      proposals: 6,
      urgency: "high",
      requirements: [
        "Healthcare data experience",
        "HIPAA compliance knowledge",
        "Python/R proficiency",
        "Dashboard development skills"
      ],
      featured: false
    },
    {
      id: 6,
      title: "Technical Writing for API Documentation",
      description: "Tech company looking for a technical writer to create comprehensive API documentation, user guides, and developer tutorials. Must have experience with developer tools and technical communication.",
      client: {
        name: "Alex Thompson",
        avatar: "https://i.pravatar.cc/50?img=25",
        rating: 4.8,
        reviews: 28,
        verified: true,
        memberSince: "2021",
        location: "Denver, CO"
      },
      category: "Writing & Translation",
      budget: {
        min: 2500,
        max: 4000,
        type: "fixed"
      },
      deadline: "4 weeks",
      skills: ["Technical Writing", "API Documentation", "Developer Tools", "Markdown"],
      postedTime: "12 hours ago",
      proposals: 11,
      urgency: "medium",
      requirements: [
        "Technical writing experience",
        "API documentation portfolio",
        "Developer tool familiarity",
        "Clear communication skills"
      ],
      featured: true
    }
  ];

  const filteredRequests = jobRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = !selectedCategory || selectedCategory === 'All Categories' || 
                           request.category === selectedCategory;
    const matchesBudget = (request.budget.min >= budgetRange[0] && request.budget.min <= budgetRange[1]) ||
                         (request.budget.max >= budgetRange[0] && request.budget.max <= budgetRange[1]);
    
    return matchesSearch && matchesCategory && matchesBudget;
  });

  const handleSaveRequest = (requestId) => {
    const newSaved = new Set(savedRequests);
    if (newSaved.has(requestId)) {
      newSaved.delete(requestId);
    } else {
      newSaved.add(requestId);
    }
    setSavedRequests(newSaved);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const formatBudget = (budget) => {
    if (budget.type === 'monthly') {
      return `$${budget.min.toLocaleString()} - $${budget.max.toLocaleString()}/month`;
    }
    return `$${budget.min.toLocaleString()} - $${budget.max.toLocaleString()}`;
  };

  const RequestCard = ({ request }) => (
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
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
          }
        }}
        onClick={() => navigate(`/requests/${request.id}`)}
      >
        {request.featured && (
          <Chip
            label="FEATURED"
            size="small"
            sx={{ 
              position: 'absolute', 
              top: 8, 
              right: 8,
              bgcolor: '#4caf50',
              color: 'white',
              fontWeight: 700,
              zIndex: 2,
              fontSize: '0.7rem'
            }}
          />
        )}

        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600, 
                  mb: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  lineHeight: 1.4
                }}
              >
                {request.title}
              </Typography>
            </Box>
            <IconButton 
              size="small" 
              onClick={(e) => {
                e.stopPropagation();
                handleSaveRequest(request.id);
              }}
              sx={{ ml: 1 }}
            >
              {savedRequests.has(request.id) ? 
                <Bookmark color="primary" /> : 
                <BookmarkBorder />
              }
            </IconButton>
          </Box>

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
            {request.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Avatar src={request.client.avatar} sx={{ width: 32, height: 32 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {request.client.name}
                </Typography>
                {request.client.verified && (
                  <Verified sx={{ fontSize: 16, color: 'primary.main' }} />
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Star sx={{ fontSize: 14, color: 'warning.main' }} />
                <Typography variant="caption" sx={{ fontWeight: 500 }}>
                  {request.client.rating}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  ({request.client.reviews} reviews)
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {request.skills.slice(0, 4).map((skill) => (
              <Chip 
                key={skill} 
                label={skill} 
                size="small" 
                variant="outlined"
                sx={{ fontSize: '0.7rem', height: 20 }}
              />
            ))}
            {request.skills.length > 4 && (
              <Typography variant="caption" color="text.secondary">
                +{request.skills.length - 4} more
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AttachMoney sx={{ fontSize: 16, color: 'success.main' }} />
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>
                {formatBudget(request.budget)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {request.deadline}
              </Typography>
            </Box>
            <Chip 
              label={request.urgency.toUpperCase()} 
              size="small" 
              color={getUrgencyColor(request.urgency)}
              sx={{ fontSize: '0.7rem' }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
            <AccessTime sx={{ fontSize: 14 }} />
            <Typography variant="caption">
              Posted {request.postedTime}
            </Typography>
            <Person sx={{ fontSize: 14, ml: 1 }} />
            <Typography variant="caption">
              {request.proposals} proposals
            </Typography>
            <LocationOn sx={{ fontSize: 14, ml: 1 }} />
            <Typography variant="caption">
              {request.client.location}
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Category: {request.category}
              </Typography>
            </Box>
            <Button 
              variant="contained" 
              size="small"
              startIcon={<Send />}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/requests/${request.id}/proposal`);
              }}
            >
              Send Proposal
            </Button>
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
        <Typography color="text.primary">Browse Requests</Typography>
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
            Find Your Next Project
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Browse client requests and submit winning proposals
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {filteredRequests.length} active projects • New requests posted daily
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
                placeholder="Search projects..."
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
                Budget: ${budgetRange[0].toLocaleString()} - ${budgetRange[1].toLocaleString()}
              </Typography>
              <Slider
                value={budgetRange}
                onChange={(e, newValue) => setBudgetRange(newValue)}
                valueLabelDisplay="auto"
                min={0}
                max={10000}
                step={250}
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
                sx={{ height: 56, borderRadius: 2 }}
              >
                More Filters
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </motion.div>

      {/* Results Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {filteredRequests.length} Projects Available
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
              <MenuItem value="newest">Newest First</MenuItem>
              <MenuItem value="budget_high">Highest Budget</MenuItem>
              <MenuItem value="budget_low">Lowest Budget</MenuItem>
              <MenuItem value="proposals">Fewest Proposals</MenuItem>
              <MenuItem value="urgent">Most Urgent</MenuItem>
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

      {/* Requests Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {filteredRequests.map((request) => (
            <Grid item xs={12} sm={6} md={4} key={request.id}>
              <RequestCard request={request} />
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Pagination */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <Pagination 
          count={Math.ceil(filteredRequests.length / 12)} 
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
            Ready to Start Working?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of freelancers earning money doing what they love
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
              href="/register"
            >
              Sign Up as Provider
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
              href="/requests/create"
            >
              Post a Request
            </Button>
          </Box>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default RequestsPage;
