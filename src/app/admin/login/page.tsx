import { Logo } from "@/components/Logo";
import { getBrand } from "@/lib/brand";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  const brand = await getBrand();
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-sm rounded-[24px] bg-white p-8">
        <Logo image={brand.logo} className="h-9 w-auto" priority />
        <h1 className="headline mt-6 text-3xl">Admin</h1>
        <p className="mt-2 text-muted">Sign in to edit the website.</p>
        <LoginForm />
      </div>
    </div>
  );
}
