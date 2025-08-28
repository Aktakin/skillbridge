import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Tabs,
  Tab,
  Chip,
  Menu,
  MenuItem,
  Checkbox,
  Fab,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Pagination,
  Divider,
  Badge,
  Alert,
  Skeleton,
} from '@mui/material';
import {
  Notifications,
  NotificationsNone,
  MarkEmailRead,
  MarkEmailUnread,
  Delete,
  MoreVert,
  FilterList,
  Search,
  Work,
  Message,
  Star,
  Assignment,
  Payment,
  Security,
  AccountCircle,
  CheckCircle,
  Cancel,
  Info,
  Warning,
  Error,
  Clear,
  DoneAll,
  SettingsApplications,
  Schedule,
  Visibility,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocket } from '../../contexts/SimpleSocketContext';

const NotificationsPage = () => {
  const { notifications, getUnreadNotificationsCount } = useSocket();

  // Helper function to format time ago
  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return `${Math.floor(diffInSeconds / 604800)} weeks ago`;
  };
  const [activeTab, setActiveTab] = useState(0);
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [moreMenuAnchorEl, setMoreMenuAnchorEl] = useState(null);
  const [selectedNotificationId, setSelectedNotificationId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [markAllDialog, setMarkAllDialog] = useState(false);

  // Mock notifications data (would come from API/socket context)
  const [mockNotifications, setMockNotifications] = useState([
    {
      id: '1',
      type: 'message',
      title: 'New Message',
      message: 'You received a new message from Sarah Johnson',
      avatar: '/api/placeholder/40/40',
      sender: { name: 'Sarah Johnson', id: 'user123' },
      isRead: false,
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      data: { conversationId: 'conv123' }
    },
    {
      id: '2',
      type: 'proposal',
      title: 'New Proposal',
      message: 'You received a proposal for "Website Development" project',
      avatar: '/api/placeholder/40/40',
      sender: { name: 'Mike Chen', id: 'user456' },
      isRead: false,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      data: { requestId: 'req123', proposalId: 'prop456' }
    },
    {
      id: '3',
      type: 'review',
      title: 'New Review',
      message: 'You received a 5-star review from Alex Parker',
      avatar: '/api/placeholder/40/40',
      sender: { name: 'Alex Parker', id: 'user789' },
      isRead: true,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      data: { rating: 5, reviewId: 'rev789' }
    },
    {
      id: '4',
      type: 'payment',
      title: 'Payment Received',
      message: 'Payment of $500 has been processed for your project',
      avatar: null,
      sender: { name: 'SkillBridge', id: 'system' },
      isRead: true,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      data: { amount: 500, currency: 'USD', transactionId: 'txn123' }
    },
    {
      id: '5',
      type: 'request_update',
      title: 'Request Status Update',
      message: 'Your request "Mobile App Development" has been completed',
      avatar: '/api/placeholder/40/40',
      sender: { name: 'Jennifer Wilson', id: 'user101' },
      isRead: false,
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      data: { requestId: 'req456', status: 'completed' }
    },
    {
      id: '6',
      type: 'security',
      title: 'Security Alert',
      message: 'New login detected from Chrome on Windows',
      avatar: null,
      sender: { name: 'Security Team', id: 'security' },
      isRead: true,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      data: { device: 'Chrome on Windows', location: 'New York, US' }
    },
    {
      id: '7',
      type: 'system',
      title: 'Welcome to SkillBridge!',
      message: 'Complete your profile to start receiving project invitations',
      avatar: null,
      sender: { name: 'SkillBridge', id: 'system' },
      isRead: true,
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      data: { action: 'complete_profile' }
    }
  ]);

  const notificationTypes = [
    { value: 'all', label: 'All', count: mockNotifications.length },
    { value: 'unread', label: 'Unread', count: mockNotifications.filter(n => !n.isRead).length },
    { value: 'message', label: 'Messages', count: mockNotifications.filter(n => n.type === 'message').length },
    { value: 'proposal', label: 'Proposals', count: mockNotifications.filter(n => n.type === 'proposal').length },
    { value: 'review', label: 'Reviews', count: mockNotifications.filter(n => n.type === 'review').length },
    { value: 'payment', label: 'Payments', count: mockNotifications.filter(n => n.type === 'payment').length },
    { value: 'system', label: 'System', count: mockNotifications.filter(n => n.type === 'system').length }
  ];

  const getNotificationIcon = (type) => {
    const icons = {
      message: <Message />,
      proposal: <Work />,
      review: <Star />,
      payment: <Payment />,
      request_update: <Assignment />,
      security: <Security />,
      system: <Info />
    };
    return icons[type] || <Notifications />;
  };

  const getNotificationColor = (type) => {
    const colors = {
      message: 'primary',
      proposal: 'success',
      review: 'warning',
      payment: 'success',
      request_update: 'info',
      security: 'error',
      system: 'default'
    };
    return colors[type] || 'default';
  };

  const filteredNotifications = mockNotifications.filter(notification => {
    const matchesSearch = searchTerm === '' || 
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.sender.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' ||
      (filterType === 'unread' && !notification.isRead) ||
      notification.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage);
  const paginatedNotifications = filteredNotifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setCurrentPage(1);
  };

  const handleSelectNotification = (notificationId) => {
    setSelectedNotifications(prev => 
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  const handleSelectAll = () => {
    if (selectedNotifications.length === paginatedNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(paginatedNotifications.map(n => n.id));
    }
  };

  const markAsRead = (notificationIds) => {
    setMockNotifications(prev =>
      prev.map(notification =>
        notificationIds.includes(notification.id)
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAsUnread = (notificationIds) => {
    setMockNotifications(prev =>
      prev.map(notification =>
        notificationIds.includes(notification.id)
          ? { ...notification, isRead: false }
          : notification
      )
    );
  };

  const deleteNotifications = (notificationIds) => {
    setMockNotifications(prev =>
      prev.filter(notification => !notificationIds.includes(notification.id))
    );
    setSelectedNotifications([]);
  };

  const markAllAsRead = () => {
    const unreadIds = mockNotifications.filter(n => !n.isRead).map(n => n.id);
    markAsRead(unreadIds);
    setMarkAllDialog(false);
  };

  const handleNotificationClick = (notification) => {
    // Mark as read if unread
    if (!notification.isRead) {
      markAsRead([notification.id]);
    }

    // Navigate to relevant page based on type
    switch (notification.type) {
      case 'message':
        // Navigate to messages
        break;
      case 'proposal':
        // Navigate to proposals
        break;
      case 'review':
        // Navigate to reviews
        break;
      case 'payment':
        // Navigate to payments
        break;
      default:
        break;
    }
  };

  const renderNotificationItem = (notification) => (
    <motion.div
      key={notification.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
    >
      <ListItem
        sx={{
          bgcolor: notification.isRead ? 'transparent' : 'action.hover',
          borderRadius: 2,
          mb: 1,
          border: '1px solid',
          borderColor: notification.isRead ? 'divider' : 'primary.light',
          cursor: 'pointer',
          '&:hover': {
            bgcolor: 'action.selected'
          }
        }}
        onClick={() => handleNotificationClick(notification)}
      >
        <Checkbox
          checked={selectedNotifications.includes(notification.id)}
          onChange={(e) => {
            e.stopPropagation();
            handleSelectNotification(notification.id);
          }}
          sx={{ mr: 1 }}
        />
        <ListItemAvatar>
          <Badge 
            variant="dot" 
            color="primary" 
            invisible={notification.isRead}
            sx={{ '& .MuiBadge-dot': { width: 8, height: 8 } }}
          >
            <Avatar 
              src={notification.avatar}
              sx={{ 
                bgcolor: `${getNotificationColor(notification.type)}.main`,
                width: 48,
                height: 48
              }}
            >
              {notification.avatar ? null : getNotificationIcon(notification.type)}
            </Avatar>
          </Badge>
        </ListItemAvatar>
        <ListItemText
          primary={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  fontWeight: notification.isRead ? 400 : 600,
                  flex: 1
                }}
              >
                {notification.title}
              </Typography>
              <Chip
                size="small"
                label={notification.type.replace('_', ' ')}
                color={getNotificationColor(notification.type)}
                variant="outlined"
              />
            </Box>
          }
          secondary={
            <Box>
              <Typography 
                variant="body2" 
                color="text.secondary"
                sx={{ 
                  fontWeight: notification.isRead ? 400 : 500,
                  mb: 0.5
                }}
              >
                {notification.message}
              </Typography>
              <Typography variant="caption" color="text.disabled">
                {formatTimeAgo(notification.timestamp)} • {notification.sender.name}
              </Typography>
            </Box>
          }
        />
        <ListItemSecondaryAction>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedNotificationId(notification.id);
              setMoreMenuAnchorEl(e.currentTarget);
            }}
          >
            <MoreVert />
          </IconButton>
        </ListItemSecondaryAction>
      </ListItem>
    </motion.div>
  );

  const renderEmptyState = () => (
    <Box 
      sx={{ 
        textAlign: 'center', 
        py: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2
      }}
    >
      <NotificationsNone sx={{ fontSize: 64, color: 'text.disabled' }} />
      <Typography variant="h6" color="text.secondary">
        No notifications found
      </Typography>
      <Typography variant="body2" color="text.disabled">
        {searchTerm || filterType !== 'all' 
          ? 'Try adjusting your filters or search terms'
          : 'You\'re all caught up! Check back later for new notifications.'
        }
      </Typography>
      {(searchTerm || filterType !== 'all') && (
        <Button 
          variant="outlined"
          onClick={() => {
            setSearchTerm('');
            setFilterType('all');
            setCurrentPage(1);
          }}
        >
          Clear Filters
        </Button>
      )}
    </Box>
  );

  const tabs = [
    { label: 'All', value: 'all' },
    { label: 'Unread', value: 'unread' },
    { label: 'Messages', value: 'message' },
    { label: 'Work', value: 'proposal' }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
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
            Notifications
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Stay updated with your latest activities
          </Typography>
        </Box>

        <Paper elevation={3} sx={{ borderRadius: 3 }}>
          {/* Tabs and Actions */}
          <Box sx={{ px: 3, pt: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Tabs value={activeTab} onChange={handleTabChange}>
                {tabs.map((tab, index) => (
                  <Tab
                    key={index}
                    label={
                      <Badge 
                        badgeContent={notificationTypes.find(nt => nt.value === tab.value)?.count || 0}
                        color="primary"
                        max={99}
                      >
                        {tab.label}
                      </Badge>
                    }
                  />
                ))}
              </Tabs>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="Mark all as read">
                  <IconButton onClick={() => setMarkAllDialog(true)}>
                    <DoneAll />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Settings">
                  <IconButton>
                    <SettingsApplications />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {/* Search and Filter */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <TextField
                size="small"
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />
                }}
                sx={{ flex: 1 }}
              />
              <Button
                variant="outlined"
                startIcon={<FilterList />}
                onClick={(e) => setFilterAnchorEl(e.currentTarget)}
              >
                Filter
              </Button>
            </Box>

            {/* Bulk Actions */}
            {selectedNotifications.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Alert 
                  severity="info" 
                  sx={{ mb: 2 }}
                  action={
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button 
                        size="small" 
                        onClick={() => markAsRead(selectedNotifications)}
                        startIcon={<MarkEmailRead />}
                      >
                        Mark Read
                      </Button>
                      <Button 
                        size="small" 
                        onClick={() => markAsUnread(selectedNotifications)}
                        startIcon={<MarkEmailUnread />}
                      >
                        Mark Unread
                      </Button>
                      <Button 
                        size="small" 
                        color="error"
                        onClick={() => deleteNotifications(selectedNotifications)}
                        startIcon={<Delete />}
                      >
                        Delete
                      </Button>
                    </Box>
                  }
                >
                  {selectedNotifications.length} notification{selectedNotifications.length > 1 ? 's' : ''} selected
                </Alert>
              </motion.div>
            )}
          </Box>

          <Divider />

          {/* Notifications List */}
          <Box sx={{ p: 3 }}>
            {loading ? (
              <Box>
                {[...Array(5)].map((_, index) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Skeleton variant="circular" width={48} height={48} sx={{ mr: 2 }} />
                    <Box sx={{ flex: 1 }}>
                      <Skeleton variant="text" width="60%" height={24} />
                      <Skeleton variant="text" width="80%" height={20} />
                      <Skeleton variant="text" width="40%" height={16} />
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : filteredNotifications.length === 0 ? (
              renderEmptyState()
            ) : (
              <>
                {/* Select All */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Checkbox
                    checked={selectedNotifications.length === paginatedNotifications.length && paginatedNotifications.length > 0}
                    indeterminate={selectedNotifications.length > 0 && selectedNotifications.length < paginatedNotifications.length}
                    onChange={handleSelectAll}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Select all on this page
                  </Typography>
                </Box>

                {/* Notifications */}
                <List sx={{ width: '100%' }}>
                  <AnimatePresence>
                    {paginatedNotifications.map(renderNotificationItem)}
                  </AnimatePresence>
                </List>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Pagination
                      count={totalPages}
                      page={currentPage}
                      onChange={(e, page) => setCurrentPage(page)}
                      color="primary"
                      size="large"
                    />
                  </Box>
                )}
              </>
            )}
          </Box>
        </Paper>

        {/* Filter Menu */}
        <Menu
          anchorEl={filterAnchorEl}
          open={Boolean(filterAnchorEl)}
          onClose={() => setFilterAnchorEl(null)}
        >
          {notificationTypes.map((type) => (
            <MenuItem
              key={type.value}
              selected={filterType === type.value}
              onClick={() => {
                setFilterType(type.value);
                setFilterAnchorEl(null);
                setCurrentPage(1);
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>{type.label}</span>
                <Chip size="small" label={type.count} />
              </Box>
            </MenuItem>
          ))}
        </Menu>

        {/* More Actions Menu */}
        <Menu
          anchorEl={moreMenuAnchorEl}
          open={Boolean(moreMenuAnchorEl)}
          onClose={() => setMoreMenuAnchorEl(null)}
        >
          <MenuItem onClick={() => {
            if (selectedNotificationId) {
              const notification = mockNotifications.find(n => n.id === selectedNotificationId);
              if (notification) {
                notification.isRead ? markAsUnread([selectedNotificationId]) : markAsRead([selectedNotificationId]);
              }
            }
            setMoreMenuAnchorEl(null);
          }}>
            {mockNotifications.find(n => n.id === selectedNotificationId)?.isRead ? (
              <>
                <MarkEmailUnread sx={{ mr: 1 }} />
                Mark as Unread
              </>
            ) : (
              <>
                <MarkEmailRead sx={{ mr: 1 }} />
                Mark as Read
              </>
            )}
          </MenuItem>
          <MenuItem onClick={() => {
            if (selectedNotificationId) {
              deleteNotifications([selectedNotificationId]);
            }
            setMoreMenuAnchorEl(null);
          }}>
            <Delete sx={{ mr: 1 }} color="error" />
            <Typography color="error">Delete</Typography>
          </MenuItem>
        </Menu>

        {/* Mark All Read Dialog */}
        <Dialog
          open={markAllDialog}
          onClose={() => setMarkAllDialog(false)}
        >
          <DialogTitle>Mark All as Read</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to mark all notifications as read? This action cannot be undone.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setMarkAllDialog(false)}>Cancel</Button>
            <Button onClick={markAllAsRead} variant="contained">
              Mark All Read
            </Button>
          </DialogActions>
        </Dialog>

        {/* Floating Action Button */}
        <Fab
          color="primary"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Visibility />
        </Fab>
      </motion.div>
    </Container>
  );
};

export default NotificationsPage;
