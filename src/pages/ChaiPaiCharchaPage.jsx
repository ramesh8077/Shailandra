import { SectionBoundary } from "../cms/PublicCMS";
import { useSection } from "../cms/contentContext";
import PageHero from "../components/PageHero";
import { FaInstagram, FaYoutube } from "react-icons/fa6";
export default function ChaiPeCharchaPage() {
  const cms = useSection("ChaiPaiCharchaPage");
  const heroBanner = cms("f2");
  const seasonImage = cms("f1");
  const episodes = [{
    videoId: "txFvX39Yg2E",
    title: "Episode 1: विकसित भारत 2047 आख़िर है क्या?",
    link: "https://www.youtube.com/shorts/txFvX39Yg2E"
  }, {
    videoId: "66B3SkxGOwo",
    title: "Episode 2: 2047 ही क्यों? 2040 क्यों नहीं?",
    link: "https://www.youtube.com/shorts/66B3SkxGOwo"
  }, {
    videoId: "IBjqYx8MWyE",
    title: "Episode 3: सप्त धारा - विकास की सात धाराएँ",
    link: "https://www.youtube.com/shorts/IBjqYx8MWyE"
  }, {
    videoId: "YfTIPwmrKlM",
    title: "Episode 4: आर्थिक विकास का असली पैमाना",
    link: "https://www.youtube.com/shorts/YfTIPwmrKlM"
  }, {
    videoId: "wWRPXlSRwZA",
    title: "Episode 5: विकास की रफ़्तार और निरंतरता",
    link: "https://www.youtube.com/shorts/wWRPXlSRwZA"
  }, {
    videoId: "-bUB62rpV20",
    title: "Episode 7: टमाटर खेत में 5, शहर में 50 - कौन खा रहा है?",
    link: "https://www.youtube.com/shorts/-bUB62rpV20"
  }];
  return <SectionBoundary name="ChaiPaiCharchaPage"><>
      <PageHero title="Coffee Pe Charcha 2047" image={heroBanner} />

      {/* Intro */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-lg italic font-semibold leading-relaxed text-gray-900">Some of my best conversations about India's future have happened over coffee, not in boardrooms.</p>
            <p className="mb-6 leading-relaxed text-gray-600">Coffee Pe Charcha started as an attempt to bring that same informality, real conversation, real disagreement, and real curiosity to a wider audience.</p>

            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#ff6422]">
                <span className="text-white">▶</span>
              </div>
              <div>
                <p className="font-bold text-[#ff6422]">{cms("f35")}</p>
                <p className="text-gray-800">{cms("f36")}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a href={cms("f37")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#ff6422] hover:text-[#ff6422]">
                    <FaYoutube aria-hidden="true" className="text-red-600" />{cms("f38")}</a>
                  <a href={cms("f39")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#ff6422] hover:text-[#ff6422]">
                    <FaInstagram aria-hidden="true" className="text-[#c13584]" />{cms("f40")}</a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <img src={seasonImage} alt="Coffee Pe Charcha 2047 Season 1" className="block h-auto w-full rounded-md object-contain" />
          </div>
        </div>
      </section>

      {/* Coffee Pe Charcha YouTube series */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h2 className="mb-3 text-center text-3xl font-extrabold text-[#ff6422]">Coffee Pe Charcha</h2>
        <p className="mb-8 text-center text-sm leading-6 text-gray-600">A YouTube series on the ideas and questions shaping India’s future. Watch the latest episodes below.</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map(episode => <article key={episode.videoId} className="flex flex-col overflow-hidden rounded-xl bg-[#ff6422] text-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${episode.videoId}`}
                  title={episode.title}
                  loading="lazy"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="flex min-h-20 flex-1 items-center justify-between gap-3 px-5 py-4">
                <span className="font-semibold leading-snug">{episode.title}</span>
                <a href={episode.link} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${episode.title} on YouTube`} className="shrink-0 rounded-full p-1.5 text-white transition hover:bg-white/15">
                  <FaYoutube aria-hidden="true" className="text-xl" />
                </a>
              </div>
            </article>)}
        </div>
      </section>

      {/* Have a question for a future episode? */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid gap-8 rounded-md border border-gray-200 bg-gray-50 p-6 sm:p-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#ff6422]">{cms("f46")}</h2>
            <p className="leading-relaxed text-gray-700">{cms("f47")}</p>
          </div>
          <div className="flex items-center sm:justify-end">
            <a href="#contact" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#ff6422] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e95318]">
              {cms("f52")}
            </a>
          </div>
        </div>
      </section>
    </></SectionBoundary>;
}
