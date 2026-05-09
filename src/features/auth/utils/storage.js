const TOKEN_KEY = "products-app-token";
const STORAGE_MODE_KEY = "products-app-storage-mode";

export function saveToken(token, rememberMe) {
  const preferredStorage = rememberMe ? localStorage : sessionStorage;
  const otherStorage = rememberMe ? sessionStorage : localStorage;

  preferredStorage.setItem(TOKEN_KEY, token);
  otherStorage.removeItem(TOKEN_KEY);
  localStorage.setItem(STORAGE_MODE_KEY, rememberMe ? "local" : "session");
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(STORAGE_MODE_KEY);
}
