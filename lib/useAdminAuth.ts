"use client";

import { useEffect, useState } from "react";

const AUTH_KEY = "brosispku_admin_auth";
const ADMIN_PIN = "654321";

export function useAdminAuth() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    setAuthed(window.localStorage.getItem(AUTH_KEY) === "true");
  }, []);

  function login(pin: string): boolean {
    if (pin === ADMIN_PIN) {
      window.localStorage.setItem(AUTH_KEY, "true");
      setAuthed(true);
      return true;
    }
    return false;
  }

  function logout() {
    window.localStorage.removeItem(AUTH_KEY);
    setAuthed(false);
  }

  return { authed, login, logout, ADMIN_PIN };
}
