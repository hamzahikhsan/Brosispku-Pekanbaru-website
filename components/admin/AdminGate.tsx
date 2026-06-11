"use client";

import { useState } from "react";
import { useAdminAuth } from "@/lib/useAdminAuth";

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const { authed, login, ADMIN_PIN } = useAdminAuth();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  if (authed === null) return null;

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!login(pin)) setError(true);
          }}
          className="card flex w-full max-w-sm flex-col gap-4 p-6"
        >
          <div>
            <h1 className="text-h3-card text-ink-900">Admin BroSisPKU</h1>
            <p className="mt-1 text-caption text-ink-500">Masukkan PIN untuk mengakses dashboard prototype.</p>
          </div>
          <input
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setError(false);
            }}
            placeholder="PIN"
            className="input-field"
            autoFocus
          />
          {error && <p className="text-caption text-red-600">PIN salah. Coba lagi.</p>}
          <button type="submit" className="btn-primary justify-center">
            Masuk
          </button>
          <p className="text-caption text-ink-400">Demo PIN: {ADMIN_PIN}</p>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}
