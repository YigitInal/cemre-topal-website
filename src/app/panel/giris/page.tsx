import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Giriş" };

export default function LoginPage() {
  return (
    <div className="wrap flex justify-center py-20 md:py-28">
      <div className="flex w-full max-w-[400px] flex-col gap-8">
        <div className="flex flex-col gap-3">
          <span className="label">Yönetim paneli</span>
          <h1 className="heading text-[36px]">Giriş yapın</h1>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
