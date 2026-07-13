"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const [form, setForm] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const updateField = (field: keyof RegisterFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passordene samsvarer ikke.");
      return;
    }

    if (form.password.length < 6) {
      setError("Passordet må være minst 6 tegn.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      if (res.ok) {
        router.push("/login");
      } else {
        const data = await res.json() as { error?: string };
        setError(data.error || "Noe gikk galt. Prøv igjen.");
      }
    } catch {
      setError("Noe gikk galt. Prøv igjen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-20">
      <div className="bg-np-card p-10 border border-gray-200 max-w-md w-full shadow-sm">
        <h1 className="font-headline text-3xl font-bold text-np-primary mb-2 text-center">
          Registrer deg
        </h1>
        <p className="text-center text-np-muted mb-8 border-b border-gray-200 pb-4">
          Opprett en ny konto
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label htmlFor="name" className="block text-np-text mb-2 font-semibold text-sm">
              Navn
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full bg-white border border-gray-300 p-3 text-np-text outline-none focus:border-np-secondary transition-colors"
              placeholder="Ola Nordmann"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-np-text mb-2 font-semibold text-sm">
              E-post
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="w-full bg-white border border-gray-300 p-3 text-np-text outline-none focus:border-np-secondary transition-colors"
              placeholder="din@epost.no"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-np-text mb-2 font-semibold text-sm">
              Passord
            </label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => updateField("password", e.target.value)}
              className="w-full bg-white border border-gray-300 p-3 text-np-text outline-none focus:border-np-secondary transition-colors"
              placeholder="Minst 6 tegn"
              required
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-np-text mb-2 font-semibold text-sm">
              Bekreft passord
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              className="w-full bg-white border border-gray-300 p-3 text-np-text outline-none focus:border-np-secondary transition-colors"
              placeholder="Gjenta passordet"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-np-primary text-white font-bold py-3 text-sm hover:bg-np-secondary transition-colors disabled:opacity-50"
          >
            {loading ? "Registrerer..." : "Registrer deg"}
          </button>
        </form>

        <p className="text-center text-sm text-np-muted mt-6">
          Har du allerede en konto?{" "}
          <Link href="/login" className="text-np-secondary hover:underline font-semibold">
            Logg inn
          </Link>
        </p>
      </div>
    </div>
  );
}
