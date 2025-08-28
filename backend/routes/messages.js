const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Message = require('../models/Message');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Helper function to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// @route   GET /api/messages/conversations
// @desc    Get user's conversations list
// @access  Private
router.get('/conversations', authenticateToken, async (req, res) => {
  try {
    const conversations = await Message.getUserConversations(req.user._id);

    // Format conversations for response
    const formattedConversations = conversations.map(conv => {
      const lastMessage = conv.lastMessage;
      const otherUser = lastMessage.sender.toString() === req.user._id.toString() 
        ? conv.recipientInfo[0] 
        : conv.senderInfo[0];

      return {
        conversationId: conv._id,
        otherUser: {
          _id: otherUser._id,
          firstName: otherUser.firstName,
          lastName: otherUser.lastName,
          profilePicture: otherUser.profilePicture
        },
        lastMessage: {
          content: lastMessage.content,
          createdAt: lastMessage.createdAt,
          isRead: lastMessage.isRead,
          messageType: lastMessage.messageType,
          sender: lastMessage.sender
        },
        unreadCount: conv.unreadCount
      };
    });

    res.json({
      conversations: formattedConversations
    });

  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({
      message: 'Failed to fetch conversations'
    });
  }
});

// @route   GET /api/messages/conversation/:userId
// @desc    Get conversation with specific user
// @access  Private
router.get('/conversation/:userId', authenticateToken, [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 })
], handleValidationErrors, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    // Verify the other user exists
    const otherUser = await User.findById(req.params.userId)
      .select('firstName lastName profilePicture isActive');

    if (!otherUser || !otherUser.isActive) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    // Get messages
    const messages = await Message.getConversation(
      req.user._id,
      req.params.userId,
      limit,
      skip
    );

    // Mark messages as read
    const conversationId = [req.user._id.toString(), req.params.userId].sort().join('_');
    await Message.markConversationAsRead(conversationId, req.user._id);

    // Reverse to show oldest first
    messages.reverse();

    res.json({
      messages,
      otherUser,
      pagination: {
        page,
        limit,
        hasMore: messages.length === limit
      }
    });

  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({
      message: 'Failed to fetch conversation'
    });
  }
});

// @route   POST /api/messages
// @desc    Send a new message
// @access  Private
router.post('/', authenticateToken, [
  body('recipient').isMongoId().withMessage('Valid recipient ID is required'),
  body('content').notEmpty().trim().isLength({ min: 1, max: 2000 })
    .withMessage('Message content must be between 1 and 2000 characters'),
  body('messageType').optional().isIn(['text', 'image', 'file'])
    .withMessage('Invalid message type'),
  body('relatedSkill').optional().isMongoId().withMessage('Invalid skill ID'),
  body('relatedRequest').optional().isMongoId().withMessage('Invalid request ID')
], handleValidationErrors, async (req, res) => {
  try {
    const { recipient, content, messageType = 'text', relatedSkill, relatedRequest } = req.body;

    // Verify recipient exists and is active
    const recipientUser = await User.findById(recipient);
    if (!recipientUser || !recipientUser.isActive) {
      return res.status(404).json({
        message: 'Recipient not found'
      });
    }

    // Check if user is trying to message themselves
    if (recipient === req.user._id.toString()) {
      return res.status(400).json({
        message: 'Cannot send message to yourself'
      });
    }

    // Create message
    const message = new Message({
      sender: req.user._id,
      recipient,
      content,
      messageType,
      relatedSkill,
      relatedRequest
    });

    await message.save();

    // Populate sender and recipient info
    await message.populate('sender', 'firstName lastName profilePicture');
    await message.populate('recipient', 'firstName lastName profilePicture');

    // Emit socket event for real-time messaging
    const io = req.app.get('io');
    if (io) {
      io.to(recipient).emit('newMessage', {
        message,
        conversationId: message.conversationId
      });
    }

    res.status(201).json({
      message: 'Message sent successfully',
      data: message
    });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      message: 'Failed to send message'
    });
  }
});

// @route   PUT /api/messages/:id/read
// @desc    Mark message as read
// @access  Private
router.put('/:id/read', authenticateToken, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        message: 'Message not found'
      });
    }

    // Only recipient can mark message as read
    if (message.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    if (!message.isRead) {
      await message.markAsRead();
    }

    res.json({
      message: 'Message marked as read'
    });

  } catch (error) {
    console.error('Mark message as read error:', error);
    res.status(500).json({
      message: 'Failed to mark message as read'
    });
  }
});

// @route   PUT /api/messages/conversation/:userId/read
// @desc    Mark entire conversation as read
// @access  Private
router.put('/conversation/:userId/read', authenticateToken, async (req, res) => {
  try {
    // Verify the other user exists
    const otherUser = await User.findById(req.params.userId);
    if (!otherUser) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    const conversationId = [req.user._id.toString(), req.params.userId].sort().join('_');
    
    const result = await Message.markConversationAsRead(conversationId, req.user._id);

    res.json({
      message: 'Conversation marked as read',
      modifiedCount: result.modifiedCount
    });

  } catch (error) {
    console.error('Mark conversation as read error:', error);
    res.status(500).json({
      message: 'Failed to mark conversation as read'
    });
  }
});

// @route   GET /api/messages/unread-count
// @desc    Get total unread messages count
// @access  Private
router.get('/unread-count', authenticateToken, async (req, res) => {
  try {
    const unreadCount = await Message.countDocuments({
      recipient: req.user._id,
      isRead: false
    });

    res.json({
      unreadCount
    });

  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({
      message: 'Failed to get unread count'
    });
  }
});

// @route   DELETE /api/messages/:id
// @desc    Delete a message (sender only)
// @access  Private
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        message: 'Message not found'
      });
    }

    // Only sender can delete message
    if (message.sender.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Check if message was sent within last 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    if (message.createdAt < fiveMinutesAgo) {
      return res.status(400).json({
        message: 'Cannot delete messages older than 5 minutes'
      });
    }

    await Message.findByIdAndDelete(req.params.id);

    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to(message.recipient.toString()).emit('messageDeleted', {
        messageId: req.params.id,
        conversationId: message.conversationId
      });
    }

    res.json({
      message: 'Message deleted successfully'
    });

  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({
      message: 'Failed to delete message'
    });
  }
});

// @route   PUT /api/messages/:id
// @desc    Edit a message (sender only)
// @access  Private
router.put('/:id', authenticateToken, [
  body('content').notEmpty().trim().isLength({ min: 1, max: 2000 })
    .withMessage('Message content must be between 1 and 2000 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { content } = req.body;
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        message: 'Message not found'
      });
    }

    // Only sender can edit message
    if (message.sender.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Check if message was sent within last 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    if (message.createdAt < fiveMinutesAgo) {
      return res.status(400).json({
        message: 'Cannot edit messages older than 5 minutes'
      });
    }

    // Store original content
    message.originalContent = message.content;
    message.content = content;
    message.isEdited = true;
    message.editedAt = new Date();

    await message.save();

    // Populate for response
    await message.populate('sender', 'firstName lastName profilePicture');
    await message.populate('recipient', 'firstName lastName profilePicture');

    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to(message.recipient.toString()).emit('messageEdited', {
        message,
        conversationId: message.conversationId
      });
    }

    res.json({
      message: 'Message updated successfully',
      data: message
    });

  } catch (error) {
    console.error('Edit message error:', error);
    res.status(500).json({
      message: 'Failed to edit message'
    });
  }
});

module.exports = router;

