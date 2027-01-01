import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import {
  AV_FACEBOOK_URL,
  AV_GOOGLE_PROFILE_URL,
  AV_INSTAGRAM_URL,
} from '../data/defaultCms';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  selectedServiceId: string | null;
}

export function HeroSection({ selectedServiceId }: HeroSectionProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const heroCopy = cms.sections.hero;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [acreage, setAcreage] = useState(t.hero.acreageOptions[1] ?? t.hero.acreageOptions[0]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeServiceLabel = useMemo(() => {
    if (!selectedServiceId) return null;
    const found = cms.services.find((s) => s.id === selectedServiceId);
    if (!found) return null;
    return language === 'es' ? found.titleEs : found.titleEn;
  }, [selectedServiceId, cms.services, language]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');
    if (!name.trim() || digitsOnly.length < 7 || !location.trim()) {
      setErrorMsg(t.hero.validationError);
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const seoH2 =
    language === 'es'
      ? 'Tala con Grúa, Destoconado y Limpieza de Terrenos en Green Cove Springs, Orange Park, Ponte Vedra y Jacksonville, FL'
      : 'Crane Tree Removal, Stump Grinding & Forestry Mulching in Green Cove Springs, Orange Park, Ponte Vedra & St. Augustine';

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#7BA87F]/35 bg-[#142B1F] text-[#FAF7EE]"
    >
      {/* Background Hero Field Image */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {biz.heroImageUrl && (
          <img
            src={resolveAssetUrl(biz.heroImageUrl)}
            alt={`${biz.businessName} — ${biz.primaryKeyword[language]}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-48"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0E2016]/96 via-[#142B1F]/86 to-[#27573D]/52"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-18 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: High-Impact Bowlby One Display H1, Local SEO H2 & Brand Trust */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Clean Trust Metadata Strip (No 3.8 rating, verified profile links only) */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs font-semibold text-[#FAF7EE]">
              <span className="inline-flex items-center gap-1.5 text-[#EFE8D3]">
                <ShieldCheck className="w-4 h-4 text-[#7BA87F] shrink-0" aria-hidden="true" />
                <span>{heroCopy.licensedLabel[language]}</span>
              </span>
              <span className="text-[#EFE8D3]/30" aria-hidden="true">
                |
              </span>
              <span className="text-[#B9D3B8]">{heroCopy.spanishBadge[language]}</span>
              <span className="text-[#EFE8D3]/30" aria-hidden="true">
                |
              </span>
              <div className="inline-flex items-center gap-2.5">
                <a
                  href={AV_GOOGLE_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7EE]/90 hover:text-[#EFE8D3] underline-offset-4 hover:underline transition-colors"
                >
                  Google Business
                </a>
                <span className="text-[#EFE8D3]/30" aria-hidden="true">
                  ·
                </span>
                <a
                  href={AV_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7EE]/90 hover:text-[#EFE8D3] underline-offset-4 hover:underline transition-colors"
                >
                  Facebook
                </a>
                <span className="text-[#EFE8D3]/30" aria-hidden="true">
                  ·
                </span>
                <a
                  href={AV_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7EE]/90 hover:text-[#EFE8D3] underline-offset-4 hover:underline transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>

            {/* Balanced Bowlby One Display H1 (Mixed Case) + Local SEO H2 */}
            <div className="space-y-3.5">
              <h1
                className="font-display font-normal tracking-normal leading-[1.08] text-[#FAF7EE] drop-shadow-md text-[clamp(1.85rem,3.5vw,3rem)] [text-wrap:balance]"
              >
                {biz.primaryKeyword[language]}
              </h1>
              <h2 className="font-display font-normal text-sm sm:text-[1.05rem] tracking-normal text-[#EFE8D3] leading-snug max-w-2xl">
                {seoH2}
              </h2>
              <p className="text-sm sm:text-[0.95rem] text-[#FAF7EE]/88 max-w-2xl leading-relaxed font-normal">
                {heroCopy.subheadline[language]}
              </p>
            </div>

            {/* Primary CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 bg-[#FAF7EE] hover:bg-[#EFE8D3] border border-[#EFE8D3] text-[#142B1F] font-display font-normal text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors duration-150 shadow-lg whitespace-nowrap"
              >
                <span>{heroCopy.ctaEstimate[language]}</span>
                <ArrowRight className="w-4 h-4 text-[#27573D] shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#schedule"
                className="inline-flex items-center gap-2 bg-[#27573D] hover:bg-[#1C422E] border border-[#7BA87F]/55 text-[#FAF7EE] font-display font-normal text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 shadow-md whitespace-nowrap"
              >
                <CalendarDays
                  className="w-4 h-4 text-[#EFE8D3] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.nav.schedule}</span>
              </a>

              {hasPhone ? (
                <a
                  href={biz.phoneHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openCallModal();
                  }}
                  className="inline-flex items-center gap-2 border border-[#EFE8D3]/45 bg-[#1F3E2D]/90 hover:bg-[#6B4A31] text-[#FAF7EE] font-display font-normal text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <PhoneCall
                    className="w-4 h-4 text-[#EFE8D3] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {heroCopy.ctaCall[language]} ·{' '}
                    <span className="font-mono tabular-nums">{biz.phone}</span>
                  </span>
                </a>
              ) : (
                <a
                  href={AV_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#EFE8D3]/45 bg-[#1F3E2D]/90 hover:bg-[#6B4A31] text-[#FAF7EE] font-display font-normal text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare
                    className="w-4 h-4 text-[#EFE8D3] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Facebook</span>
                </a>
              )}
            </div>

            {/* Service Coverage Bar */}
            <div className="pt-4 border-t border-[#EFE8D3]/20 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#FAF7EE]/90">
              <MapPin className="w-4 h-4 text-[#B9D3B8] shrink-0" aria-hidden="true" />
              <span className="font-display font-normal text-[#EFE8D3]">
                {heroCopy.serviceAreaPrefix[language]}:
              </span>
              <span>{biz.serviceArea}</span>
            </div>
          </div>

          {/* Right Column: Immediate Quote Request Card */}
          <div id="site-visit-form" className="lg:col-span-5">
            <div className="bg-[#1F3E2D]/95 backdrop-blur-md border border-[#EFE8D3]/30 rounded-xl p-6 sm:p-7 shadow-2xl">
              {submitted ? (
                <div className="space-y-4 py-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#27573D] text-[#EFE8D3]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-normal text-2xl sm:text-3xl text-[#FAF7EE]">
                    {t.hero.successTitle}
                  </h3>
                  <p className="text-sm text-[#FAF7EE]/90 leading-relaxed">
                    {t.hero.successMessage}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {hasPhone ? (
                      <a
                        href={biz.phoneHref}
                        onClick={(e) => {
                          e.preventDefault();
                          openCallModal();
                        }}
                        className="inline-flex items-center gap-2 bg-[#27573D] hover:bg-[#1C422E] text-[#FAF7EE] font-display font-normal text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <PhoneCall className="w-4 h-4 text-[#EFE8D3] shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums">{biz.phone}</span>
                      </a>
                    ) : (
                      <a
                        href={AV_FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#27573D] hover:bg-[#1C422E] text-[#FAF7EE] font-display font-normal text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <span>Facebook</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setLocation('');
                      }}
                      className="text-xs font-semibold text-[#EFE8D3] hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      {t.hero.successReset}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display font-normal text-xl sm:text-[1.6rem] text-[#FAF7EE] leading-tight">
                      {heroCopy.formTitle[language]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#EFE8D3]/85 leading-relaxed">
                      {heroCopy.formSubtitle[language]}
                    </p>
                  </div>

                  {activeServiceLabel && (
                    <div className="text-xs text-[#FAF7EE] bg-[#142B1F]/95 border border-[#7BA87F]/50 rounded-md px-3 py-2">
                      <span className="font-semibold text-[#EFE8D3]">
                        {t.hero.serviceFocusLabel}:{' '}
                      </span>
                      <span className="font-medium">{activeServiceLabel}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="hero-name"
                        className="block text-xs font-semibold text-[#EFE8D3] mb-1.5"
                      >
                        {t.hero.nameLabel}
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.hero.namePlaceholder}
                        className="w-full bg-[#142B1F] border border-[#EFE8D3]/20 focus:border-[#B9D3B8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-[#FAF7EE] placeholder:text-[#FAF7EE]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-xs font-semibold text-[#EFE8D3] mb-1.5"
                      >
                        {t.hero.phoneLabel}
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.hero.phonePlaceholder}
                        className="w-full bg-[#142B1F] border border-[#EFE8D3]/20 focus:border-[#B9D3B8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-[#FAF7EE] font-mono placeholder:text-[#FAF7EE]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-location"
                        className="block text-xs font-semibold text-[#EFE8D3] mb-1.5"
                      >
                        {t.hero.locationLabel}
                      </label>
                      <input
                        id="hero-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder={t.hero.locationPlaceholder}
                        className="w-full bg-[#142B1F] border border-[#EFE8D3]/20 focus:border-[#B9D3B8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-[#FAF7EE] placeholder:text-[#FAF7EE]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-acreage"
                        className="block text-xs font-semibold text-[#EFE8D3] mb-1.5"
                      >
                        {t.hero.acreageLabel}
                      </label>
                      <select
                        id="hero-acreage"
                        value={acreage}
                        onChange={(e) => setAcreage(e.target.value)}
                        className="w-full bg-[#142B1F] border border-[#EFE8D3]/20 focus:border-[#B9D3B8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-[#FAF7EE]"
                      >
                        {t.hero.acreageOptions.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-[#142B1F] text-[#FAF7EE]"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-[#EFE8D3] font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#27573D] hover:bg-[#1C422E] border border-[#EFE8D3]/40 text-[#FAF7EE] font-display font-normal text-sm sm:text-base py-3 px-4 rounded-md transition-colors duration-150 cursor-pointer shadow-md"
                  >
                    {t.hero.submitButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
