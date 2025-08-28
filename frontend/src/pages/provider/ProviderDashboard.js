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
  LinearProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Alert,
} from '@mui/material';
import {
  TrendingUp,
  Schedule,
  Star,
  MonetizationOn,
  Visibility,
  Edit,
  Message,
  Person,
  Work,
  Analytics,
  Notifications,
  Add,
  PlayArrow,
  Pause,
  CheckCircle,
  AccessTime,
  ThumbUp,
  Launch,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ProviderDashboard = () => {
  const [tabValue, setTabValue] = useState(0);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);

  // Mock data for provider
  const providerStats = {
    totalEarnings: 4750,
    thisMonthEarnings: 1250,
    activeOrders: 8,
    completedOrders: 47,
    rating: 4.9,
    responseTime: '1 hour',
    successRate: 98,
    profileViews: 1247
  };

  const recentOrders = [
    { id: 1, client: 'John Smith', service: 'Website Development', status: 'In Progress', amount: 350, deadline: '2024-02-15', progress: 75 },
    { id: 2, client: 'Sarah Wilson', service: 'Logo Design', status: 'Completed', amount: 150, deadline: '2024-02-10', progress: 100 },
    { id: 3, client: 'Mike Johnson', service: 'SEO Optimization', status: 'Waiting', amount: 200, deadline: '2024-02-20', progress: 0 },
    { id: 4, client: 'Emma Davis', service: 'Content Writing', status: 'In Progress', amount: 125, deadline: '2024-02-18', progress: 50 },
  ];

  const skillsPerformance = [
    { name: 'Web Development', orders: 15, rating: 4.9, earnings: 2250 },
    { name: 'Logo Design', orders: 12, rating: 4.8, earnings: 1800 },
    { name: 'SEO Services', orders: 8, rating: 5.0, earnings: 1600 },
    { name: 'Content Writing', orders: 6, rating: 4.7, earnings: 900 },
  ];

  const notifications = [
    { id: 1, type: 'order', message: 'New order received from John Smith', time: '2 hours ago', unread: true },
    { id: 2, type: 'message', message: 'Sarah Wilson sent you a message', time: '4 hours ago', unread: true },
    { id: 3, type: 'review', message: 'You received a 5-star review!', time: '1 day ago', unread: false },
    { id: 4, type: 'payment', message: 'Payment of $350 has been processed', time: '2 days ago', unread: false },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress': return 'info';
      case 'Completed': return 'success';
      case 'Waiting': return 'warning';
      default: return 'default';
    }
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, color = 'primary', trend }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card sx={{ 
        height: '100%',
        background: `linear-gradient(135deg, ${color === 'primary' ? '#1976d2' : color === 'success' ? '#2e7d32' : color === 'warning' ? '#ed6c02' : '#d32f2f'}15, ${color === 'primary' ? '#42a5f5' : color === 'success' ? '#4caf50' : color === 'warning' ? '#ff9800' : '#f44336'}05)`,
        border: `1px solid ${color === 'primary' ? '#1976d2' : color === 'success' ? '#2e7d32' : color === 'warning' ? '#ed6c02' : '#d32f2f'}20`,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4
        }
      }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                {value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {title}
              </Typography>
              {subtitle && (
                <Typography variant="caption" color="text.secondary">
                  {subtitle}
                </Typography>
              )}
              {trend && (
                <Chip 
                  label={trend} 
                  size="small" 
                  color={trend.startsWith('+') ? 'success' : 'error'} 
                  sx={{ mt: 1 }}
                />
              )}
            </Box>
            <Avatar sx={{ bgcolor: `${color}.main`, width: 56, height: 56 }}>
              <Icon sx={{ fontSize: 28 }} />
            </Avatar>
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
            Provider Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Manage your services, track earnings, and grow your business
          </Typography>
        </Box>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                🚀 Ready to grow your business?
              </Typography>
              <Typography variant="body2">
                Add new skills, optimize your pricing, or promote your services to attract more clients
              </Typography>
            </Box>
            <Button variant="contained" startIcon={<Add />} href="/skills/create">
              Add New Skill
            </Button>
          </Box>
        </Alert>
      </motion.div>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Earnings"
            value={`$${providerStats.totalEarnings.toLocaleString()}`}
            subtitle={`+$${providerStats.thisMonthEarnings} this month`}
            icon={MonetizationOn}
            color="success"
            trend="+12%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Orders"
            value={providerStats.activeOrders}
            subtitle={`${providerStats.completedOrders} completed`}
            icon={Work}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Rating"
            value={providerStats.rating}
            subtitle="From 47 reviews"
            icon={Star}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Profile Views"
            value={providerStats.profileViews}
            subtitle="This month"
            icon={Visibility}
            color="info"
          />
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={3}>
        {/* Left Column */}
        <Grid item xs={12} md={8}>
          {/* Recent Orders */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Recent Orders
                </Typography>
                <Button variant="outlined" size="small">
                  View All
                </Button>
              </Box>
              
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Client</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Service</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Progress</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar sx={{ width: 32, height: 32 }}>
                              {order.client.charAt(0)}
                            </Avatar>
                            <Typography variant="body2">{order.client}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{order.service}</TableCell>
                        <TableCell>
                          <Chip 
                            label={order.status} 
                            size="small" 
                            color={getStatusColor(order.status)}
                          />
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>${order.amount}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress 
                              variant="determinate" 
                              value={order.progress} 
                              sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                            />
                            <Typography variant="caption">{order.progress}%</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <IconButton size="small" color="primary">
                              <Edit />
                            </IconButton>
                            <IconButton size="small" color="info">
                              <Message />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          {/* Skills Performance */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Skills Performance
              </Typography>
              
              {skillsPerformance.map((skill, index) => (
                <Box key={index} sx={{ mb: 2, p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {skill.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Chip label={`${skill.orders} orders`} size="small" />
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                        <Typography variant="body2">{skill.rating}</Typography>
                      </Box>
                      <Typography variant="h6" color="success.main">
                        ${skill.earnings}
                      </Typography>
                    </Box>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={(skill.earnings / 2500) * 100} 
                    sx={{ height: 6, borderRadius: 3 }}
                  />
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={4}>
          {/* Quick Stats */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Quick Stats
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTime sx={{ fontSize: 20, color: 'primary.main' }} />
                    <Typography variant="body2">Response Time</Typography>
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {providerStats.responseTime}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} />
                    <Typography variant="body2">Success Rate</Typography>
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {providerStats.successRate}%
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ThumbUp sx={{ fontSize: 20, color: 'info.main' }} />
                    <Typography variant="body2">Client Satisfaction</Typography>
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    4.9/5.0
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Recent Notifications
              </Typography>
              
              <List dense>
                {notifications.slice(0, 4).map((notification) => (
                  <ListItem key={notification.id} sx={{ px: 0 }}>
                    <ListItemIcon>
                      {notification.type === 'order' && <Work color="primary" />}
                      {notification.type === 'message' && <Message color="info" />}
                      {notification.type === 'review' && <Star color="warning" />}
                      {notification.type === 'payment' && <MonetizationOn color="success" />}
                    </ListItemIcon>
                    <ListItemText
                      primary={notification.message}
                      secondary={notification.time}
                      primaryTypographyProps={{
                        variant: 'body2',
                        sx: { fontWeight: notification.unread ? 600 : 400 }
                      }}
                    />
                    {notification.unread && (
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />
                    )}
                  </ListItem>
                ))}
              </List>
              
              <Button variant="outlined" size="small" fullWidth sx={{ mt: 1 }}>
                View All Notifications
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Quick Actions
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button 
                  variant="outlined" 
                  startIcon={<Add />} 
                  fullWidth 
                  href="/skills/create"
                >
                  Add New Skill
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<Edit />} 
                  fullWidth
                  href="/profile/edit"
                >
                  Edit Profile
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<Analytics />} 
                  fullWidth
                >
                  View Analytics
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<Launch />} 
                  fullWidth
                  href="/profile"
                >
                  View Public Profile
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProviderDashboard;

