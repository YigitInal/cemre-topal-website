"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "../actions";

const field =
  "w-full border border-line bg-white px-4 py-3 text-base text-navy outline-none transition-colors focus:border-navy";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    signIn,
    {},
  );
  return (
    <form
      action={action}
      className="flex flex-col gap-5 border-t border-navy pt-8"
    >
      <label className="flex flex-col gap-2 text-[13px] text-subtle">
        E-posta
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          className={field}
        />
      </label>
      <label className="flex flex-col gap-2 text-[13px] text-subtle">
        Şifre
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={field}
        />
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-[#9b2c2c]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn self-start disabled:opacity-60"
      >
        {pending ? "Giriş yapılıyor…" : "Giriş yap"}
      </button>
    </form>
  );
}
