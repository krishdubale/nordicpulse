"use client";

import { useState } from "react";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export default function KontaktPage() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-headline text-4xl font-bold mb-8 border-l-4 border-np-secondary pl-4">
        Kontakt Oss
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact info */}
        <div>
          <h2 className="font-headline text-xl font-bold mb-4">Redaksjonen</h2>
          <div className="flex flex-col gap-4 text-np-text">
            <div>
              <h3 className="font-semibold text-sm text-np-muted mb-1">E-post</h3>
              <a
                href="mailto:redaksjonen@nordicpulse.no"
                className="text-np-secondary hover:underline"
              >
                redaksjonen@nordicpulse.no
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-np-muted mb-1">Telefon</h3>
              <p>+47 22 00 00 00</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-np-muted mb-1">Adresse</h3>
              <p>Nordic Pulse Media AS</p>
              <p>Akersgata 55</p>
              <p>0180 Oslo, Norge</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-50 border border-gray-200">
            <h3 className="font-headline text-lg font-bold mb-2">Tips oss</h3>
            <p className="text-sm text-np-muted leading-relaxed">
              Har du et nyhetstips? Send det til{" "}
              <a
                href="mailto:tips@nordicpulse.no"
                className="text-np-secondary hover:underline"
              >
                tips@nordicpulse.no
              </a>
              . Alle henvendelser behandles konfidensielt.
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div>
          <h2 className="font-headline text-xl font-bold mb-4">Send oss en melding</h2>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-8 text-center">
              <p className="font-bold text-lg mb-2">Takk for din henvendelse!</p>
              <p className="text-sm">Vi vil svare deg så raskt som mulig.</p>
            </div>
          ) : (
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
                  placeholder="Ditt navn"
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
                <label htmlFor="message" className="block text-np-text mb-2 font-semibold text-sm">
                  Melding
                </label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  rows={6}
                  className="w-full bg-white border border-gray-300 p-3 text-np-text outline-none focus:border-np-secondary transition-colors resize-vertical"
                  placeholder="Skriv din melding her..."
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-np-primary text-white font-bold py-3 text-sm hover:bg-np-secondary transition-colors"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
