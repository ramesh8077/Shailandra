import { SectionBoundary } from "../cms/PublicCMS";
import { useSection } from "../cms/contentContext";
import { useState } from "react";
import PageHero from "../components/PageHero";
import { PostList } from "../cms/PublicCMS";
import HighlightedAwards from "../components/HighlightedAwards";
import sapnoKoAbsarClipping from "../assets/sapno ko absar .jpeg";
import howCanUniversitiesClipping from "../assets/how can Universities.jpeg";
import navabharatVyavsayikClipping from "../assets/media/navabharat-vyavsayik-shiksha-oct-2026.jpg";
import hansIndiaGenZClipping from "../assets/media/hans-india-gen-z-nov-2026.jpg";
import hansIndiaStudentsNeedClipping from "../assets/media/hans-india-what-students-need-oct-2026.jpg";
import aerDec2026Page1 from "../assets/media/asia-education-review-dec-2026-p1.webp";
import aerDec2026Page2 from "../assets/media/asia-education-review-dec-2026-p2.webp";
import aerDec2026Page3 from "../assets/media/asia-education-review-dec-2026-p3.webp";
export default function MediaPage() {
  const cms = useSection("Mediapage");
  const pressTimesNow = cms("f23");
  const pressAajTak = cms("f22");
  const pressIndiaToday = cms("f21");
  const pressNdtv = cms("f20");
  const pressZee = cms("f19");
  const galleryClassroom = cms("f18");
  const galleryMentor = cms("f17");
  const galleryHospital = cms("f16");
  const gallerySports = cms("f15");
  const galleryUniversity = cms("f14");
  const galleryFounded = cms("f13");
  const galleryAddress = cms("f12");
  const galleryImages = cms("f11");
  const bioPhoto = cms("f10");
  const quoteBooksImage = cms("f9");
  const factRecognitions = cms("f8");
  const factSports = cms("f7");
  const factHospital = cms("f6");
  const factUniversity = cms("f5");
  const factSchools = cms("f4");
  const factInstitutions = cms("f3");
  const factFounded = cms("f2");
  const heroBanner = cms("f1");
  const factSheet = [{
    title: cms("f24"),
    text: cms("f25"),
    image: factFounded
  }, {
    title: cms("f26"),
    text: cms("f27"),
    image: factInstitutions
  }, {
    title: cms("f28"),
    text: cms("f29"),
    image: factSchools
  }, {
    title: cms("f30"),
    text: cms("f31"),
    image: factUniversity
  }, {
    title: cms("f32"),
    text: cms("f33"),
    image: factHospital
  }, {
    title: cms("f34"),
    text: cms("f35"),
    image: factSports
  }, {
    title: cms("f36"),
    text: cms("f37"),
    image: factRecognitions
  }];
  const topics = [cms("f38"), cms("f39"), cms("f40"), cms("f41"), cms("f42"), cms("f43"), cms("f44"), cms("f45")];
  const bio = {
    English: cms("f46"),
    Hindi: cms("f47")
  };
  const pressLogos = [{
    name: cms("f48"),
    image: pressZee
  }, {
    name: cms("f49"),
    image: pressNdtv
  }, {
    name: cms("f50"),
    image: pressIndiaToday
  }, {
    name: cms("f51"),
    image: pressAajTak
  }, {
    name: cms("f52"),
    image: pressTimesNow
  }];
  const totalGalleryPages = 6;
  const gallery = [{
    image: galleryImages,
    alt: cms("f53")
  }, {
    image: galleryAddress,
    alt: cms("f54")
  }, {
    image: galleryFounded,
    alt: cms("f55")
  }, {
    image: galleryUniversity,
    alt: cms("f56")
  }, {
    image: gallerySports,
    alt: cms("f57")
  }, {
    image: galleryHospital,
    alt: cms("f58")
  }, {
    image: galleryMentor,
    alt: cms("f59")
  }, {
    image: galleryClassroom,
    alt: cms("f60")
  }];
  const [activeLang, setActiveLang] = useState("English");
  const [galleryPage, setGalleryPage] = useState(1);
  const heroTitle = "Media centre";
  return <SectionBoundary name="Mediapage"><div className="media-page-headings">
      <PageHero title={heroTitle} image={heroBanner} />

      {/* Press logos directly after the banner */}
      <section className="press-logos-top mx-auto max-w-6xl px-6 pb-16">
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Previous" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-300 text-gray-500 hover:border-[#ff6422] hover:text-[#ff6422]">
            <span aria-hidden="true">&lsaquo;</span>
          </button>
          <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-5">
            {pressLogos.map(({ name, image }) => <div key={name} className="grid h-20 place-items-center rounded-md border border-gray-200 px-4">
                <img src={image} alt={name} className="max-h-12 max-w-full object-contain" />
              </div>)}
          </div>
          <button type="button" aria-label="Next" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-300 text-gray-500 hover:border-[#ff6422] hover:text-[#ff6422]">
            <span aria-hidden="true">&rsaquo;</span>
          </button>
        </div>
      </section>

      <PostList
        type="news"
        category="Digital Spotlight"
        title="In the digital spotlight"
        limit={9}
        layout="grid"
        outbound
        searchable={false}
        fallbackItems={[
          {
            id: 'media-et-education-decade-old-curriculum',
            type: 'news',
            category: 'Digital Spotlight',
            title: '"A Decade-old Curriculum Cannot Prepare Students for Tomorrow\'s Economy": Chancellor, Pratap University',
            excerpt: 'Shailendra Bhadauria speaks with ET Education on modernising curricula to match the pace of technological and economic change.',
            sourceUrl: 'https://education.economictimes.indiatimes.com/news/higher-education/a-decade-old-curriculum-cannot-prepare-students-for-tomorrows-economy-chancellor-pratap-university/136720402',
            publication: 'ET Education (The Economic Times)',
            date: '15 Dec 2026'
          },
          {
            id: 'media-educationworld-work-integrated-learning',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Rethinking Higher Education: Should India Adopt Work-Integrated Learning Models?',
            excerpt: 'An opinion piece exploring how work-integrated learning models can strengthen student readiness and employability in India.',
            sourceUrl: 'https://educationworld.in/rethinking-higher-education-should-india-adopt-work-integrated-learning-models/',
            publication: 'EducationWorld',
            date: '14 Dec 2026'
          },
          {
            id: 'media-aer-asia-global-destination-online',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Can Asia Become a Global Destination for Higher Education & Research?',
            excerpt: 'Shailendra Bhadauria discusses research excellence, NEP 2020, global collaborations and Asia\'s rising role in higher education.',
            sourceUrl: 'https://www.asiaeducationreview.com/viewpoint/can-asia-become-a-global-destination-for-higher-education-and-research-nwid-6675.html',
            publication: 'Asia Education Review',
            date: '02 Dec 2026',
            socialLinks: [
              { label: 'Instagram', url: 'https://www.instagram.com/p/DgeZzXbNoNr/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==' },
              { label: 'Facebook', url: 'https://www.facebook.com/share/p/1KQAyKdkDr/' },
              { label: 'LinkedIn', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7534127599254499329' },
              { label: 'X', url: 'https://x.com/asia_edu_review/status/2128363702630187401?a=k3sHUR34OZKx1sJiT6s&s=20' }
            ]
          },
          {
            id: 'media-bw-wellbeing-emotional-wellbeing',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Beyond Academic Excellence: Emotional Wellbeing',
            excerpt: 'A perspective on why campuses must nurture emotional resilience and mental wellbeing alongside academic achievement.',
            sourceUrl: 'https://www.bwwellbeingworld.com/article/beyond-academic-excellence-emotional-wellbeing-635753',
            publication: 'Business World (BW Wellbeing World)',
            date: '30 Nov 2026'
          },
          {
            id: 'media-news18-hindi-career-guidance',
            type: 'news',
            category: 'Digital Spotlight',
            title: '12वीं के बाद गलत कोर्स चुनकर बर्बाद होगी जिंदगी, सालों-साल नहीं मिलेगी नौकरी',
            excerpt: 'कॉलेज में दाखिले से पहले करियर गाइडेंस क्यों जरूरी है और सही डिग्री व कॉलेज चुनने के महत्व पर विचार।',
            sourceUrl: 'https://hindi.news18.com/news/career/education-career-guidance-before-college-admission-why-choosing-wrong-college-degree-cost-career-11014641.html',
            publication: 'News18 Hindi',
            date: '26 Nov 2026'
          },
          {
            id: 'media-education-edge-global-interdisciplinary',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'The Future of Indian Higher Education Lies in Interdisciplinary Learning: Why Students Must Study Beyond Their Chosen Specialisation',
            excerpt: 'Why multidisciplinary exposure prepares graduates to adapt to evolving industries and complex real-world problems.',
            sourceUrl: 'https://educationedgeglobal.in/the-future-of-indian-higher-education-lies-in-interdisciplinary-learning-why-students-must-study-beyond-their-chosen-specialisation/',
            publication: 'Education Edge Global',
            date: '23 Nov 2026'
          },
          {
            id: 'media-hans-india-gen-z-personalised',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Why Gen Z needs personalised flexible & experience-led higher education',
            excerpt: 'Shailendra Bhadauria examines how flexible learning, practical assignments and mentorship prepare Gen Z for changing careers.',
            sourceUrl: 'https://www.thehansindia.com/amp/hans/young-hans/why-gen-z-needs-personalised-flexible-experience-led-higher-education-1142484',
            publication: 'The Hans India',
            date: '16 Nov 2026'
          },
          {
            id: 'media-aer-childrens-day-2026',
            type: 'news',
            category: 'Digital Spotlight',
            title: "Children's Day 2026: Beyond Celebrations, Towards a Better Future",
            excerpt: 'Reflecting on meaningful educational commitments needed to shape confident, future-ready children.',
            sourceUrl: 'https://www.asiaeducationreview.com/article/children-s-day-2026-beyond-celebrations-towards-a-better-future-nwid-6619.html',
            publication: 'Asia Education Review',
            date: '14 Nov 2026'
          },
          {
            id: 'media-et-education-beyond-placements',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Beyond placements: Are we measuring student success the right way?',
            excerpt: 'Redefining student success in higher education beyond first job placements to include long-term capability and growth.',
            sourceUrl: 'https://education.economictimes.indiatimes.com/news/higher-education/beyond-placements-are-we-measuring-student-success-the-right-way/135758118',
            publication: 'ET Education (The Economic Times)',
            date: '12 Nov 2026'
          },
          {
            id: 'media-hans-india-higher-education',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'What students need from higher education today?',
            excerpt: 'A perspective on combining academic learning with practical experience, adaptability and real-world skills.',
            sourceUrl: 'https://www.thehansindia.com/hans/young-hans/what-students-need-from-higher-education-today-1133104',
            publication: 'The Hans India',
            date: '17 Oct 2026'
          },
          {
            id: 'media-navabharat-vyavsayik-shiksha-online',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'व्यावसायिक शिक्षा में मप्र देश में अग्रणी पढ़ाई के साथ कौशल विकास में रचा इतिहास',
            excerpt: 'राष्ट्रीय शिक्षा नीति 2020 के तहत व्यावसायिक शिक्षा और कौशल विकास के प्रभाव पर नवभारत की रिपोर्ट।',
            sourceUrl: 'https://navabharat.com/?p=581894',
            publication: 'Navabharat Online',
            date: '14 Oct 2026'
          },
          {
            id: 'media-et-education-youth-empowerment',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'How Can Universities Become Platforms for Youth Empowerment, Entrepreneurship and Nation Building?',
            excerpt: 'Exploring how higher education institutions can build innovation cultures, startup cells and responsible leadership.',
            sourceUrl: 'https://education.economictimes.indiatimes.com/news/higher-education/how-can-universities-become-platforms-for-youth-empowerment-entrepreneurship-and-nation-building/133998847',
            publication: 'ET Education',
            date: '10 Sep 2026'
          },
          {
            id: 'media-bw-education-job-creators',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Universities Must Create Job Creators',
            excerpt: 'Why higher education must move beyond job-seeking mindsets to foster entrepreneurship and venture building.',
            sourceUrl: 'https://www.bweducation.com/article/universities-must-create-job-creators-623091',
            publication: 'BW Education',
            date: '10 Sep 2026'
          },
          {
            id: 'media-zee-news-employability-gap',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'India produces millions of graduates every year, so why are employers still struggling to hire?',
            excerpt: 'Examining the gap between academic degrees and industry-ready skills across Indian higher education.',
            sourceUrl: 'https://zeenews.india.com/education/india-produces-millions-of-graduates-every-year-so-why-are-employers-still-struggling-to-hire-3067275.html',
            publication: 'Zee News',
            date: '19 Aug 2026'
          },
          {
            id: 'media-ht-gen-z-viksit-bharat',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Preparing Gen Z for the Viksit Bharat mission',
            excerpt: 'Shailendra Bhadauria writes about helping young people build flexible careers and contribute to India’s development.',
            sourceUrl: 'https://www.hindustantimes.com/ht-insight/governance/preparing-gen-z-for-the-viksit-bharat-mission-101788696841544.html',
            publication: 'Hindustan Times'
          },
          {
            id: 'media-toi-campus-isolation-wards',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Kanpur: Educationist offers campuses for setting up isolation wards',
            excerpt: 'A Times of India report on Maharana Pratap Group offering campus space and facilities during the COVID-19 response.',
            sourceUrl: 'https://timesofindia.indiatimes.com/city/kanpur/educationist-offers-campuses-for-setting-up-isolation-wards/amp_articleshow/74764515.cms',
            publication: 'The Times of India'
          },
          {
            id: 'media-business-standard-kanpur-university',
            type: 'news',
            category: 'Digital Spotlight',
            title: 'Kanpur set to get first pvt varsity',
            excerpt: 'Business Standard reported on the Maharana Pratap Group’s university plans and expansion in Uttar Pradesh.',
            sourceUrl: 'https://www.business-standard.com/article/economy-policy/kanpur-set-to-get-first-pvt-varsity-109052200030_1.html',
            publication: 'Business Standard'
          }
        ]}
        emptyMessage="No digital news coverage has been added yet."
      />
      <PostList
        type="news"
        category="Print Spotlight"
        title="In the print spotlight"
        limit={6}
        layout="grid"
        imageLightbox
        searchable={false}
        fallbackItems={[
          {
            id: 'print-aer-asia-global-destination',
            type: 'news',
            category: 'Print Spotlight',
            title: 'Can Asia Become a Global Destination for Higher Education & Research?',
            excerpt: 'Asia Education Review Magazine · Issue: December, 2026 · Page No. 14–16',
            alt: 'Asia Education Review Magazine December 2026 Pages 14-16: Can Asia Become a Global Destination for Higher Education & Research?',
            cover: aerDec2026Page1,
            pages: [aerDec2026Page1, aerDec2026Page2, aerDec2026Page3],
            pdfUrl: `${import.meta.env.BASE_URL}media/asia-education-review-december-2026.pdf`
          },
          {
            id: 'print-grihshobha-sapno-ko-avsar',
            type: 'news',
            category: 'Print Spotlight',
            title: 'सपनों को अवसर देने और भविष्य संवारने का संकल्प',
            excerpt: 'Grihshobha Magazine · Edition: December, 2026 · Page No. 63',
            alt: 'Grihshobha Magazine December 2026 Page 63 clipping: सपनों को अवसर देने और भविष्य संवारने का संकल्प',
            cover: sapnoKoAbsarClipping
          },
          {
            id: 'print-hans-india-gen-z-personalised',
            type: 'news',
            category: 'Print Spotlight',
            title: 'Why Gen Z needs personalised flexible & experience-led higher education',
            excerpt: 'The Hans India Newspaper · Issue: 16th November, 2026 · Page No. 09',
            alt: 'The Hans India Newspaper clipping (16 November 2026, Page 09): Why Gen Z needs personalised flexible & experience-led higher education',
            cover: hansIndiaGenZClipping
          },
          {
            id: 'print-hans-india-what-students-need',
            type: 'news',
            category: 'Print Spotlight',
            title: 'What students need from higher education today?',
            excerpt: 'The Hans India Newspaper (Young Hans) · Date: 17th October, 2026 · Page No. 09',
            alt: 'The Hans India Newspaper Young Hans clipping (17 October 2026, Page 09): What students need from higher education today?',
            cover: hansIndiaStudentsNeedClipping
          },
          {
            id: 'print-navabharat-vyavsayik-shiksha-mp',
            type: 'news',
            category: 'Print Spotlight',
            title: 'व्यावसायिक शिक्षा में मध्यप्रदेश देश में अग्रणी',
            excerpt: 'Navabharat Newspaper · Edition: 14th October, 2026 · Page No. 12',
            alt: 'Navabharat Newspaper clipping (14 October 2026, Page 12): व्यावसायिक शिक्षा में मध्यप्रदेश देश में अग्रणी',
            cover: navabharatVyavsayikClipping
          },
          {
            id: 'print-business-guardian-universities-youth-empowerment',
            type: 'news',
            category: 'Print Spotlight',
            title: 'The Business Guardian Newspaper',
            excerpt: 'How Can Universities Become Platforms for Youth Empowerment, Entrepreneurship and Nation-Building?',
            alt: 'The Business Guardian Newspaper clipping: How Can Universities Become Platforms for Youth Empowerment, Entrepreneurship and Nation-Building?',
            cover: howCanUniversitiesClipping
          }
        ]}
        emptyMessage="No newspaper clippings have been added yet. Upload print coverage under Print Spotlight in the CMS."
      />

      {/* Fact Sheet */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8 max-w-4xl">
          <h2 className="mb-3 text-2xl font-bold leading-tight text-[#ff6422] sm:text-3xl">{cms("f62")}</h2>
          {(cms("f72") || cms("f73")) && <div className="max-w-4xl">
            {cms("f72") && <h3 className="mb-1 text-sm font-bold leading-6 text-gray-900">{cms("f72")}</h3>}
            {cms("f73") && <p className="whitespace-pre-line text-sm leading-[1.6] text-gray-900 sm:text-base">{cms("f73")}</p>}
          </div>}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {factSheet.map(fact => <div key={fact.title} className="rounded-md bg-gray-50 p-4">
              <img src={fact.image} alt={fact.title} className="mb-4 aspect-[3/2] w-full rounded-md bg-slate-100 object-cover" />
              <p className="mb-1 font-bold text-gray-900">{fact.title}</p>
              <p className="text-sm leading-relaxed text-gray-600"><HighlightedAwards text={fact.text} /></p>
            </div>)}
        </div>
      </section>

      {/* Quotable Thoughts */}
      <section className="bg-[#ff6422] py-12">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-white">{cms("f63")}</h2>
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto_1fr_auto]">
            <p className="text-lg font-semibold leading-relaxed text-white">
              <span aria-hidden="true" className="mr-1 text-3xl">&ldquo;</span>{cms("f64")}<span aria-hidden="true" className="ml-1 text-3xl">&rdquo;</span>
            </p>
            <div className="hidden h-full w-px self-stretch bg-white/40 md:block" />
            <p className="text-lg font-semibold leading-relaxed text-white">
              <span aria-hidden="true" className="mr-1 text-3xl">&ldquo;</span>{cms("f65")}<span aria-hidden="true" className="ml-1 text-3xl">&rdquo;</span>
            </p>
            <div className="justify-self-center">
              <img src={quoteBooksImage} alt={cms("f66")} className="h-24 w-auto rounded-md object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Topics */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-extrabold text-[#ff6422]">{cms("f67")}</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {topics.map(topic => <span key={topic} className="flex items-center gap-3 rounded-full bg-orange-100 px-5 py-3 text-sm font-semibold text-gray-800">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#ff6422]">
                •
              </span>
              {topic}
            </span>)}
        </div>
      </section>

      {/* Bio */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid gap-10 md:grid-cols-[280px_1fr]">
          <div>
            <img src={bioPhoto} alt={cms("f68")} className="mx-auto block aspect-square w-full max-w-[280px] rounded-md object-cover" />
          </div>
          <div>
            <div className="mb-4 flex gap-6 border-b border-gray-200">
              {Object.keys(bio).map(lang => <button key={lang} type="button" onClick={() => setActiveLang(lang)} className={`border-b-2 pb-3 text-sm font-semibold transition ${activeLang === lang ? "border-[#ff6422] text-[#ff6422]" : "border-transparent text-gray-400 hover:text-gray-600"}`}>
                  {lang}
                </button>)}
            </div>
            <p className="leading-relaxed text-gray-700"><HighlightedAwards text={bio[activeLang]} /></p>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h2 className="mb-8 text-center text-3xl font-extrabold text-[#ff6422]">{cms("f69")}</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {gallery.map(item => <img key={item.alt} src={item.image} alt={item.alt} className="aspect-square w-full rounded-md bg-slate-100 object-contain" />)}
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button type="button" onClick={() => setGalleryPage(p => Math.max(1, p - 1))} disabled={galleryPage === 1} aria-label="Previous page" className="text-[#ff6422] disabled:text-gray-300">
            ‹
          </button>
          {Array.from({
            length: totalGalleryPages
          }, (_, i) => i + 1).map(page => <button key={page} type="button" onClick={() => setGalleryPage(page)} className={`text-sm font-semibold ${galleryPage === page ? "text-[#ff6422]" : "text-gray-400 hover:text-[#ff6422]"}`}>
              {page}
            </button>)}
          <button type="button" onClick={() => setGalleryPage(p => Math.min(totalGalleryPages, p + 1))} disabled={galleryPage === totalGalleryPages} aria-label="Next page" className="text-[#ff6422] disabled:text-gray-300">
            ›
          </button>
        </div>
      </section>

      {/* Press logos */}
      <section className="hidden">
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Previous" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-300 text-gray-500 hover:border-[#ff6422] hover:text-[#ff6422]">
            ‹
          </button>
          <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-5">
            {pressLogos.map(({
              name,
              image
            }) => <div key={name} className="grid h-20 place-items-center rounded-md border border-gray-200 px-4">
                <img src={image} alt={name} className="max-h-12 max-w-full object-contain" />
              </div>)}
          </div>
          <button type="button" aria-label="Next" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-300 text-gray-500 hover:border-[#ff6422] hover:text-[#ff6422]">
            ›
          </button>
        </div>
      </section>

    </div></SectionBoundary>;
}
