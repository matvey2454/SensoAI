import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { YOUTUBE_EMBED_ID } from "@/data/site-config";
import type { TranslationDictionary } from "@/data/translations";

type VideoSectionProps = {
  t: TranslationDictionary["video"];
};

export function VideoSection({ t }: VideoSectionProps) {
  return (
    <section id="video" className="section-shell pb-20 md:pb-24" aria-labelledby="video-heading">
      <Reveal>
        <SectionTitle
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          titleId="video-heading"
        />
      </Reveal>

      <Reveal className="mt-10">
        <div className="video-wrap surface-card p-2">
          <div className="aspect-video overflow-hidden rounded-[1.15rem]">
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_EMBED_ID}`}
              title={t.iframeTitle}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
