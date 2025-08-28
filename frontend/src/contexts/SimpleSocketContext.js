import React, { createContext, useContext, useState } from 'react';

// Create context
const SocketContext = createContext();

// Custom hook to use socket context
export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

// Simple Socket Provider Component (Mock for deployment)
export const SocketProvider = ({ children }) => {
  const [isConnected] = useState(false);
  const [onlineUsers] = useState(new Set());
  const [unreadMessages] = useState(0);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'message',
      title: 'Welcome to SkillBridge!',
      message: 'Your account has been created successfully.',
      read: false,
      timestamp: new Date(),
      sender: { name: 'System' }
    },
    {
      id: '2',
      type: 'work_update',
      title: 'New Project Available',
      message: 'A new React development project has been posted that matches your skills.',
      read: false,
      timestamp: new Date(Date.now() - 3600000),
      sender: { name: 'SkillBridge' }
    },
    {
      id: '3',
      type: 'system',
      title: 'Platform Update',
      message: 'We have improved our notification system for better user experience.',
      read: true,
      timestamp: new Date(Date.now() - 86400000),
      sender: { name: 'System' }
    }
  ]);

  // Mock functions
  const sendMessage = () => {
    console.log('Mock: Message sent');
  };

  const joinRoom = () => {
    console.log('Mock: Joined room');
  };

  const leaveRoom = () => {
    console.log('Mock: Left room');
  };

  const markMessageAsRead = () => {
    console.log('Mock: Message marked as read');
  };

  const getUnreadNotificationsCount = () => {
    return notifications.filter(n => !n.read).length;
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const value = {
    isConnected,
    onlineUsers,
    unreadMessages,
    notifications,
    sendMessage,
    joinRoom,
    leaveRoom,
    markMessageAsRead,
    getUnreadNotificationsCount,
    markNotificationAsRead,
    clearNotifications,
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketProvider;
