"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  AuthShell,
  OrDivider,
  SocialButtons,
} from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", photo: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  function validate() {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email))
      e.email = "Enter a valid email address.";
    if (f.photo) {
      try {
        new URL(f.photo);
      } catch {
        e.photo = "Photo URL must be a valid link.";
      }
    }
    if (f.password.length < 6)
      e.password = "Password must be at least 6 characters.";
    else if (!/[A-Z]/.test(f.password))
      e.password = "Password must include an uppercase letter.";
    else if (!/[a-z]/.test(f.password))
      e.password = "Password must include a lowercase letter.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    const { error } = await authClient.signUp.email({
      name: f.name.trim(),
      email: f.email,
      password: f.password,
      image: f.photo || undefined,
    });
    setBusy(false);
    if (error) return void toast.error(error.message ?? "Registration failed.");
    toast.success("Account created. Please log in.");
    router.push("/login");
  }

  const field = (
    id: keyof typeof f,
    label: string,
    type = "text",
    ac?: string,
  ) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        autoComplete={ac}
        value={f[id]}
        onChange={set(id)}
        aria-invalid={!!errors[id]}
      />
      {errors[id] && (
        <p role="alert" className="text-sm text-destructive">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <AuthShell
      title="Create your account"
      subtitle="Book studios or list your own space."
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {field("name", "Name", "text", "name")}
        {field("email", "Email", "email", "email")}
        {field("photo", "Photo URL (optional)", "url")}
        {field("password", "Password", "password", "new-password")}
        <p className="text-xs text-muted-foreground">
          At least 6 characters, with one uppercase and one lowercase letter.
        </p>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" />} Register
        </Button>
      </form>
      <OrDivider />
      <SocialButtons next="/" />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link
          href="/login"
          className="font-medium text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
