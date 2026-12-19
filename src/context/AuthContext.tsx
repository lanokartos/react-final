import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from 'react';
import type { AuthUser } from '../types/shop';
import { USERS } from '../data/users';

interface AuthState {
  user: AuthUser | null;
  error: string | null;
}

type AuthAction =
  | { type: 'LOGIN_SUCCESS'; payload: AuthUser }
  | { type: 'LOGIN_ERROR'; payload: string }
  | { type: 'LOGOUT' };

interface AuthContextValue {
  user: AuthUser | null;
  error: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AUTH_STORAGE_KEY = 'auth_user';

function getInitialAuthState(): AuthState {
  try {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved) as AuthUser;
      return { user: parsed, error: null };
    }
    return { user: null, error: null };
  } catch {
    return { user: null, error: null };
  }
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { user: action.payload, error: null };
    case 'LOGIN_ERROR':
      return { user: null, error: action.payload };
    case 'LOGOUT':
      return { user: null, error: null };
    default:
      return state;
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    authReducer,
    undefined,
    getInitialAuthState,
  );
  useEffect(() => {
    if (state.user !== null) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state.user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [state.user]);

  function login(email: string, password: string): boolean {
    const foundUser = USERS.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );
    if (!foundUser) {
      dispatch({ type: 'LOGIN_ERROR', payload: 'Invalid email or password' });
      return false;
    } else {
      const safeUser: AuthUser = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
      };
      dispatch({ type: 'LOGIN_SUCCESS', payload: safeUser });
      return true;
    }
  }

  function logout() {
    dispatch({ type: 'LOGOUT' });
  }

  return (
    <AuthContext.Provider
      value={{ user: state.user, error: state.error, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
