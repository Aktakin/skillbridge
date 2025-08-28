import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Badge,
  useScrollTrigger,
  Slide,
  alpha,
  InputBase,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
  Divider,
} from '@mui/material';
import {
  Search as SearchIcon,
  Menu as MenuIcon,
  Home,
  Work,
  Assignment,
  Message,
  AccountCircle,
  Notifications,
  Dashboard,
  ExitToApp,
  Settings,
} from '@mui/icons-material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import ThemeToggle from '../common/ThemeToggle';
import { useAuth } from '../../contexts/MockAuthContext';
import { useAdmin } from '../../contexts/AdminContext';
import { useSocket } from '../../contexts/SimpleSocketContext';

// Hide AppBar on scroll down
function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const { unreadMessages, getUnreadNotificationsCount } = useSocket();
  const { canAccessAdmin } = useAdmin();

  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationsAnchorEl, setNotificationsAnchorEl] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationsOpen = (event) => {
    setNotificationsAnchorEl(event.currentTarget);
  };

  const handleNotificationsClose = () => {
    setNotificationsAnchorEl(null);
  };

  const handleLogout = async () => {
    await logout();
    handleProfileMenuClose();
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue('');
    }
  };

  const isActivePage = (path) => {
    return location.pathname === path;
  };

  // Navigation items
  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Top-Rated', path: '/browse', icon: Work },
    { label: 'Skills', path: '/skills', icon: Work },
    { label: 'Requests', path: '/requests', icon: Assignment },
  ];

  const profileMenuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: Dashboard },
    { label: 'Client Dashboard', path: '/client/dashboard', icon: Assignment },
    { label: 'Provider Dashboard', path: '/provider/dashboard', icon: Work },
    { label: 'Profile', path: `/profile/${user?._id}`, icon: AccountCircle },
    { label: 'Messages', path: '/messages', icon: Message },
    { label: 'Help & Support', path: '/support', icon: Settings },
    ...(canAccessAdmin() ? [{ label: 'Admin Panel', path: '/admin', icon: Settings }] : []),
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  // Mobile drawer content
  const mobileDrawerContent = (
    <Box sx={{ width: 250 }} role="presentation">
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
          SkillBridge
        </Typography>
      </Box>
      
      <List>
        {navItems.map((item) => (
          <ListItem 
            button 
            key={item.label}
            component={Link}
            to={item.path}
            onClick={() => setMobileDrawerOpen(false)}
            sx={{
              backgroundColor: isActivePage(item.path) 
                ? alpha(theme.palette.primary.main, 0.1) 
                : 'transparent',
            }}
          >
            <ListItemIcon>
              <item.icon color={isActivePage(item.path) ? 'primary' : 'inherit'} />
            </ListItemIcon>
            <ListItemText 
              primary={item.label}
              sx={{
                color: isActivePage(item.path) 
                  ? theme.palette.primary.main 
                  : 'inherit',
              }}
            />
          </ListItem>
        ))}
        
        {isAuthenticated && (
          <>
            <Box sx={{ borderTop: 1, borderColor: 'divider', mt: 1, pt: 1 }}>
              {profileMenuItems.map((item) => (
                <ListItem 
                  button 
                  key={item.label}
                  component={Link}
                  to={item.path}
                  onClick={() => setMobileDrawerOpen(false)}
                >
                  <ListItemIcon>
                    <item.icon />
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItem>
              ))}
              
              <ListItem>
                <ThemeToggle variant="switch" />
              </ListItem>
              
              <ListItem button onClick={handleLogout}>
                <ListItemIcon>
                  <ExitToApp />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItem>
            </Box>
          </>
        )}
        
        {!isAuthenticated && (
          <Box sx={{ borderTop: 1, borderColor: 'divider', mt: 1, pt: 1 }}>
            <ListItem>
              <ThemeToggle variant="switch" />
            </ListItem>
            <ListItem 
              button 
              component={Link} 
              to="/login"
              onClick={() => setMobileDrawerOpen(false)}
            >
              <ListItemText primary="Login" />
            </ListItem>
            <ListItem 
              button 
              component={Link} 
              to="/register"
              onClick={() => setMobileDrawerOpen(false)}
            >
              <ListItemText primary="Sign Up" />
            </ListItem>
          </Box>
        )}
      </List>
    </Box>
  );

  return (
    <>
      <HideOnScroll>
        <AppBar 
          position="fixed" 
          elevation={0}
          sx={{
            backgroundColor: 'background.paper',
            color: 'text.primary',
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
            {/* Mobile menu button */}
            {isMobile && (
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={() => setMobileDrawerOpen(true)}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}

            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Typography
                variant="h6"
                component={Link}
                to="/"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textDecoration: 'none',
                  mr: 4,
                }}
              >
                SkillBridge
              </Typography>
            </motion.div>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 1, mr: 4 }}>
                {navItems.map((item) => (
                  <Button
                    key={item.label}
                    component={Link}
                    to={item.path}
                    color={isActivePage(item.path) ? 'primary' : 'inherit'}
                    sx={{
                      fontWeight: isActivePage(item.path) ? 600 : 400,
                      borderRadius: 2,
                      px: 2,
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Search Bar */}
            {!isMobile && (
              <Box
                component="form"
                onSubmit={handleSearchSubmit}
                sx={{
                  position: 'relative',
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.common.black, 0.05),
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.common.black, 0.08),
                  },
                  marginRight: 2,
                  marginLeft: 2,
                  width: '100%',
                  maxWidth: 400,
                }}
              >
                <Box
                  sx={{
                    padding: theme.spacing(0, 2),
                    height: '100%',
                    position: 'absolute',
                    pointerEvents: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SearchIcon />
                </Box>
                <InputBase
                  placeholder="Search skills, services..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  sx={{
                    color: 'inherit',
                    width: '100%',
                    '& .MuiInputBase-input': {
                      padding: theme.spacing(1, 1, 1, 0),
                      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
                      transition: theme.transitions.create('width'),
                    },
                  }}
                />
              </Box>
            )}

            <Box sx={{ flexGrow: 1 }} />

            {/* Auth Section */}
            {isAuthenticated ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {/* Theme Toggle */}
                <ThemeToggle variant="icon" />

                {/* Notifications */}
                <IconButton
                  color="inherit"
                  onClick={handleNotificationsOpen}
                >
                  <Badge badgeContent={getUnreadNotificationsCount()} color="error">
                    <Notifications />
                  </Badge>
                </IconButton>

                {/* Messages */}
                <IconButton
                  color="inherit"
                  component={Link}
                  to="/messages"
                >
                  <Badge badgeContent={unreadMessages} color="error">
                    <Message />
                  </Badge>
                </IconButton>

                {/* Profile */}
                <IconButton
                  onClick={handleProfileMenuOpen}
                  sx={{ p: 0, ml: 1 }}
                >
                  <Avatar
                    src={user?.profilePicture}
                    alt={user?.firstName}
                    sx={{ width: 32, height: 32 }}
                  >
                    {user?.firstName?.[0]}
                  </Avatar>
                </IconButton>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <ThemeToggle variant="icon" />
                <Button
                  component={Link}
                  to="/login"
                  color="inherit"
                  sx={{ fontWeight: 500 }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  sx={{ fontWeight: 600 }}
                >
                  Sign Up
                </Button>
              </Box>
            )}
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        onClick={handleProfileMenuClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
            mt: 1.5,
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {profileMenuItems.map((item) => (
          <MenuItem
            key={item.label}
            component={Link}
            to={item.path}
            sx={{ gap: 1 }}
          >
            <item.icon fontSize="small" />
            {item.label}
          </MenuItem>
        ))}
        
        <MenuItem onClick={handleLogout} sx={{ gap: 1 }}>
          <ExitToApp fontSize="small" />
          Logout
        </MenuItem>
      </Menu>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationsAnchorEl}
        open={Boolean(notificationsAnchorEl)}
        onClose={handleNotificationsClose}
        PaperProps={{
          sx: { width: 320, maxHeight: 400 }
        }}
      >
        <MenuItem disabled>
          <Typography variant="subtitle2">Notifications</Typography>
        </MenuItem>
        {/* Recent notification items would go here */}
        <MenuItem>
          <Typography variant="body2" color="text.secondary">
            No new notifications
          </Typography>
        </MenuItem>
        <Divider />
        <MenuItem 
          component={Link} 
          to="/notifications"
          onClick={handleNotificationsClose}
        >
          <Typography variant="body2" color="primary">
            View All Notifications
          </Typography>
        </MenuItem>
      </Menu>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
      >
        {mobileDrawerContent}
      </Drawer>

      {/* Spacer for fixed AppBar */}
      <Toolbar />
    </>
  );
};

export default Navbar;
