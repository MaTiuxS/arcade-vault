"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { clearStoredUser, getStoredUser, setStoredUser, type SessionUser } from "./session";

type SessionContextValue = {
  user: SessionUser | null;
  login: (user: SessionUser) => void;
  logout: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const login = (u: SessionUser) => {
    setStoredUser(u);
    setUser(u);
  };

  const logout = () => {
    clearStoredUser();
    setUser(null);
  };

  return (
    <SessionContext.Provider value={{ user, login, logout }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
