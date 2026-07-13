import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personvernpolicy — Nordic Pulse",
  description: "Les om hvordan Nordic Pulse behandler dine personopplysninger.",
};

export default function PersonvernPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-headline text-4xl font-bold mb-8 border-l-4 border-np-secondary pl-4">
        Personvernpolicy
      </h1>

      <div className="prose prose-lg max-w-none text-np-text leading-relaxed">
        <p className="text-np-muted italic mb-8">
          Sist oppdatert: 1. januar 2025
        </p>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">1. Innledning</h2>
        <p>
          Nordic Pulse Media AS (&quot;vi&quot;, &quot;oss&quot;, &quot;vår&quot;) er
          behandlingsansvarlig for personopplysninger som samles inn gjennom
          våre tjenester. Vi er forpliktet til å beskytte ditt personvern og
          behandler alle personopplysninger i samsvar med gjeldende
          personvernlovgivning, herunder EUs personvernforordning (GDPR) og
          den norske personopplysningsloven.
        </p>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">2. Hvilke opplysninger vi samler inn</h2>
        <p>Vi kan samle inn følgende typer personopplysninger:</p>
        <ul>
          <li>
            <strong>Kontoinformasjon:</strong> Navn, e-postadresse og passord
            når du oppretter en konto.
          </li>
          <li>
            <strong>Kontaktinformasjon:</strong> Navn, e-post og meldingsinnhold
            når du kontakter oss via kontaktskjemaet.
          </li>
          <li>
            <strong>Bruksdata:</strong> Informasjon om hvordan du bruker
            nettstedet, inkludert sidevisninger, lesemønstre og
            enhetsinformasjon.
          </li>
          <li>
            <strong>Informasjonskapsler:</strong> Tekniske data som lagres i
            nettleseren din for å sikre funksjonalitet og forbedre
            brukeropplevelsen.
          </li>
        </ul>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">3. Formål med behandlingen</h2>
        <p>Vi bruker personopplysningene dine til følgende formål:</p>
        <ul>
          <li>Levere og forbedre våre tjenester</li>
          <li>Administrere din brukerkonto</li>
          <li>Svare på henvendelser og gi kundeservice</li>
          <li>Analysere bruksmønstre for å forbedre innhold og funksjonalitet</li>
          <li>Oppfylle rettslige forpliktelser</li>
        </ul>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">4. Rettslig grunnlag</h2>
        <p>
          Behandlingen av personopplysninger er basert på følgende rettslige
          grunnlag i henhold til GDPR:
        </p>
        <ul>
          <li>
            <strong>Samtykke:</strong> Når du oppretter en konto eller sender
            oss en henvendelse.
          </li>
          <li>
            <strong>Berettiget interesse:</strong> For analyse og forbedring av
            våre tjenester.
          </li>
          <li>
            <strong>Rettslig forpliktelse:</strong> Når vi er pålagt å behandle
            opplysninger etter lov.
          </li>
        </ul>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">5. Deling av opplysninger</h2>
        <p>
          Vi selger aldri dine personopplysninger til tredjeparter. Vi kan dele
          opplysninger med:
        </p>
        <ul>
          <li>Tjenesteleverandører som hjelper oss med drift av nettstedet</li>
          <li>Myndigheter dersom vi er rettslig forpliktet til det</li>
        </ul>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">6. Dine rettigheter</h2>
        <p>Du har følgende rettigheter i henhold til personvernlovgivningen:</p>
        <ul>
          <li>Rett til innsyn i dine personopplysninger</li>
          <li>Rett til retting av uriktige opplysninger</li>
          <li>Rett til sletting av dine opplysninger</li>
          <li>Rett til å begrense behandlingen</li>
          <li>Rett til dataportabilitet</li>
          <li>Rett til å trekke tilbake samtykke</li>
        </ul>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">7. Lagring og sikkerhet</h2>
        <p>
          Vi lagrer personopplysninger bare så lenge det er nødvendig for å
          oppfylle formålet med behandlingen. Vi bruker tekniske og
          organisatoriske tiltak for å beskytte dine opplysninger mot uautorisert
          tilgang, endring, utlevering eller sletting.
        </p>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">8. Informasjonskapsler</h2>
        <p>
          Nettstedet vårt bruker informasjonskapsler (cookies) for å sikre
          grunnleggende funksjonalitet, som innlogging og sesjonsbehandling.
          Du kan administrere informasjonskapsler gjennom innstillingene i
          nettleseren din.
        </p>

        <h2 className="font-headline text-2xl font-bold mt-8 mb-4">9. Kontakt</h2>
        <p>
          Hvis du har spørsmål om vår behandling av personopplysninger, kan du
          kontakte oss på:
        </p>
        <ul>
          <li>
            E-post:{" "}
            <a
              href="mailto:personvern@nordicpulse.no"
              className="text-np-secondary hover:underline"
            >
              personvern@nordicpulse.no
            </a>
          </li>
          <li>Adresse: Nordic Pulse Media AS, Akersgata 55, 0180 Oslo</li>
        </ul>
        <p>
          Du har også rett til å klage til Datatilsynet dersom du mener at vi
          ikke behandler dine personopplysninger i samsvar med regelverket.
        </p>
      </div>
    </main>
  );
}
