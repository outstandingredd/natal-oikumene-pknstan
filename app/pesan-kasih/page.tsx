import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PesanKasihVideo } from "@/components/pesan-kasih-video";
import { pesanKasihText } from "@/data/pesan-kasih";

export const metadata: Metadata = { title: "Pesan Kasih" };

export default function Page() {
  return (
    <Container className="py-14 text-center sm:py-20">
      <div data-reveal>
        <p className="eyebrow">{pesanKasihText.eyebrow}</p>
        <h1 className="section-title">{pesanKasihText.title}</h1>
        <p className="mx-auto mt-4 max-w-[56ch] text-lg leading-relaxed text-paper/75">
          {pesanKasihText.lead}
        </p>
      </div>

      <div data-reveal className="mt-10 sm:mt-14">
        <PesanKasihVideo/>
      </div>
    </Container>
  );
}