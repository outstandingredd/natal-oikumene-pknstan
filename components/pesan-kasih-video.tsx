import fs from "node:fs";
import path from "node:path";
import { Play } from "lucide-react";
import { pesanKasihPosterFile, pesanKasihVideoFile } from "@/data/pesan-kasih";

function fileExists(name: string) {
  if (!name) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "videos", name));
  } catch {
    return false;
  }
}

export function PesanKasihVideo() {
  const hasVideo = fileExists(pesanKasihVideoFile);
  const poster = fileExists(pesanKasihPosterFile) ? `/videos/${pesanKasihPosterFile}` : undefined;

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] sm:-inset-6"
        style={{ background: "radial-gradient(closest-side, rgba(232,185,92,.16), transparent 75%)" }}
      />

      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gold-light/30 bg-night shadow-[0_24px_70px_-20px_rgba(0,0,0,.8)]">
        {hasVideo ? (
          <video className="size-full bg-black object-contain" controls playsInline preload="metadata" poster={poster}>
            <source src={`/videos/${pesanKasihVideoFile}`} type="video/mp4" />
            Browser kamu tidak mendukung pemutar video.
          </video>
        ) : (
          <div
            role="img"
            aria-label="Video Pesan Kasih akan segera hadir"
            className="flex size-full flex-col items-center justify-center gap-5 bg-gradient-to-b from-night via-primary/40 to-night"
          >
            <span className="flex size-16 items-center justify-center rounded-full border border-gold-light/50 bg-gold-light/10 text-gold-light shadow-[0_0_40px_-6px_rgba(232,185,92,.5)] sm:size-20">
              <Play className="ml-1 size-7 fill-current sm:size-9" aria-hidden="true" />
            </span>
            <p className="font-serif text-xl tracking-[0.35em] text-paper sm:text-3xl">COMING SOON</p>
          </div>
        )}
      </div>
    </div>
  );
}