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
  Tab,
  Tabs,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Rating,
  Divider,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  ShoppingCart,
  Schedule,
  Star,
  Message,
  MoreVert,
  Download,
  Visibility,
  CheckCircle,
  Cancel,
  Warning,
  TrendingUp,
  Assignment,
  Payment,
  Refresh,
  AttachMoney,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ClientDashboard = () => {
  const [tabValue, setTabValue] = useState(0);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);

  // Mock data for client orders
  const orderStats = {
    activeOrders: 3,
    completedOrders: 12,
    totalSpent: 2450,
    averageRating: 4.8
  };

  const orders = [
    {
      id: 'ORD-001',
      title: 'Professional Website Development',
      provider: {
        name: 'Alex Chen',
        avatar: '/api/placeholder/40/40',
        rating: 4.9,
        responseTime: '1 hour'
      },
      package: 'Standard',
      price: 599,
      status: 'in_progress',
      progress: 75,
      orderDate: '2024-01-15',
      expectedDelivery: '2024-01-22',
      category: 'Web Development',
      description: 'Creating a responsive business website with modern design and SEO optimization.',
      milestones: [
        { name: 'Initial Design', completed: true, date: '2024-01-16' },
        { name: 'Development', completed: true, date: '2024-01-19' },
        { name: 'Testing & Optimization', completed: false, date: '2024-01-21' },
        { name: 'Final Delivery', completed: false, date: '2024-01-22' }
      ]
    },
    {
      id: 'ORD-002',
      title: 'Logo Design & Brand Identity',
      provider: {
        name: 'Sarah Wilson',
        avatar: '/api/placeholder/40/40',
        rating: 5.0,
        responseTime: '30 min'
      },
      package: 'Premium',
      price: 150,
      status: 'delivered',
      progress: 100,
      orderDate: '2024-01-10',
      expectedDelivery: '2024-01-15',
      deliveredDate: '2024-01-14',
      category: 'Graphic Design',
      description: 'Complete brand identity package including logo, business cards, and style guide.',
      rating: 5,
      review: 'Absolutely fantastic work! Sarah exceeded my expectations with the logo design.'
    },
    {
      id: 'ORD-003',
      title: 'SEO Optimization Service',
      provider: {
        name: 'Mike Johnson',
        avatar: '/api/placeholder/40/40',
        rating: 4.8,
        responseTime: '2 hours'
      },
      package: 'Basic',
      price: 100,
      status: 'revision',
      progress: 90,
      orderDate: '2024-01-12',
      expectedDelivery: '2024-01-19',
      category: 'Digital Marketing',
      description: 'SEO audit and optimization for better search engine rankings.',
      revisionCount: 1,
      maxRevisions: 2
    },
    {
      id: 'ORD-004',
      title: 'Mobile App UI/UX Design',
      provider: {
        name: 'Emma Davis',
        avatar: '/api/placeholder/40/40',
        rating: 4.7,
        responseTime: '1 hour'
      },
      package: 'Standard',
      price: 400,
      status: 'completed',
      progress: 100,
      orderDate: '2024-01-05',
      expectedDelivery: '2024-01-12',
      deliveredDate: '2024-01-11',
      category: 'UI/UX Design',
      description: 'Complete mobile app interface design with user experience optimization.',
      rating: 4,
      review: 'Great design work with excellent communication throughout the project.'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_progress': return 'primary';
      case 'delivered': return 'success';
      case 'completed': return 'success';
      case 'revision': return 'warning';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'in_progress': return 'In Progress';
      case 'delivered': return 'Delivered';
      case 'completed': return 'Completed';
      case 'revision': return 'Revision Required';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );

  const OrderCard = ({ order }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card sx={{ mb: 2, '&:hover': { boxShadow: 3 } }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                {order.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {order.description}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar src={order.provider.avatar} sx={{ width: 32, height: 32 }} />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {order.provider.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Rating value={order.provider.rating} size="small" readOnly precision={0.1} />
                    <Typography variant="caption">
                      ({order.provider.rating})
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
            
            <Box sx={{ textAlign: 'right' }}>
              <Chip 
                label={getStatusText(order.status)} 
                color={getStatusColor(order.status)}
                size="small"
                sx={{ mb: 1 }}
              />
              <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700 }}>
                ${order.price}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {order.package} Package
              </Typography>
            </Box>
          </Box>

          {order.status === 'in_progress' && (
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Progress</Typography>
                <Typography variant="body2">{order.progress}%</Typography>
              </Box>
              <LinearProgress variant="determinate" value={order.progress} />
            </Box>
          )}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Order ID: {order.id}
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                Expected: {order.expectedDelivery}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button size="small" startIcon={<Message />}>
                Message
              </Button>
              {order.status === 'delivered' && !order.rating && (
                <Button 
                  size="small" 
                  variant="outlined"
                  startIcon={<Star />}
                  onClick={() => {
                    setSelectedOrder(order);
                    setReviewDialogOpen(true);
                  }}
                >
                  Review
                </Button>
              )}
              {order.status === 'completed' && (
                <Button size="small" startIcon={<Download />}>
                  Download
                </Button>
              )}
              <IconButton 
                size="small"
                onClick={(e) => setAnchorEl(e.currentTarget)}
              >
                <MoreVert />
              </IconButton>
            </Box>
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
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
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
            My Orders Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Track your projects and manage your orders
          </Typography>
        </Box>
      </motion.div>

      {/* Enhanced Stats Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Card 
                sx={{ 
                  height: '100%',
                  background: 'white',
                  border: '1px solid #e0e0e0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '100px',
                    height: '100px',
                    background: 'rgba(0,0,0,0.02)',
                    borderRadius: '50%',
                    transform: 'translate(30px, -30px)',
                  }
                }}
              >
                <CardContent sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 3 }}>
                  <Box 
                    sx={{ 
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      backgroundColor: '#f5f5f5',
                      mb: 2,
                      border: '1px solid #e0e0e0'
                    }}
                  >
                    <Assignment sx={{ fontSize: 32, color: '#1976d2' }} />
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: '#333' }}>
                    {orderStats.activeOrders}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#666' }}>
                    Active Orders
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#999', display: 'block', mt: 1 }}>
                    Projects in progress
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Card 
                sx={{ 
                  height: '100%',
                  background: 'white',
                  border: '1px solid #e0e0e0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '80px',
                    height: '80px',
                    background: 'rgba(0,0,0,0.02)',
                    borderRadius: '50%',
                    transform: 'translate(20px, -20px)',
                  }
                }}
              >
                <CardContent sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 3 }}>
                  <Box 
                    sx={{ 
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      backgroundColor: '#f5f5f5',
                      mb: 2,
                      border: '1px solid #e0e0e0'
                    }}
                  >
                    <CheckCircle sx={{ fontSize: 32, color: '#4caf50' }} />
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: '#333' }}>
                    {orderStats.completedOrders}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#666' }}>
                    Completed Orders
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#999', display: 'block', mt: 1 }}>
                    Successfully delivered
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Card 
                sx={{ 
                  height: '100%',
                  background: 'white',
                  border: '1px solid #e0e0e0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '60px',
                    height: '60px',
                    background: 'rgba(0,0,0,0.02)',
                    borderRadius: '50%',
                    transform: 'translate(-15px, 15px)',
                  }
                }}
              >
                <CardContent sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 3 }}>
                  <Box 
                    sx={{ 
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      backgroundColor: '#f5f5f5',
                      mb: 2,
                      border: '1px solid #e0e0e0'
                    }}
                  >
                    <AttachMoney sx={{ fontSize: 32, color: '#ff9800' }} />
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: '#333' }}>
                    ${orderStats.totalSpent.toLocaleString()}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#666' }}>
                    Total Investment
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#999', display: 'block', mt: 1 }}>
                    All-time spending
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Card 
                sx={{ 
                  height: '100%',
                  background: 'white',
                  border: '1px solid #e0e0e0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: '50%',
                    right: 0,
                    width: '90px',
                    height: '90px',
                    background: 'rgba(0,0,0,0.02)',
                    borderRadius: '50%',
                    transform: 'translate(25px, -50%)',
                  }
                }}
              >
                <CardContent sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 3 }}>
                  <Box 
                    sx={{ 
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      backgroundColor: '#f5f5f5',
                      mb: 2,
                      border: '1px solid #e0e0e0'
                    }}
                  >
                    <Star sx={{ fontSize: 32, color: '#f44336' }} />
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                    <Typography variant="h3" sx={{ fontWeight: 800, color: '#333' }}>
                      {orderStats.averageRating}
                    </Typography>
                    <Box sx={{ ml: 1, display: 'flex' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i}
                          sx={{ 
                            fontSize: 16, 
                            color: i < Math.floor(orderStats.averageRating) ? '#f44336' : '#e0e0e0'
                          }} 
                        />
                      ))}
                    </Box>
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#666' }}>
                    Satisfaction Rating
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#999', display: 'block', mt: 1 }}>
                    Your feedback average
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
        
        {/* Additional Stats Row */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={8}>
            <Card 
              sx={{ 
                height: '100%',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, color: '#333' }}>
                  Quick Activity Overview
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box 
                        sx={{ 
                          width: 60, 
                          height: 60, 
                          borderRadius: '50%', 
                          backgroundColor: '#f5f5f5',
                          border: '1px solid #e0e0e0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 1,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}
                      >
                        <Schedule sx={{ color: '#1976d2', fontSize: 24 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#333' }}>
                        {orders.filter(o => o.status === 'in_progress').length}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        In Progress
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box 
                        sx={{ 
                          width: 60, 
                          height: 60, 
                          borderRadius: '50%', 
                          backgroundColor: '#f5f5f5',
                          border: '1px solid #e0e0e0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 1,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}
                      >
                        <Warning sx={{ color: '#ff9800', fontSize: 24 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#333' }}>
                        {orders.filter(o => o.status === 'revision').length}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Need Review
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box 
                        sx={{ 
                          width: 60, 
                          height: 60, 
                          borderRadius: '50%', 
                          backgroundColor: '#f5f5f5',
                          border: '1px solid #e0e0e0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 1,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}
                      >
                        <TrendingUp sx={{ color: '#4caf50', fontSize: 24 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#333' }}>
                        {orders.filter(o => o.status === 'delivered').length}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Recently Delivered
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Card 
              sx={{ 
                height: '100%',
                background: 'white',
                border: '1px solid #e0e0e0',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
              }}
            >
              <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, textAlign: 'center', color: '#333' }}>
                  🎯 Success Rate
                </Typography>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" sx={{ fontWeight: 800, mb: 1, color: '#1976d2' }}>
                    {Math.round((orderStats.completedOrders / (orderStats.activeOrders + orderStats.completedOrders)) * 100)}%
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    Projects completed successfully
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* Orders Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Paper sx={{ borderRadius: 2 }}>
          <Tabs 
            value={tabValue} 
            onChange={(e, newValue) => setTabValue(newValue)}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label={`All Orders (${orders.length})`} />
            <Tab label={`Active (${orders.filter(o => o.status === 'in_progress').length})`} />
            <Tab label={`Completed (${orders.filter(o => o.status === 'completed').length})`} />
            <Tab label={`Delivered (${orders.filter(o => o.status === 'delivered').length})`} />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            {orders.filter(o => o.status === 'in_progress').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            {orders.filter(o => o.status === 'completed').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            {orders.filter(o => o.status === 'delivered').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabPanel>
        </Paper>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Paper 
          sx={{ 
            p: 4, 
            mt: 4, 
            textAlign: 'center',
            background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            color: 'white'
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
            Need something done?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
            Browse thousands of talented freelancers ready to help with your next project
          </Typography>
          <Button 
            variant="contained" 
            size="large" 
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main',
              '&:hover': { bgcolor: 'grey.100' }
            }}
            href="/skills"
          >
            Browse Services
          </Button>
        </Paper>
      </motion.div>

      {/* Review Dialog */}
      <Dialog 
        open={reviewDialogOpen} 
        onClose={() => setReviewDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Rate Your Experience</DialogTitle>
        <DialogContent>
          {selectedOrder && (
            <Box>
              <Typography variant="body1" sx={{ mb: 2 }}>
                How was your experience with <strong>{selectedOrder.provider.name}</strong>?
              </Typography>
              
              <Box sx={{ mb: 3, textAlign: 'center' }}>
                <Rating size="large" defaultValue={5} />
              </Box>
              
              <TextField
                fullWidth
                label="Write a review"
                multiline
                rows={4}
                placeholder="Share your experience and help other buyers..."
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialogOpen(false)}>
            Skip
          </Button>
          <Button 
            variant="contained" 
            onClick={() => {
              setReviewDialogOpen(false);
              alert('Review submitted successfully! 🌟');
            }}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>

      {/* Order Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Visibility sx={{ mr: 1 }} /> View Details
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Download sx={{ mr: 1 }} /> Download Files
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Cancel sx={{ mr: 1 }} /> Request Cancellation
        </MenuItem>
      </Menu>
    </Container>
  );
};

export default ClientDashboard;
