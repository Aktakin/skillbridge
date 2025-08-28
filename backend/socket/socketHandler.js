const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Connected users map: userId -> socketId
const connectedUsers = new Map();

// Socket authentication middleware
const socketAuth = async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      return next(new Error('Authentication error: No token provided'));
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user || !user.isActive) {
      return next(new Error('Authentication error: Invalid user'));
    }

    // Add user to socket
    socket.userId = user._id.toString();
    socket.user = user;
    
    next();
  } catch (error) {
    console.error('Socket authentication error:', error);
    next(new Error('Authentication error: Invalid token'));
  }
};

// Main socket handler
const socketHandler = (io) => {
  // Apply authentication middleware
  io.use(socketAuth);

  io.on('connection', (socket) => {
    console.log(`User ${socket.user.firstName} ${socket.user.lastName} connected (${socket.userId})`);
    
    // Store user connection
    connectedUsers.set(socket.userId, socket.id);
    
    // Join user to their personal room
    socket.join(socket.userId);
    
    // Emit online status to friends/contacts
    socket.broadcast.emit('userOnline', {
      userId: socket.userId,
      userInfo: {
        firstName: socket.user.firstName,
        lastName: socket.user.lastName,
        profilePicture: socket.user.profilePicture
      }
    });

    // Handle joining conversation rooms
    socket.on('joinConversation', (data) => {
      try {
        const { otherUserId } = data;
        
        if (!otherUserId) {
          socket.emit('error', { message: 'Other user ID is required' });
          return;
        }

        // Create consistent room name
        const participants = [socket.userId, otherUserId].sort();
        const roomName = `conversation_${participants.join('_')}`;
        
        socket.join(roomName);
        socket.currentConversation = roomName;
        
        console.log(`User ${socket.userId} joined conversation: ${roomName}`);
        
        socket.emit('conversationJoined', { roomName, otherUserId });
      } catch (error) {
        console.error('Join conversation error:', error);
        socket.emit('error', { message: 'Failed to join conversation' });
      }
    });

    // Handle leaving conversation rooms
    socket.on('leaveConversation', () => {
      try {
        if (socket.currentConversation) {
          socket.leave(socket.currentConversation);
          console.log(`User ${socket.userId} left conversation: ${socket.currentConversation}`);
          socket.currentConversation = null;
        }
      } catch (error) {
        console.error('Leave conversation error:', error);
      }
    });

    // Handle real-time message events
    socket.on('sendMessage', (data) => {
      try {
        const { recipientId, message } = data;
        
        if (!recipientId || !message) {
          socket.emit('error', { message: 'Recipient ID and message are required' });
          return;
        }

        // Create conversation room name
        const participants = [socket.userId, recipientId].sort();
        const roomName = `conversation_${participants.join('_')}`;
        
        // Emit to conversation room (both sender and recipient if online)
        io.to(roomName).emit('messageReceived', {
          message,
          senderId: socket.userId,
          recipientId,
          timestamp: new Date().toISOString()
        });

        // Also emit specifically to recipient's personal room for notifications
        io.to(recipientId).emit('newMessageNotification', {
          senderId: socket.userId,
          senderName: `${socket.user.firstName} ${socket.user.lastName}`,
          senderAvatar: socket.user.profilePicture,
          messagePreview: message.content ? message.content.substring(0, 50) + '...' : 'New message',
          conversationId: `${participants.join('_')}`
        });

      } catch (error) {
        console.error('Send message error:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Handle typing indicators
    socket.on('typing', (data) => {
      try {
        const { recipientId, isTyping } = data;
        
        if (!recipientId) {
          return;
        }

        const participants = [socket.userId, recipientId].sort();
        const roomName = `conversation_${participants.join('_')}`;
        
        // Emit typing status to the conversation room (excluding sender)
        socket.to(roomName).emit('userTyping', {
          userId: socket.userId,
          userName: `${socket.user.firstName} ${socket.user.lastName}`,
          isTyping
        });

      } catch (error) {
        console.error('Typing indicator error:', error);
      }
    });

    // Handle message read receipts
    socket.on('markAsRead', (data) => {
      try {
        const { messageId, senderId } = data;
        
        if (!messageId || !senderId) {
          return;
        }

        // Notify the sender that their message was read
        io.to(senderId).emit('messageRead', {
          messageId,
          readBy: socket.userId,
          readAt: new Date().toISOString()
        });

      } catch (error) {
        console.error('Mark as read error:', error);
      }
    });

    // Handle request/skill notifications
    socket.on('notifyNewRequest', (data) => {
      try {
        const { category, location, title } = data;
        
        // Broadcast to relevant providers (could be enhanced with better targeting)
        socket.broadcast.emit('newRequestAlert', {
          requestId: data.requestId,
          category,
          location,
          title,
          customer: {
            name: `${socket.user.firstName} ${socket.user.lastName}`,
            avatar: socket.user.profilePicture
          }
        });

      } catch (error) {
        console.error('New request notification error:', error);
      }
    });

    // Handle proposal notifications
    socket.on('notifyProposalSubmitted', (data) => {
      try {
        const { requestOwnerId, proposalId, requestTitle } = data;
        
        if (!requestOwnerId) {
          return;
        }

        // Notify the request owner
        io.to(requestOwnerId).emit('newProposalNotification', {
          proposalId,
          requestTitle,
          provider: {
            id: socket.userId,
            name: `${socket.user.firstName} ${socket.user.lastName}`,
            avatar: socket.user.profilePicture,
            rating: socket.user.rating
          }
        });

      } catch (error) {
        console.error('Proposal notification error:', error);
      }
    });

    // Handle proposal acceptance/rejection notifications
    socket.on('notifyProposalDecision', (data) => {
      try {
        const { providerId, decision, requestTitle } = data;
        
        if (!providerId) {
          return;
        }

        io.to(providerId).emit('proposalDecisionNotification', {
          decision, // 'accepted' or 'rejected'
          requestTitle,
          customer: {
            name: `${socket.user.firstName} ${socket.user.lastName}`,
            avatar: socket.user.profilePicture
          }
        });

      } catch (error) {
        console.error('Proposal decision notification error:', error);
      }
    });

    // Handle review notifications
    socket.on('notifyNewReview', (data) => {
      try {
        const { providerId, rating, skillTitle } = data;
        
        if (!providerId) {
          return;
        }

        io.to(providerId).emit('newReviewNotification', {
          rating,
          skillTitle,
          reviewer: {
            name: `${socket.user.firstName} ${socket.user.lastName}`,
            avatar: socket.user.profilePicture
          }
        });

      } catch (error) {
        console.error('Review notification error:', error);
      }
    });

    // Handle general notifications
    socket.on('sendNotification', (data) => {
      try {
        const { recipientId, type, title, message, data: notificationData } = data;
        
        if (!recipientId) {
          return;
        }

        io.to(recipientId).emit('notification', {
          type,
          title,
          message,
          data: notificationData,
          senderId: socket.userId,
          timestamp: new Date().toISOString()
        });

      } catch (error) {
        console.error('Send notification error:', error);
      }
    });

    // Handle disconnect
    socket.on('disconnect', (reason) => {
      console.log(`User ${socket.userId} disconnected: ${reason}`);
      
      // Remove from connected users
      connectedUsers.delete(socket.userId);
      
      // Emit offline status
      socket.broadcast.emit('userOffline', {
        userId: socket.userId,
        lastSeen: new Date().toISOString()
      });
      
      // Leave all rooms
      if (socket.currentConversation) {
        socket.leave(socket.currentConversation);
      }
    });

    // Handle connection errors
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });

  // Utility function to check if user is online
  io.isUserOnline = (userId) => {
    return connectedUsers.has(userId);
  };

  // Utility function to get online users count
  io.getOnlineUsersCount = () => {
    return connectedUsers.size;
  };

  // Utility function to emit to specific user
  io.emitToUser = (userId, event, data) => {
    const socketId = connectedUsers.get(userId);
    if (socketId) {
      io.to(socketId).emit(event, data);
      return true;
    }
    return false;
  };

  // Set up periodic cleanup of stale connections
  setInterval(() => {
    const staleConnections = [];
    
    connectedUsers.forEach((socketId, userId) => {
      const socket = io.sockets.sockets.get(socketId);
      if (!socket || !socket.connected) {
        staleConnections.push(userId);
      }
    });
    
    staleConnections.forEach(userId => {
      connectedUsers.delete(userId);
    });
    
    if (staleConnections.length > 0) {
      console.log(`Cleaned up ${staleConnections.length} stale connections`);
    }
  }, 30000); // Clean up every 30 seconds

  console.log('Socket.IO server initialized');
};

module.exports = socketHandler;

