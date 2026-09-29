import Cookies from 'js-cookie';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useMemo, useReducer } from 'react';

import AuthApiEndpoints from 'src/services/auth/api';
import { useGetProfileData } from 'src/services/auth/queries';
import { AuthContext } from './auth-context';
import { setSession } from './utils';

// ----------------------------------------------------------------------

const storedUser =
  typeof window !== 'undefined' && localStorage.getItem('user')
    ? (() => {
        try {
          return JSON.parse(localStorage.getItem('user'));
        } catch {
          return null;
        }
      })()
    : null;

const initialState = {
  user: storedUser,
  loading: true,
};

const reducer = (state, action) => {
  if (action.type === 'INITIAL') {
    return {
      loading: false,
      user: action.payload.user,
    };
  }
  if (action.type === 'LOGIN' || action.type === 'REGISTER') {
    return {
      ...state,
      user: action.payload.user || state.user,
    };
  }
  if (action.type === 'UPDATE_USER') {
    return {
      ...state,
      user: {
        ...state.user,
        ...action.payload.user,
      },
    };
  }
  if (action.type === 'LOGOUT') {
    return {
      ...state,
      user: null,
    };
  }
  return state;
};

// ----------------------------------------------------------------------

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const profileData = useGetProfileData();

  const access_token = Cookies.get('access_token') || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  useEffect(() => {
    if (profileData?.data) {
      const profileUser = profileData.data?.data || profileData.data?.user || profileData.data;

      if (profileUser && typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(profileUser));
      }

      dispatch({
        type: 'INITIAL',
        payload: {
          user: profileUser || null,
        },
      });
    } else if (!access_token) {
      dispatch({
        type: 'INITIAL',
        payload: {
          user: null,
        },
      });
    }
  }, [profileData?.data, access_token]);

  // LOGIN
  const login = useCallback(async (email, password) => {
    const data = { email, password };
    const response = await AuthApiEndpoints.login(data);

    const token = response?.data?.token || response?.token;
    const userData = response?.data?.user || response?.data;

    if (token) {
      localStorage.setItem('token', token);
      Cookies.set('access_token', token);
      setSession(token);
    }

    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
    }

    dispatch({
      type: 'LOGIN',
      payload: {
        user: userData,
      },
    });

    return response;
  }, []);

  // REGISTER
  const register = useCallback(async (name, email, phone, password) => {
    const data = { name, email, phone, password };
    const response = await AuthApiEndpoints.register(data);

    const token = response?.data?.token || response?.token;
    const userData = response?.data?.user || response?.data;

    if (token) {
      localStorage.setItem('token', token);
      Cookies.set('access_token', token);
      setSession(token);
    }

    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
    }

    dispatch({
      type: 'REGISTER',
      payload: {
        user: userData,
      },
    });

    return response;
  }, []);

  // UPDATE USER DATA (in local state)
  const updateUserData = useCallback((updatedUser) => {
    if (updatedUser) {
      localStorage.setItem('user', JSON.stringify(updatedUser));
      dispatch({
        type: 'UPDATE_USER',
        payload: {
          user: updatedUser,
        },
      });
    }
  }, []);

  // LOGOUT
  const logout = useCallback(async () => {
    setSession(null);
    Cookies.remove('access_token');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch({
      type: 'LOGOUT',
    });
  }, []);

  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';
  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user,
      method: 'jwt',
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
      login,
      register,
      updateUserData,
      logout,
    }),
    [login, register, updateUserData, logout, state.user, status]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};
