import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om Oss — Nordic Pulse",
  description: "Lær mer om Nordic Pulse, en uavhengig norsk nyhetskilde.",
};

export default function OmOssPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-headline text-4xl font-bold mb-8 border-l-4 border-np-secondary pl-4">
        Om Oss
      </h1>

      <div className="prose prose-lg max-w-none text-np-text leading-relaxed">
        <p>
          Nordic Pulse er en uavhengig norsk nyhetskilde som ble grunnlagt med
          én klar visjon: å levere grundig, balansert og troverdig journalistikk
          til det norske folk. I en tid med informasjonsoverflod og raske
          nyhetsstrømmer, tror vi på verdien av dyptgående analyser, faktabasert
          rapportering og et mangfold av perspektiver.
        </p>

        <p>
          Vår redaksjon består av erfarne journalister og skribenter med bred
          kompetanse innen politikk, økonomi, teknologi, kultur og sport. Vi
          jobber hver dag for å holde våre lesere informert om de viktigste
          hendelsene i Norge og verden. Vårt mål er å gi deg nyhetene du trenger
          for å forstå samfunnet rundt deg — uten sensasjonalisme, uten
          partiskhet, og alltid med respekt for fakta.
        </p>

        <p>
          Vi er stolte av å være en del av det norske medielandskapet og tar vårt
          ansvar som formidlere av informasjon på alvor. Nordic Pulse er
          forpliktet til presseetiske prinsipper og følger Vær Varsom-plakaten.
          Vi setter våre lesere først og arbeider kontinuerlig for å forbedre
          kvaliteten på vår journalistikk og brukeropplevelsen på våre
          plattformer.
        </p>

        <h2 className="font-headline text-2xl font-bold mt-10 mb-4">Vår redaksjon</h2>
        <p>
          Redaksjonen holder til i Oslo og dekker nyheter fra hele Norge og
          Norden. Vi kombinerer tradisjonell journalistisk håndverk med moderne
          digitale verktøy for å nå ut til våre lesere der de er — på nett,
          mobil og sosiale medier.
        </p>

        <h2 className="font-headline text-2xl font-bold mt-10 mb-4">Kontakt redaksjonen</h2>
        <p>
          Har du tips, tilbakemeldinger eller spørsmål? Vi hører gjerne fra deg.
          Send oss en e-post på{" "}
          <a
            href="mailto:redaksjonen@nordicpulse.no"
            className="text-np-secondary hover:underline"
          >
            redaksjonen@nordicpulse.no
          </a>{" "}
          eller besøk vår{" "}
          <a href="/kontakt" className="text-np-secondary hover:underline">
            kontaktside
          </a>.
        </p>
      </div>
    </main>
  );
}
