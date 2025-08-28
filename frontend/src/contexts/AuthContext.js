import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';

// Initial state
const initialState = {
  user: null,
  loading: true,
  error: null,
  isAuthenticated: false,
};

// Action types
const AuthActionTypes = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',
  REGISTER_START: 'REGISTER_START',
  REGISTER_SUCCESS: 'REGISTER_SUCCESS',
  REGISTER_FAILURE: 'REGISTER_FAILURE',
  LOAD_USER: 'LOAD_USER',
  UPDATE_USER: 'UPDATE_USER',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_LOADING: 'SET_LOADING',
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AuthActionTypes.LOGIN_START:
    case AuthActionTypes.REGISTER_START:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case AuthActionTypes.LOGIN_SUCCESS:
    case AuthActionTypes.REGISTER_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        loading: false,
        error: null,
        isAuthenticated: true,
      };

    case AuthActionTypes.LOGIN_FAILURE:
    case AuthActionTypes.REGISTER_FAILURE:
      return {
        ...state,
        user: null,
        loading: false,
        error: action.payload,
        isAuthenticated: false,
      };

    case AuthActionTypes.LOGOUT:
      return {
        ...state,
        user: null,
        loading: false,
        error: null,
        isAuthenticated: false,
      };

    case AuthActionTypes.LOAD_USER:
      return {
        ...state,
        user: action.payload,
        loading: false,
        isAuthenticated: !!action.payload,
      };

    case AuthActionTypes.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };

    case AuthActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    case AuthActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    default:
      return state;
  }
};

// Create context
const AuthContext = createContext();

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Token management
const TOKEN_KEY = 'skillbridge_token';
const REFRESH_TOKEN_KEY = 'skillbridge_refresh_token';

const setAuthTokens = (accessToken, refreshToken) => {
  if (accessToken) {
    Cookies.set(TOKEN_KEY, accessToken, { expires: 7, secure: process.env.NODE_ENV === 'production' });
    axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
  }
  if (refreshToken) {
    Cookies.set(REFRESH_TOKEN_KEY, refreshToken, { expires: 30, secure: process.env.NODE_ENV === 'production' });
  }
};

const removeAuthTokens = () => {
  Cookies.remove(TOKEN_KEY);
  Cookies.remove(REFRESH_TOKEN_KEY);
  delete axios.defaults.headers.common['Authorization'];
};

const getAuthToken = () => {
  return Cookies.get(TOKEN_KEY);
};

const getRefreshToken = () => {
  return Cookies.get(REFRESH_TOKEN_KEY);
};

// Setup axios interceptors for token refresh
const setupAxiosInterceptors = (dispatch) => {
  let isRefreshing = false;
  let failedQueue = [];

  const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
      if (error) {
        prom.reject(error);
      } else {
        prom.resolve(token);
      }
    });
    
    failedQueue = [];
  };

  axios.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          // If we're already refreshing, queue this request
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then(token => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return axios(originalRequest);
          }).catch(err => {
            return Promise.reject(err);
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        const refreshToken = getRefreshToken();

        if (refreshToken) {
          try {
            const response = await axios.post('/api/auth/refresh', {
              refreshToken,
            });

            const { accessToken } = response.data;
            setAuthTokens(accessToken);
            processQueue(null, accessToken);
            
            originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
            return axios(originalRequest);
          } catch (refreshError) {
            processQueue(refreshError, null);
            dispatch({ type: AuthActionTypes.LOGOUT });
            removeAuthTokens();
            toast.error('Session expired. Please login again.');
            return Promise.reject(refreshError);
          } finally {
            isRefreshing = false;
          }
        } else {
          dispatch({ type: AuthActionTypes.LOGOUT });
          removeAuthTokens();
          return Promise.reject(error);
        }
      }

      return Promise.reject(error);
    }
  );
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state on app load
  useEffect(() => {
    const initializeAuth = async () => {
      const token = getAuthToken();
      
      if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        try {
          const response = await axios.get('/api/auth/me');
          dispatch({
            type: AuthActionTypes.LOAD_USER,
            payload: response.data.user,
          });
        } catch (error) {
          console.error('Failed to load user:', error);
          removeAuthTokens();
          dispatch({
            type: AuthActionTypes.LOAD_USER,
            payload: null,
          });
        }
      } else {
        dispatch({
          type: AuthActionTypes.LOAD_USER,
          payload: null,
        });
      }
    };

    initializeAuth();
    setupAxiosInterceptors(dispatch);
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      dispatch({ type: AuthActionTypes.LOGIN_START });

      const response = await axios.post('/api/auth/login', {
        email,
        password,
      });

      const { user, tokens } = response.data;
      
      setAuthTokens(tokens.accessToken, tokens.refreshToken);
      
      dispatch({
        type: AuthActionTypes.LOGIN_SUCCESS,
        payload: { user },
      });

      toast.success(`Welcome back, ${user.firstName}!`);
      return { success: true, user };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      
      dispatch({
        type: AuthActionTypes.LOGIN_FAILURE,
        payload: errorMessage,
      });

      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      dispatch({ type: AuthActionTypes.REGISTER_START });

      const response = await axios.post('/api/auth/register', userData);

      const { user, tokens } = response.data;
      
      setAuthTokens(tokens.accessToken, tokens.refreshToken);
      
      dispatch({
        type: AuthActionTypes.REGISTER_SUCCESS,
        payload: { user },
      });

      toast.success(`Welcome to SkillBridge, ${user.firstName}!`);
      return { success: true, user };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      
      dispatch({
        type: AuthActionTypes.REGISTER_FAILURE,
        payload: errorMessage,
      });

      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await axios.post('/api/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeAuthTokens();
      dispatch({ type: AuthActionTypes.LOGOUT });
      toast.info('You have been logged out');
    }
  };

  // Update user function
  const updateUser = async (userData) => {
    try {
      const response = await axios.put(`/api/users/${state.user._id}`, userData);
      
      dispatch({
        type: AuthActionTypes.UPDATE_USER,
        payload: response.data.user,
      });

      toast.success('Profile updated successfully');
      return { success: true, user: response.data.user };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Update failed';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => {
    dispatch({ type: AuthActionTypes.CLEAR_ERROR });
  };

  // Check if user has specific role
  const hasRole = (role) => {
    if (!state.user) return false;
    return state.user.userType === role || state.user.userType === 'both';
  };

  // Check if user can perform action
  const canPerformAction = (action, resourceOwnerId) => {
    if (!state.user) return false;
    
    switch (action) {
      case 'edit_profile':
      case 'delete_profile':
        return state.user._id === resourceOwnerId;
      case 'create_skill':
        return hasRole('provider');
      case 'create_request':
        return hasRole('customer');
      default:
        return false;
    }
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    clearError,
    hasRole,
    canPerformAction,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

