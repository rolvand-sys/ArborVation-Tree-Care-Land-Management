import type React from 'react';
import {
  ArrowUpRight,
  Check,
  CloudLightning,
  Disc,
  Landmark,
  Layers,
  Shield,
  Shovel,
  Trees,
  Truck,
  Wheat,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import type { CmsServiceIcon } from '../types/cms';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

const serviceIconMap: Record<CmsServiceIcon, React.ComponentType<{ className?: string }>> = {
  trees: Trees,
  layers: Layers,
  wheat: Wheat,
  disc: Disc,
  shovel: Shovel,
  'cloud-lightning': CloudLightning,
  shield: Shield,
  wrench: Wrench,
  truck: Truck,
  landmark: Landmark,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { language } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.services;

  const handleRequestQuote = (serviceId: string) => {
    onSelectService(serviceId);
    const formEl = document.getElementById('site-visit-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const gridColsClass =
    cms.services.length === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="services" className="bg-[#FAF7EE] py-16 sm:py-22 border-b border-[#DDD4BE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#6B4A31]">
            {sec.kicker[language]}
          </p>
          <h2
            className="font-display font-normal text-3xl sm:text-4xl lg:text-[2.65rem] tracking-normal text-[#1B3B2B] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            {sec.title[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#524B3E] leading-relaxed">
            {sec.subtitle[language]}
          </p>
        </div>

        <div className={`grid ${gridColsClass} gap-6`}>
          {cms.services.map((service) => {
            const Icon = serviceIconMap[service.icon] ?? Trees;
            const title = language === 'es' ? service.titleEs : service.titleEn;
            const summary = language === 'es' ? service.summaryEs : service.summaryEn;
            const highlights = language === 'es' ? service.highlightsEs : service.highlightsEn;

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between bg-[#F6F2E4] border border-[#DDD4BE] hover:border-[#27573D] rounded-xl p-6 sm:p-7 transition-colors duration-150"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#6B4A31] tabular-nums">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#1F3E2D] text-[#EFE8D3] border border-[#27573D]/70 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display font-normal text-xl sm:text-2xl tracking-normal text-[#1B3B2B] leading-snug">
                    {title}
                  </h3>

                  <p className="text-sm text-[#524B3E] leading-relaxed">{summary}</p>

                  {highlights.length > 0 && (
                    <ul className="space-y-2 pt-3 border-t border-[#DDD4BE]">
                      {highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs sm:text-[13px] font-medium text-[#1B3B2B] flex items-center gap-2"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[#27573D] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-6 mt-2">
                  <button
                    type="button"
                    onClick={() => handleRequestQuote(service.id)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#27573D] hover:text-[#6B4A31] transition-colors cursor-pointer"
                  >
                    <span>{sec.requestAction[language]}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
