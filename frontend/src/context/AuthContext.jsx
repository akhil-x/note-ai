import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";
import { api, session, unwrap } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const restoreSession = useCallback(async () => {
    if (!session.getAccess() && !session.getRefresh()) {
      setLoading(false);
      return;
    }

    try {
      const result = unwrap(await api.me());
      setUser(result.user || result);
    } catch {
      session.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const login = async (credentials) => {
    const result = unwrap(await api.login(credentials));
    const currentUser = result.user || result;
    setUser(currentUser);
    return currentUser;
  };

  const register = async (details) => {
    const result = unwrap(await api.register(details));
    const currentUser = result.user || result;
    setUser(currentUser);
    return currentUser;
  };

  const logout = async () => {
    try {
      await api.logout();
    } finally {
      session.clear();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
