import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  Grid,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  LinearProgress,
  IconButton,
  Breadcrumbs,
  Alert,
  Paper,
  Stack,
  Rating,
  useTheme,
  alpha,
} from '@mui/material';
import {
  ArrowBack,
  LocationOn,
  Schedule,
  AttachMoney,
  Person,
  Star,
  Visibility,
  ThumbUp,
  Share,
  Bookmark,
  BookmarkBorder,
  Flag,
  Message,
  Work,
  Category,
  CalendarToday,
  TrendingUp,
  CheckCircle,
  Warning,
  Info,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/MockAuthContext';

const RequestDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const { user } = useAuth();
  const [request, setRequest] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API call to fetch request details
    const fetchRequestDetails = () => {
      setLoading(true);
      // Simulate API delay
      setTimeout(() => {
        // Mock detailed request data
        const mockRequest = {
          id: parseInt(id),
          title: 'React E-commerce Development',
          description: `We are looking for an experienced React developer to build a comprehensive e-commerce platform from scratch. The project involves creating a modern, responsive web application with advanced features including user authentication, product catalog, shopping cart, payment integration, order management, and admin dashboard.

Key Requirements:
• Proficiency in React.js and modern JavaScript (ES6+)
• Experience with state management (Redux or Context API)
• Knowledge of responsive design and CSS frameworks
• Experience with RESTful APIs and backend integration
• Understanding of payment gateway integration (Stripe/PayPal)
• Knowledge of security best practices
• Experience with testing frameworks (Jest, React Testing Library)

Deliverables:
• Fully functional e-commerce website
• Clean, maintainable code with proper documentation
• Responsive design that works on all devices
• Integration with payment systems
• Admin panel for managing products and orders
• User authentication and profile management
• Order tracking and email notifications

This is a great opportunity to work on a modern project with the latest technologies. We value quality over speed and are looking for someone who can deliver a professional, scalable solution.`,
          category: 'Web Development',
          budget: {
            min: 2000,
            max: 3000,
            type: 'fixed' // or 'hourly'
          },
          deadline: '2 weeks',
          postedDate: '2024-01-15',
          skills: ['React', 'Node.js', 'MongoDB', 'Express', 'Redux', 'Stripe API', 'Material-UI', 'JavaScript'],
          proposals: 12,
          views: 156,
          location: 'Remote',
          experience: 'Intermediate',
          duration: '1-3 months',
          client: {
            id: 'client-123',
            name: 'TechCorp Solutions',
            avatar: '/api/placeholder/40/40',
            rating: 4.8,
            reviewsCount: 23,
            jobsPosted: 15,
            hireRate: 85,
            totalSpent: '$25,000+',
            memberSince: '2022-03-15',
            verified: true,
            location: 'San Francisco, CA',
            description: 'Leading technology company specializing in innovative digital solutions for businesses.'
          },
          status: 'open', // open, in_progress, completed, cancelled
          urgency: 'medium', // low, medium, high
          attachments: [
            { id: 1, name: 'Project_Requirements.pdf', size: '2.5 MB', type: 'pdf' },
            { id: 2, name: 'UI_Mockups.zip', size: '15.8 MB', type: 'zip' },
            { id: 3, name: 'Brand_Guidelines.pdf', size: '1.2 MB', type: 'pdf' }
          ],
          similar: [
            { id: 2, title: 'Vue.js SPA Development', budget: '$1500-2500', proposals: 8 },
            { id: 3, title: 'Angular Dashboard Creation', budget: '$2200-3200', proposals: 15 },
            { id: 4, title: 'Next.js E-commerce Site', budget: '$3000-4500', proposals: 20 }
          ]
        };
        
        setRequest(mockRequest);
        setLoading(false);
      }, 800);
    };

    if (id) {
      fetchRequestDetails();
    }
  }, [id]);

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    // In a real app, show a toast notification
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
          <LinearProgress sx={{ width: '50%' }} />
        </Box>
      </Container>
    );
  }

  if (!request) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Request not found. <Link to="/requests">Back to Requests</Link>
        </Alert>
      </Container>
    );
  }

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'success';
      case 'in_progress': return 'warning';
      case 'completed': return 'info';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Breadcrumbs sx={{ mb: 3 }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            Home
          </Link>
          <Link to="/requests" style={{ textDecoration: 'none', color: 'inherit' }}>
            Requests
          </Link>
          <Typography color="text.primary">Request Details</Typography>
        </Breadcrumbs>
      </motion.div>

      <Grid container spacing={3}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          {/* Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                      {request.title}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                      <Chip 
                        label={request.category} 
                        color="primary" 
                        icon={<Category />}
                      />
                      <Chip 
                        label={request.location} 
                        variant="outlined"
                        icon={<LocationOn />}
                      />
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton onClick={handleBookmark} color={isBookmarked ? 'primary' : 'default'}>
                      {isBookmarked ? <Bookmark /> : <BookmarkBorder />}
                    </IconButton>
                    <IconButton onClick={handleShare}>
                      <Share />
                    </IconButton>
                    <IconButton>
                      <Flag />
                    </IconButton>
                  </Box>
                </Box>

                {/* Key Stats */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2 }}>
                      <AttachMoney sx={{ color: 'text.secondary', mb: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        ${request.budget.min.toLocaleString()} - ${request.budget.max.toLocaleString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Budget
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2 }}>
                      <Schedule sx={{ color: 'text.secondary', mb: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {request.deadline}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Deadline
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2 }}>
                      <Person sx={{ color: 'text.secondary', mb: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {request.proposals}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Proposals
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2 }}>
                      <Visibility sx={{ color: 'text.secondary', mb: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {request.views}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Views
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button 
                    variant="contained" 
                    size="large" 
                    startIcon={<Work />}
                    sx={{ px: 4 }}
                  >
                    Submit Proposal
                  </Button>
                  <Button 
                    variant="outlined" 
                    size="large" 
                    startIcon={<Message />}
                  >
                    Contact Client
                  </Button>
                  <Button 
                    variant="outlined" 
                    size="large" 
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                  >
                    Back
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Project Description
                </Typography>
                <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                  {request.description}
                </Typography>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills Required */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Skills Required
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {request.skills.map((skill, index) => (
                    <Chip 
                      key={index}
                      label={skill} 
                      variant="outlined"
                      sx={{ 
                        '&:hover': { 
                          backgroundColor: alpha(theme.palette.primary.main, 0.1),
                          borderColor: 'primary.main'
                        }
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          {/* Attachments */}
          {request.attachments && request.attachments.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    Attachments
                  </Typography>
                  <List>
                    {request.attachments.map((file) => (
                      <ListItem key={file.id} divider>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'primary.main' }}>
                            📄
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={file.name}
                          secondary={file.size}
                        />
                        <Button variant="outlined" size="small">
                          Download
                        </Button>
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          {/* Client Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  About the Client
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar 
                    src={request.client.avatar} 
                    sx={{ width: 56, height: 56, mr: 2 }}
                  >
                    {request.client.name[0]}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {request.client.name}
                      {request.client.verified && (
                        <CheckCircle 
                          sx={{ ml: 1, fontSize: 16, color: 'success.main' }} 
                        />
                      )}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={request.client.rating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary">
                        ({request.client.reviewsCount} reviews)
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {request.client.description}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Jobs Posted
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {request.client.jobsPosted}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Hire Rate
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {request.client.hireRate}%
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Total Spent
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {request.client.totalSpent}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Member Since
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {new Date(request.client.memberSince).getFullYear()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {request.client.location}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </motion.div>

          {/* Project Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Project Details
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Experience Level
                    </Typography>
                    <Chip label={request.experience} color="primary" size="small" />
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Project Duration
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {request.duration}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Posted Date
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {new Date(request.postedDate).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Budget Type
                    </Typography>
                    <Chip 
                      label={request.budget.type === 'fixed' ? 'Fixed Price' : 'Hourly Rate'} 
                      variant="outlined" 
                      size="small" 
                    />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </motion.div>

          {/* Similar Projects */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Similar Projects
                </Typography>
                <List dense>
                  {request.similar.map((similar) => (
                    <ListItem 
                      key={similar.id} 
                      divider 
                      sx={{ 
                        px: 0,
                        '&:hover': { 
                          backgroundColor: alpha(theme.palette.primary.main, 0.05),
                          cursor: 'pointer'
                        }
                      }}
                      component={Link}
                      to={`/requests/${similar.id}`}
                    >
                      <ListItemText
                        primary={similar.title}
                        secondary={`${similar.budget} • ${similar.proposals} proposals`}
                        primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                        secondaryTypographyProps={{ fontSize: '0.8rem' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default RequestDetailPage;