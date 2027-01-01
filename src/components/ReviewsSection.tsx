import { Camera, ExternalLink, Globe, MapPin, MessageSquare, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import {
  AV_FACEBOOK_URL,
  AV_GOOGLE_PROFILE_URL,
  AV_INSTAGRAM_URL,
} from '../data/defaultCms';

export function ReviewsSection() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const hasReviews = cms.reviews.length > 0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#FAF7EE] py-16 sm:py-22 border-b border-[#7BA87F]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-display font-normal text-xs sm:text-sm tracking-normal text-[#B9D3B8]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display font-normal text-3xl sm:text-4xl lg:text-[2.65rem] tracking-normal text-[#FAF7EE] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7EE]/85 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          {hasReviews && (
            <div className="bg-[#1F3E2D] border border-[#EFE8D3]/35 rounded-xl px-5 py-4 flex items-center gap-4 shrink-0 self-start md:self-auto shadow-lg">
              <div className="flex items-center gap-1" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-current text-[#EFE8D3]"
                  />
                ))}
              </div>
              <div className="border-l border-[#EFE8D3]/20 pl-4 text-xs">
                <p className="font-display font-normal text-[#FAF7EE]">
                  {cms.reviews.length}{' '}
                  {language === 'es' ? 'Reseñas Destacadas' : 'Featured Reviews'}
                </p>
                <p className="text-[#EFE8D3]/80 mt-0.5">
                  Green Cove Springs · Jacksonville · NE FL
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 6 Positive Undated Reviews Grid (No dates, no negative reviews, no aggregate 3.8 rating) */}
        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cms.reviews.map((review) => {
              const text = language === 'es' ? review.textEs : review.textEn;
              const loc =
                review.locationEn || review.locationEs
                  ? language === 'es'
                    ? review.locationEs
                    : review.locationEn
                  : review.location;
              const serviceLabel =
                language === 'es' ? review.serviceEs : review.serviceEn;
              const cardStars = Math.max(4, Math.min(5, review.rating || 5));

              return (
                <article
                  key={review.id}
                  className="bg-[#1F3E2D] border border-[#EFE8D3]/15 hover:border-[#EFE8D3]/60 transition-colors rounded-xl p-6 flex flex-col justify-between gap-5 shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${cardStars} out of 5 stars`}
                      >
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < cardStars
                                ? 'fill-current text-[#EFE8D3]'
                                : 'text-white/25'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <span className="font-display font-normal text-[11px] text-[#B9D3B8]">
                        {serviceLabel || t.reviews.googleBadge}
                      </span>
                    </div>

                    <div className="relative">
                      <Quote
                        className="w-5 h-5 text-[#EFE8D3]/80 mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-[#FAF7EE]/92 leading-relaxed">{text}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EFE8D3]/15 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-display font-normal text-[#FAF7EE]">{review.author}</p>
                      <p className="text-[#FAF7EE]/75 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#B9D3B8]" aria-hidden="true" />
                        <span>{loc}</span>
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={AV_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1F3E2D] border border-[#EFE8D3]/20 hover:border-[#EFE8D3] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#27573D] text-[#EFE8D3] flex items-center justify-center">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-normal text-2xl text-[#FAF7EE]">
                    Google Business
                  </h3>
                  <p className="text-sm text-[#FAF7EE]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Consulta nuestro perfil oficial en Google o comparte tu experiencia tras nuestro trabajo.'
                      : 'Browse our Google Business profile or share your experience after our work.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EFE8D3] group-hover:text-white transition-colors">
                <span>{language === 'es' ? 'Abrir Perfil en Google' : 'Open Google Profile'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <a
              href={AV_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1F3E2D] border border-[#EFE8D3]/20 hover:border-[#EFE8D3] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#27573D] text-[#EFE8D3] flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-normal text-2xl text-[#FAF7EE]">
                    Facebook
                  </h3>
                  <p className="text-sm text-[#FAF7EE]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Visita nuestra página oficial en Facebook para ver proyectos recientes o enviarnos mensaje.'
                      : 'Visit our official Facebook page to view field updates or send us a message.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EFE8D3] group-hover:text-white transition-colors">
                <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook Page'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <a
              href={AV_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1F3E2D] border border-[#EFE8D3]/20 hover:border-[#EFE8D3] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#6B4A31] text-[#EFE8D3] flex items-center justify-center">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-normal text-2xl text-[#FAF7EE]">
                    Instagram
                  </h3>
                  <p className="text-sm text-[#FAF7EE]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Mira fotos reales de nuestras grúas, astilladoras y equipos en acción en Florida.'
                      : 'Follow our crews, grapple-saw crane takedowns, and TimberPro land clearing in Florida.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EFE8D3] group-hover:text-white transition-colors">
                <span>{language === 'es' ? 'Seguir en Instagram' : 'Follow on Instagram'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </div>
        )}

        {/* External Profile Links Bar */}
        <div className="bg-[#1F3E2D] border border-[#7BA87F]/45 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display font-normal text-sm text-[#FAF7EE]">
              {sec.leaveReviewNote[language]}
            </p>
            <p className="text-sm text-[#FAF7EE]/85 leading-relaxed">
              {language === 'es'
                ? 'Sirviendo a propietarios, asociaciones, fincas y comercios en Green Cove Springs, Orange Park, Jacksonville, Ponte Vedra y St. Augustine.'
                : 'Serving homeowners, HOAs, ranches & commercial properties across Green Cove Springs, Orange Park, Jacksonville, Ponte Vedra & St. Augustine.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={AV_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#27573D] hover:bg-[#1C422E] border border-[#7BA87F]/50 text-[#FAF7EE] px-3.5 py-2 text-xs font-display font-normal transition-colors whitespace-nowrap"
            >
              <span>Google Business</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#EFE8D3] shrink-0" aria-hidden="true" />
            </a>
            <a
              href={AV_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#EFE8D3]/45 hover:border-[#EFE8D3] text-[#FAF7EE] hover:text-[#EFE8D3] px-3.5 py-2 text-xs font-display font-normal transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={AV_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#6B4A31] hover:bg-[#573B26] border border-[#EFE8D3]/35 text-[#FAF7EE] px-3.5 py-2 text-xs font-display font-normal transition-colors whitespace-nowrap"
            >
              <span>Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#EFE8D3] shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
