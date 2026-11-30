"use client";

import { useActionState } from "react";
import { login } from "../actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-6 grid gap-4">
      <label className="grid gap-1.5">
        <span className="font-semibold">Email</span>
        <input
          type="email"
          name="email"
          autoComplete="username"
          required
          autoFocus
          className="rounded-xl border-2 border-ink/10 px-4 py-3 focus:border-wine focus:outline-none"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "login-error" : undefined}
        />
      </label>
      <label className="grid gap-1.5">
        <span className="font-semibold">Password</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="rounded-xl border-2 border-ink/10 px-4 py-3 focus:border-wine focus:outline-none"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "login-error" : undefined}
        />
      </label>
      {error && (
        <p id="login-error" role="alert" className="font-medium text-[#b42318]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-ink-2 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
