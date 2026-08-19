const AUTH_SESSION_KEY = "learnnexus_auth";

export const hasAuthSession = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(AUTH_SESSION_KEY) === "true";
};

export const setAuthSession = (): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH_SESSION_KEY, "true");
};

export const clearAuthSession = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_SESSION_KEY);
};
