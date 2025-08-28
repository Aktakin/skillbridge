import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Paper,
  Divider,
  Badge,
  useTheme,
  alpha,
  CircularProgress,
} from '@mui/material';
import {
  TrendingUp,
  Assignment,
  Work,
  Message,
  Star,
  Notifications,
  Add,
  ArrowForward,
  Person,
  AttachMoney,
  Schedule,
  CheckCircle,
  Warning,
  Analytics,
  Lightbulb,
  EmojiEvents,
  Group,
  Visibility,
  ThumbUp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/MockAuthContext';
import { useSocket } from '../contexts/SimpleSocketContext';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const { notifications, unreadMessages } = useSocket();
  const [dashboardData, setDashboardData] = useState(null);
  const [displayedRequests, setDisplayedRequests] = useState(4);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    // Mock dashboard data - in real app, this would come from API
    setDashboardData({
      stats: {
        totalEarnings: 2847.50,
        activeProjects: 3,
        completedProjects: 12,
        rating: 4.8,
        profileViews: 156,
        skillsOffered: 8,
      },
      recentActivities: [
        { id: 1, type: 'project_completed', title: 'Website Design for TechCorp', amount: 1200, time: '2 hours ago', status: 'completed' },
        { id: 2, type: 'new_message', title: 'New message from Sarah Johnson', time: '4 hours ago', status: 'unread' },
        { id: 3, type: 'skill_requested', title: 'React Development request', amount: 800, time: '6 hours ago', status: 'pending' },
        { id: 4, type: 'payment_received', title: 'Payment received for Mobile App UI', amount: 950, time: '1 day ago', status: 'completed' },
      ],
      trendingRequests: [
        { id: 1, title: 'React E-commerce Development', category: 'Web Development', budget: '$2000-3000', deadline: '2 weeks', skills: ['React', 'Node.js', 'MongoDB'], proposals: 12, trending: true },
        { id: 2, title: 'Mobile App UI/UX Design', category: 'Design', budget: '$1500-2500', deadline: '10 days', skills: ['Figma', 'React Native', 'Prototyping'], proposals: 8, trending: true },
        { id: 3, title: 'AI Chatbot Integration', category: 'AI/ML', budget: '$3000-5000', deadline: '3 weeks', skills: ['Python', 'TensorFlow', 'NLP'], proposals: 15, trending: true },
        { id: 4, title: 'Brand Identity Package', category: 'Branding', budget: '$800-1200', deadline: '1 week', skills: ['Illustrator', 'Photoshop', 'Branding'], proposals: 6, trending: false },
        { id: 5, title: 'WordPress Plugin Development', category: 'Web Development', budget: '$1200-1800', deadline: '2 weeks', skills: ['PHP', 'WordPress', 'JavaScript'], proposals: 9, trending: false },
        { id: 6, title: 'Social Media Management Tool', category: 'Software Development', budget: '$3500-5000', deadline: '1 month', skills: ['Vue.js', 'Laravel', 'MySQL'], proposals: 18, trending: true },
        { id: 7, title: 'iOS App Development', category: 'Mobile Development', budget: '$4000-6000', deadline: '6 weeks', skills: ['Swift', 'iOS', 'Core Data'], proposals: 14, trending: false },
        { id: 8, title: 'Data Visualization Dashboard', category: 'Data Science', budget: '$2500-3500', deadline: '3 weeks', skills: ['D3.js', 'Python', 'PostgreSQL'], proposals: 11, trending: true },
        { id: 9, title: 'E-learning Platform', category: 'EdTech', budget: '$5000-8000', deadline: '2 months', skills: ['React', 'Node.js', 'Video Streaming'], proposals: 22, trending: false },
        { id: 10, title: 'Blockchain Smart Contract', category: 'Blockchain', budget: '$6000-10000', deadline: '5 weeks', skills: ['Solidity', 'Web3', 'Ethereum'], proposals: 7, trending: true },
        { id: 11, title: 'Content Management System', category: 'Web Development', budget: '$2000-3000', deadline: '4 weeks', skills: ['Next.js', 'Strapi', 'PostgreSQL'], proposals: 16, trending: false },
        { id: 12, title: 'Machine Learning Model', category: 'AI/ML', budget: '$4500-7000', deadline: '6 weeks', skills: ['Python', 'scikit-learn', 'AWS'], proposals: 13, trending: true },
      ],
      upcomingDeadlines: [
        { id: 1, project: 'E-commerce Platform', deadline: '3 days', priority: 'high' },
        { id: 2, project: 'Marketing Website', deadline: '1 week', priority: 'medium' },
        { id: 3, project: 'Logo Design', deadline: '2 weeks', priority: 'low' },
      ],
      recommendations: [
        { id: 1, type: 'skill', title: 'Add Python to your skills', description: 'High demand in your area' },
        { id: 2, type: 'project', title: 'Web Development project available', description: 'Matches your expertise' },
        { id: 3, type: 'profile', title: 'Complete your portfolio', description: '2 projects missing' },
      ]
    });
  }, []);

  const handleLoadMore = () => {
    setLoadingMore(true);
    // Simulate API call delay
    setTimeout(() => {
      setDisplayedRequests(prev => Math.min(prev + 4, dashboardData?.trendingRequests?.length || 0));
      setLoadingMore(false);
    }, 800);
  };

  const StatCard = ({ icon, title, value, change, color = 'primary' }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card sx={{ 
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(theme.palette[color].main, 0.1)} 0%, ${alpha(theme.palette[color].main, 0.05)} 100%)`,
        border: `1px solid ${alpha(theme.palette[color].main, 0.2)}`,
        '&:hover': {
          transform: 'translateY(-4px)',
          transition: 'transform 0.3s ease',
          boxShadow: theme.shadows[8],
        }
      }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography color="text.secondary" gutterBottom variant="body2">
                {title}
              </Typography>
              <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
                {value}
              </Typography>
              {change && (
                <Chip 
                  label={change} 
                  size="small" 
                  color={change.startsWith('+') ? 'success' : 'error'}
                  sx={{ mt: 1, fontSize: '0.75rem' }}
                />
              )}
            </Box>
            <Avatar sx={{ 
              bgcolor: theme.palette[color].main, 
              width: 56, 
              height: 56,
              boxShadow: theme.shadows[4]
            }}>
              {icon}
            </Avatar>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  const ActivityItem = ({ activity }) => {
    const getActivityIcon = (type) => {
      switch (type) {
        case 'project_completed': return <CheckCircle color="success" />;
        case 'new_message': return <Message color="primary" />;
        case 'skill_requested': return <Work color="info" />;
        case 'payment_received': return <AttachMoney color="success" />;
        default: return <Notifications />;
      }
    };

    return (
      <ListItem divider>
        <ListItemAvatar>
          <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
            {getActivityIcon(activity.type)}
          </Avatar>
        </ListItemAvatar>
        <ListItemText
          primary={activity.title}
          secondary={activity.time}
          primaryTypographyProps={{ fontWeight: 500 }}
        />
        <ListItemSecondaryAction>
          {activity.amount && (
            <Chip 
              label={`$${activity.amount}`} 
              color="success" 
              variant="outlined" 
              size="small" 
            />
          )}
        </ListItemSecondaryAction>
      </ListItem>
    );
  };

  const TrendingRequestCard = ({ request }) => (
    <Card sx={{ 
      mb: 2, 
      '&:hover': { 
        boxShadow: theme.shadows[4],
        transform: 'translateY(-2px)',
        transition: 'all 0.3s ease'
      },
      border: 'none'
    }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {request.title}
              </Typography>

            </Box>
            <Typography color="text.secondary" variant="body2" sx={{ mb: 1 }}>
              {request.category}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
              {request.skills.slice(0, 3).map((skill, index) => (
                <Chip 
                  key={index}
                  label={skill} 
                  size="small" 
                  variant="outlined"
                  sx={{ fontSize: '0.7rem', height: 24 }}
                />
              ))}
              {request.skills.length > 3 && (
                <Chip 
                  label={`+${request.skills.length - 3}`} 
                  size="small" 
                  variant="outlined"
                  color="primary"
                  sx={{ fontSize: '0.7rem', height: 24 }}
                />
              )}
            </Box>
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Budget: <strong>{request.budget}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Deadline: <strong>{request.deadline}</strong>
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {request.proposals} proposals
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexDirection: 'column' }}>
              <Button 
                size="small" 
                variant="contained" 
                component={Link}
                to="/requests/create"
                fullWidth
              >
                Apply Now
              </Button>
              <Button 
                size="small" 
                variant="outlined" 
                component={Link}
                to={`/requests/${request.id}`}
                fullWidth
              >
                View Details
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  if (!dashboardData) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <LinearProgress sx={{ width: '50%' }} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ 
            fontWeight: 700,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Welcome back, {user?.firstName || 'User'}! 🎉
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Here's what's happening with your SkillBridge activity
          </Typography>
        </Box>
      </motion.div>



      {/* Main Content Grid */}
      <Grid container spacing={3}>
        {/* Trending Requests */}
        <Grid item xs={12} lg={8}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      🔥 Trending Requests
                    </Typography>
                    <Chip 
                      label="Hot Opportunities" 
                      color="warning" 
                      size="small"
                      sx={{ fontSize: '0.7rem' }}
                    />
                  </Box>
                  <Button 
                    variant="outlined" 
                    startIcon={<TrendingUp />}
                    component={Link}
                    to="/requests"
                  >
                    View All Requests
                  </Button>
                </Box>
                {dashboardData.trendingRequests.slice(0, displayedRequests).map((request) => (
                  <TrendingRequestCard key={request.id} request={request} />
                ))}
                
                {/* Load More Button */}
                {displayedRequests < dashboardData.trendingRequests.length && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Button
                      variant="outlined"
                      onClick={handleLoadMore}
                      disabled={loadingMore}
                      startIcon={loadingMore ? <CircularProgress size={20} /> : <Add />}
                      sx={{ 
                        px: 4, 
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 600,
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          transition: 'transform 0.3s ease'
                        }
                      }}
                    >
                      {loadingMore ? 'Loading...' : `Load More (${dashboardData.trendingRequests.length - displayedRequests} remaining)`}
                    </Button>
                  </Box>
                )}
                
                {/* End of Results Message */}
                {displayedRequests >= dashboardData.trendingRequests.length && dashboardData.trendingRequests.length > 4 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ 
                      fontStyle: 'italic',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <CheckCircle fontSize="small" color="success" />
                      You've reached the end of trending requests
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} lg={4}>
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Recent Activity
                  </Typography>
                  <Button 
                    size="small"
                    endIcon={<ArrowForward />} 
                    component={Link}
                    to="/notifications"
                  >
                    View All
                  </Button>
                </Box>
                <List dense>
                  {dashboardData.recentActivities.slice(0, 4).map((activity) => (
                    <ListItem key={activity.id} sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ 
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          width: 32,
                          height: 32
                        }}>
                          {(() => {
                            switch (activity.type) {
                              case 'project_completed': return <CheckCircle color="success" fontSize="small" />;
                              case 'new_message': return <Message color="primary" fontSize="small" />;
                              case 'skill_requested': return <Work color="info" fontSize="small" />;
                              case 'payment_received': return <AttachMoney color="success" fontSize="small" />;
                              default: return <Notifications fontSize="small" />;
                            }
                          })()}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={activity.title}
                        secondary={activity.time}
                        primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 500 }}
                        secondaryTypographyProps={{ fontSize: '0.75rem' }}
                      />
                      {activity.amount && (
                        <Chip 
                          label={`$${activity.amount}`} 
                          color="success" 
                          variant="outlined" 
                          size="small" 
                          sx={{ fontSize: '0.7rem', height: 20 }}
                        />
                      )}
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Quick Actions
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Add />}
                      component={Link}
                      to="/requests/create"
                      sx={{ py: 1.5 }}
                    >
                      Create Request
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Work />}
                      component={Link}
                      to="/browse"
                      sx={{ py: 1.5 }}
                    >
                      Browse Skills
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Message />}
                      component={Link}
                      to="/messages"
                      sx={{ py: 1.5 }}
                    >
                      Messages
                      {unreadMessages > 0 && (
                        <Badge badgeContent={unreadMessages} color="error" sx={{ ml: 1 }} />
                      )}
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Person />}
                      component={Link}
                      to={`/profile/${user?._id}`}
                      sx={{ py: 1.5 }}
                    >
                      Profile
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Deadlines */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Upcoming Deadlines
                </Typography>
                <List dense>
                  {dashboardData.upcomingDeadlines.map((deadline) => (
                    <ListItem key={deadline.id}>
                      <ListItemAvatar>
                        <Avatar sx={{ 
                          bgcolor: deadline.priority === 'high' ? 'error.main' : 
                                   deadline.priority === 'medium' ? 'warning.main' : 'success.main',
                          width: 32, 
                          height: 32 
                        }}>
                          <Schedule fontSize="small" />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={deadline.project}
                        secondary={`Due in ${deadline.deadline}`}
                        primaryTypographyProps={{ fontSize: '0.9rem' }}
                        secondaryTypographyProps={{ fontSize: '0.8rem' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                  <Lightbulb sx={{ mr: 1 }} />
                  Recommendations
                </Typography>
                <List dense>
                  {dashboardData.recommendations.map((rec) => (
                    <ListItem key={rec.id} sx={{ px: 0 }}>
                      <ListItemText
                        primary={rec.title}
                        secondary={rec.description}
                        primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                        secondaryTypographyProps={{ fontSize: '0.8rem' }}
                      />
                      <ListItemSecondaryAction>
                        <IconButton size="small">
                          <ArrowForward fontSize="small" />
                        </IconButton>
                      </ListItemSecondaryAction>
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

export default DashboardPage;

