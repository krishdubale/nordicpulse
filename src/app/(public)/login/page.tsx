"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.ok) {
      router.push("/");
      router.refresh();
    } else {
      setError("Feil e-post eller passord.");
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-20">
      <div className="bg-np-card p-10 border border-gray-200 max-w-md w-full shadow-sm">
        <h1 className="font-headline text-3xl font-bold text-np-primary mb-2 text-center">
          Logg inn
        </h1>
        <p className="text-center text-np-muted mb-8 border-b border-gray-200 pb-4">
          Logg inn på din konto
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label htmlFor="email" className="block text-np-text mb-2 font-semibold text-sm">
              E-post
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-gray-300 p-3 text-np-text outline-none focus:border-np-secondary transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-np-primary text-white font-bold py-3 text-sm hover:bg-np-secondary transition-colors disabled:opacity-50"
          >
            {loading ? "Logger inn..." : "Logg inn"}
          </button>
        </form>

        <p className="text-center text-sm text-np-muted mt-6">
          Har du ikke en konto?{" "}
          <Link href="/register" className="text-np-secondary hover:underline font-semibold">
            Registrer deg
          </Link>
        </p>
      </div>
    </div>
  );
}
