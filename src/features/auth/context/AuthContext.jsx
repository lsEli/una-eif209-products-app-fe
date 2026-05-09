import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest } from "../services/authService.js";
import { clearStoredToken, getStoredToken, saveToken } from "../utils/storage.js";
import { getRolesFromToken, getUsernameFromToken, isTokenExpired } from "../utils/jwtUtils.js";

const AuthContext = createContext(null);

function buildAuthState(token) {
  if (!token || isTokenExpired(token)) {
    return {
      token: null,
      username: null,
      roles: [],
      isAuthenticated: false
    };
  }

  return {
    token,
    username: getUsernameFromToken(token),
    roles: getRolesFromToken(token),
    isAuthenticated: true
  };
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(() => buildAuthState(getStoredToken()));

  useEffect(() => {
    if (!authState.token) {
      clearStoredToken();
    }
  }, [authState.token]);

  const login = useCallback(async ({ username, password, rememberMe }) => {
    const response = await loginRequest({ username, password });
    saveToken(response.token, rememberMe);
    setAuthState(buildAuthState(response.token));
    return response;
  }, []);

  const logout = useCallback(() => {
    clearStoredToken();
    setAuthState(buildAuthState(null));
  }, []);

  const hasRole = useCallback(
    (role) => authState.roles.includes(role),
    [authState.roles]
  );

  const isAdmin = useMemo(() => hasRole("ROLE_ADMIN"), [hasRole]);

  const value = useMemo(
    () => ({
      ...authState,
      login,
      logout,
      hasRole,
      isAdmin
    }),
    [authState, login, logout, hasRole, isAdmin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }

  return context;
}
