import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  TextField,
  IconButton,
  Paper,
  Divider,
  Badge,
  Chip,
  InputAdornment,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  Fab,
} from '@mui/material';
import {
  Send,
  Search,
  MoreVert,
  AttachFile,
  Phone,
  VideoCall,
  Info,
  Archive,
  Delete,
  Star,
  StarBorder,
  Circle,
  Add,
  EmojiEmotions,
  Image,
  Description,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/MockAuthContext';

const MessagesPage = () => {
  const { user } = useAuth();
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [newChatDialogOpen, setNewChatDialogOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Mock conversations data
  const [conversations, setConversations] = useState([
    {
      id: 1,
      participant: {
        name: "Jennifer Martinez",
        avatar: "https://i.pravatar.cc/50?img=20",
        status: "online",
        lastSeen: "Just now"
      },
      lastMessage: {
        text: "Thanks for the proposal! I'd like to discuss the timeline further.",
        timestamp: "2 minutes ago",
        sender: "them",
        unread: true
      },
      project: "E-commerce Website Development",
      type: "project",
      starred: false,
      archived: false,
      unreadCount: 2
    },
    {
      id: 2,
      participant: {
        name: "Alex Thompson",
        avatar: "https://i.pravatar.cc/50?img=25",
        status: "away",
        lastSeen: "5 minutes ago"
      },
      lastMessage: {
        text: "Perfect! The API documentation looks great. When can we schedule a call?",
        timestamp: "1 hour ago",
        sender: "them",
        unread: false
      },
      project: "Technical Writing Project",
      type: "project",
      starred: true,
      archived: false,
      unreadCount: 0
    },
    {
      id: 3,
      participant: {
        name: "Sarah Johnson",
        avatar: "https://i.pravatar.cc/50?img=22",
        status: "offline",
        lastSeen: "2 hours ago"
      },
      lastMessage: {
        text: "I've uploaded the wireframes to the shared folder. Please review when you have time.",
        timestamp: "3 hours ago",
        sender: "me",
        unread: false
      },
      project: "Mobile App Development",
      type: "project",
      starred: false,
      archived: false,
      unreadCount: 0
    },
    {
      id: 4,
      participant: {
        name: "Michael Chen",
        avatar: "https://i.pravatar.cc/50?img=21",
        status: "online",
        lastSeen: "Just now"
      },
      lastMessage: {
        text: "The brand guidelines are exactly what we were looking for! 🎉",
        timestamp: "1 day ago",
        sender: "them",
        unread: true
      },
      project: "Brand Identity Design",
      type: "project",
      starred: false,
      archived: false,
      unreadCount: 1
    },
    {
      id: 5,
      participant: {
        name: "Support Team",
        avatar: "https://i.pravatar.cc/50?img=30",
        status: "online",
        lastSeen: "Just now"
      },
      lastMessage: {
        text: "Your account verification has been completed successfully!",
        timestamp: "2 days ago",
        sender: "them",
        unread: false
      },
      project: "Account Support",
      type: "support",
      starred: false,
      archived: false,
      unreadCount: 0
    }
  ]);

  // Mock messages for selected conversation
  const [messages, setMessages] = useState({
    1: [
      {
        id: 1,
        text: "Hi! I reviewed your proposal for the e-commerce website project. Very impressive work!",
        sender: "them",
        timestamp: "2024-01-20T10:00:00Z",
        type: "text"
      },
      {
        id: 2,
        text: "Thank you! I'm excited about this project. I have extensive experience with e-commerce platforms and I'm confident I can deliver exactly what you need.",
        sender: "me",
        timestamp: "2024-01-20T10:05:00Z",
        type: "text"
      },
      {
        id: 3,
        text: "That's great to hear! I particularly liked your approach to the payment integration. Do you have experience with Stripe and PayPal?",
        sender: "them",
        timestamp: "2024-01-20T10:10:00Z",
        type: "text"
      },
      {
        id: 4,
        text: "Absolutely! I've integrated both Stripe and PayPal in multiple projects. I can show you some examples from my portfolio if you'd like.",
        sender: "me",
        timestamp: "2024-01-20T10:12:00Z",
        type: "text"
      },
      {
        id: 5,
        text: "That would be perfect! Also, I noticed in your timeline you mentioned 6 weeks. Is there any possibility to complete it in 4-5 weeks?",
        sender: "them",
        timestamp: "2024-01-20T10:15:00Z",
        type: "text"
      },
      {
        id: 6,
        text: "Thanks for the proposal! I'd like to discuss the timeline further.",
        sender: "them",
        timestamp: "2024-01-20T14:25:00Z",
        type: "text"
      }
    ],
    2: [
      {
        id: 1,
        text: "Hello! Your technical writing samples are exactly what we're looking for.",
        sender: "them",
        timestamp: "2024-01-19T09:00:00Z",
        type: "text"
      },
      {
        id: 2,
        text: "Thank you! I specialize in API documentation and developer guides. I'd love to learn more about your specific requirements.",
        sender: "me",
        timestamp: "2024-01-19T09:15:00Z",
        type: "text"
      },
      {
        id: 3,
        text: "Perfect! The API documentation looks great. When can we schedule a call?",
        sender: "them",
        timestamp: "2024-01-19T11:30:00Z",
        type: "text"
      }
    ]
  });

  const filteredConversations = conversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.project.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedConversation]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const newMsg = {
      id: Date.now(),
      text: newMessage,
      sender: "me",
      timestamp: new Date().toISOString(),
      type: "text"
    };

    setMessages(prev => ({
      ...prev,
      [selectedConversation.id]: [...(prev[selectedConversation.id] || []), newMsg]
    }));

    // Update last message in conversation
    setConversations(prev => prev.map(conv => 
      conv.id === selectedConversation.id 
        ? { ...conv, lastMessage: { ...newMsg, sender: "me", timestamp: "Just now" } }
        : conv
    ));

    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#4caf50';
      case 'away': return '#ff9800';
      case 'offline': return '#757575';
      default: return '#757575';
    }
  };

  const ConversationList = () => (
    <Card sx={{ height: '80vh', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Messages
          </Typography>
          <IconButton onClick={() => setNewChatDialogOpen(true)} color="primary">
            <Add />
          </IconButton>
        </Box>
        
        <TextField
          fullWidth
          size="small"
          placeholder="Search conversations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />
      </CardContent>

      <Divider />

      <List sx={{ flexGrow: 1, overflow: 'auto', p: 0 }}>
        <AnimatePresence>
          {filteredConversations.map((conversation) => (
            <motion.div
              key={conversation.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <ListItem
                button
                selected={selectedConversation?.id === conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                sx={{
                  px: 2,
                  py: 1.5,
                  '&.Mui-selected': {
                    backgroundColor: 'primary.50',
                    borderRight: 3,
                    borderColor: 'primary.main'
                  },
                  '&:hover': {
                    backgroundColor: 'grey.50'
                  }
                }}
              >
                <ListItemAvatar>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    badgeContent={
                      <Circle 
                        sx={{ 
                          width: 12, 
                          height: 12, 
                          color: getStatusColor(conversation.participant.status) 
                        }} 
                      />
                    }
                  >
                    <Avatar src={conversation.participant.avatar} />
                  </Badge>
                </ListItemAvatar>
                
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography 
                        variant="subtitle2" 
                        sx={{ 
                          fontWeight: conversation.lastMessage.unread ? 700 : 500,
                          color: conversation.lastMessage.unread ? 'text.primary' : 'inherit'
                        }}
                      >
                        {conversation.participant.name}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        {conversation.starred && <Star sx={{ fontSize: 16, color: 'warning.main' }} />}
                        <Typography variant="caption" color="text.secondary">
                          {conversation.lastMessage.timestamp}
                        </Typography>
                      </Box>
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{ 
                          fontWeight: conversation.lastMessage.unread ? 600 : 400,
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {conversation.lastMessage.text}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                        <Chip 
                          label={conversation.project} 
                          size="small" 
                          variant="outlined"
                          sx={{ fontSize: '0.7rem', height: 20 }}
                        />
                        {conversation.unreadCount > 0 && (
                          <Badge 
                            badgeContent={conversation.unreadCount} 
                            color="primary" 
                            sx={{
                              '& .MuiBadge-badge': {
                                fontSize: '0.7rem',
                                height: 18,
                                minWidth: 18
                              }
                            }}
                          />
                        )}
                      </Box>
                    </Box>
                  }
                />
              </ListItem>
              <Divider />
            </motion.div>
          ))}
        </AnimatePresence>
      </List>
    </Card>
  );

  const ChatArea = () => {
    if (!selectedConversation) {
      return (
        <Card sx={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Select a conversation to start messaging
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Choose from your existing conversations or start a new one
            </Typography>
          </Box>
        </Card>
      );
    }

    const conversationMessages = messages[selectedConversation.id] || [];

    return (
      <Card sx={{ height: '80vh', display: 'flex', flexDirection: 'column' }}>
        {/* Chat Header */}
        <CardContent sx={{ pb: 1, borderBottom: 1, borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                badgeContent={
                  <Circle 
                    sx={{ 
                      width: 12, 
                      height: 12, 
                      color: getStatusColor(selectedConversation.participant.status) 
                    }} 
                  />
                }
              >
                <Avatar src={selectedConversation.participant.avatar} sx={{ width: 48, height: 48 }} />
              </Badge>
              
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {selectedConversation.participant.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {selectedConversation.participant.status === 'online' ? 'Online' : `Last seen ${selectedConversation.participant.lastSeen}`}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton>
                <Phone />
              </IconButton>
              <IconButton>
                <VideoCall />
              </IconButton>
              <IconButton onClick={(e) => setMenuAnchorEl(e.currentTarget)}>
                <MoreVert />
              </IconButton>
            </Box>
          </Box>

          <Chip 
            label={selectedConversation.project} 
            size="small" 
            color="primary"
            variant="outlined"
            sx={{ mt: 1 }}
          />
        </CardContent>

        {/* Messages Area */}
        <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
          <AnimatePresence>
            {conversationMessages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: message.sender === 'me' ? 'flex-end' : 'flex-start',
                    mb: 2
                  }}
                >
                  <Paper
                    elevation={1}
                    sx={{
                      p: 1.5,
                      maxWidth: '70%',
                      backgroundColor: message.sender === 'me' ? 'primary.main' : 'grey.100',
                      color: message.sender === 'me' ? 'white' : 'text.primary',
                      borderRadius: 2,
                      borderTopLeftRadius: message.sender === 'me' ? 2 : 0.5,
                      borderTopRightRadius: message.sender === 'me' ? 0.5 : 2,
                    }}
                  >
                    <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                      {message.text}
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        display: 'block', 
                        mt: 0.5, 
                        opacity: 0.8,
                        textAlign: 'right'
                      }}
                    >
                      {formatTime(message.timestamp)}
                    </Typography>
                  </Paper>
                </Box>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </Box>

        {/* Message Input */}
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
            <IconButton size="small">
              <AttachFile />
            </IconButton>
            <IconButton size="small">
              <Image />
            </IconButton>
            <TextField
              fullWidth
              multiline
              maxRows={4}
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              variant="outlined"
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                }
              }}
            />
            <IconButton size="small">
              <EmojiEmotions />
            </IconButton>
            <IconButton 
              color="primary" 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              sx={{
                backgroundColor: newMessage.trim() ? 'primary.main' : 'grey.300',
                color: 'white',
                '&:hover': {
                  backgroundColor: newMessage.trim() ? 'primary.dark' : 'grey.400',
                }
              }}
            >
              <Send />
            </IconButton>
          </Box>
        </Box>
      </Card>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 1,
            background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Messages
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Communicate with your clients and collaborate on projects
        </Typography>
      </motion.div>

      {/* Chat Interface */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <ConversationList />
        </Grid>
        <Grid item xs={12} md={8}>
          <ChatArea />
        </Grid>
      </Grid>

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={() => setMenuAnchorEl(null)}
      >
        <MenuItem onClick={() => setMenuAnchorEl(null)}>
          <Info sx={{ mr: 1 }} /> View Profile
        </MenuItem>
        <MenuItem onClick={() => setMenuAnchorEl(null)}>
          <StarBorder sx={{ mr: 1 }} /> Star Conversation
        </MenuItem>
        <MenuItem onClick={() => setMenuAnchorEl(null)}>
          <Archive sx={{ mr: 1 }} /> Archive
        </MenuItem>
        <MenuItem onClick={() => setMenuAnchorEl(null)} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>

      {/* New Chat Dialog */}
      <Dialog
        open={newChatDialogOpen}
        onClose={() => setNewChatDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Start New Conversation</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Search users"
            placeholder="Enter name or email..."
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNewChatDialogOpen(false)}>
            Cancel
          </Button>
          <Button variant="contained">
            Start Chat
          </Button>
        </DialogActions>
      </Dialog>

      {/* Floating Action Button for Mobile */}
      <Fab
        color="primary"
        onClick={() => setNewChatDialogOpen(true)}
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          display: { xs: 'flex', md: 'none' }
        }}
      >
        <Add />
      </Fab>
    </Container>
  );
};

export default MessagesPage;
