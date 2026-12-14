import { SectionBoundary } from "../cms/PublicCMS";
import { useSection } from "../cms/contentContext";
import { Link, useLocation } from "react-router-dom";
export default function Hero() {
  const cms = useSection("Hero");
  const { pathname } = useLocation();
  const HeroBg = cms("f1");
  const roles = [{
    label: cms("f3"),
    path: cms("f4"),
    active: pathname === "/journey"
  }, {
    label: cms("f7"),
    path: "/nation-building",
    active: pathname === "/nation-building"
  }];
  return <SectionBoundary name="Hero"><section id="home" className="relative overflow-hidden bg-white">
      {/* Subtle inline background on phone (< 768px) */}
      <img src={HeroBg} alt="" aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-none object-contain object-right-bottom opacity-20 md:hidden" />
      {/* Crisp right-column hero image on tablet (768px-1023px) and full-height hero image on desktop (1024px+) */}
      <div className="pointer-events-none absolute inset-y-0 left-[48%] right-0 hidden overflow-hidden md:block lg:left-0">
        <img src={HeroBg} alt={cms("f13")} className="h-full w-full object-cover object-[78%_bottom] lg:ml-auto lg:w-auto lg:max-w-none lg:object-contain lg:object-right-bottom" />
      </div>

      <div className="page-wrap relative z-10 md:min-h-[440px] lg:min-h-[490px] xl:min-h-[540px]">
        {/* Text content */}
        <div className="flex max-w-full flex-col justify-center py-8 sm:py-10 md:min-h-[440px] md:max-w-[46%] lg:min-h-[490px] lg:max-w-[46%] lg:py-12 xl:min-h-[540px] xl:max-w-[48%] xl:py-14">
          <div className="max-w-[650px]">
            {/* Hindi heading */}
            <h1 className="font-hindi text-[28px] font-black leading-[1.18] tracking-[-0.025em] text-black  sm:text-[34px] lg:text-[40px] xl:text-[42px]">
              <span className="block">{cms("f9")}</span>

              <span className="block">{cms("f10")}</span>

              <span className="block">{cms("f11")}</span>
            </h1>

            {cms("f14") && <h2 className="mt-5 text-xl font-extrabold leading-tight text-[#f05d25] sm:text-2xl">
              {cms("f14")}
            </h2>}

            {/* English text */}
            <p className="mt-6 max-w-[490px] text-[15px] font-medium italic leading-[1.55] text-[#17364d] sm:text-base lg:text-[17px]">{cms("f12")}</p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {cms("f15") && <Link to={cms("f16")} className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#ff6422] px-5 py-2.5 text-xs font-bold text-[#ff6422] capitalize transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff6422] hover:text-white sm:px-6 sm:text-sm">
                {cms("f15")}
              </Link>}
              {roles.map(role => role.active ? <span key={role.label} aria-current="page" aria-disabled="true" className="inline-flex min-h-10 cursor-not-allowed items-center justify-center rounded-full border border-[#ff6422] bg-[#ff6422] px-5 py-2.5 text-xs font-bold text-white opacity-75 shadow-inner sm:px-6 sm:text-sm">
                  {role.label}
                </span> : <Link key={role.label} to={role.path} className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#17364d] bg-white/75 px-5 py-2.5 text-xs font-bold text-[#17364d] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff6422] hover:text-[#ff6422] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6422] sm:px-6 sm:text-sm">
                  {role.label}<span aria-hidden="true" className="ml-2">↗</span>
                </Link>)}
            </div>
          </div>
        </div>

      </div>
    </section></SectionBoundary>;
}
