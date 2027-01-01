import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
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
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onOpenAdminCms?: () => void;
}

const SERVICE_BASE_TAG = 'Green Cove Springs · Orange Park · Jacksonville · NE Florida';
const GOOGLE_MAPS_STANDARD_EMBED_URL =
  'https://maps.google.com/maps?q=ArborVation+Tree+Care+and+Land+Management+5904+County+Rd+209+S+Green+Cove+Springs+FL+32043&t=m&z=13&ie=UTF8&iwloc=&output=embed';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onOpenAdminCms,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const cityBadges =
    biz.serviceCities.length > 0
      ? biz.serviceCities
      : [
          'Green Cove Springs, FL',
          'Orange Park, FL',
          'Fleming Island, FL',
          'Jacksonville, FL',
          'Ponte Vedra, FL',
          'Ponte Vedra Beach, FL',
          'St. Augustine, FL',
          'Atlantic Beach, FL',
          'Gainesville, FL',
          'Clay County, FL',
          'Duval County, FL',
          'St. Johns County, FL',
        ];

  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasEmail = Boolean(biz.email && biz.email.trim().length > 0);

  return (
    <footer className="bg-[#142B1F] text-[#FAF7EE] border-t border-[#7BA87F]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 sm:pb-28 space-y-10">
        {/* Top Row: Brand Identity, Base Location, Schedule & Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#EFE8D3]/15">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {biz.logoUrl && !logoFailed ? (
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#FAF7EE] border-2 border-[#EFE8D3]/60 shadow-md shrink-0 overflow-hidden">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="w-full h-full object-cover scale-[1.24]"
                  />
                </span>
              ) : (
                <BrandMark size="md" />
              )}
            </div>
            <div>
              <p className="font-display font-normal text-lg text-[#FAF7EE] leading-tight">
                {biz.businessName}
              </p>
              <p className="text-xs text-[#B9D3B8] font-medium mt-0.5">
                {SERVICE_BASE_TAG}
              </p>
            </div>
            <p className="text-sm text-[#FAF7EE]/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-display font-normal text-xs uppercase tracking-wider text-[#EFE8D3]">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF7EE]">
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2 hover:text-[#EFE8D3] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#B9D3B8] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}

              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#EFE8D3] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-[#7BA87F] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}

              <li className="flex items-start gap-2 text-[#FAF7EE]/85">
                <MapPin className="w-4 h-4 text-[#B9D3B8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{biz.cityState}</span>
              </li>

              <li className="flex items-center gap-2 text-[#FAF7EE]/85">
                <ShieldCheck
                  className="w-4 h-4 text-[#7BA87F] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs">
                  {language === 'es'
                    ? 'Asegurados · Residencial, Comercial y Municipal'
                    : 'Insured · Residential, Commercial & Municipal'}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-display font-normal text-xs uppercase tracking-wider text-[#EFE8D3]">
              {t.footer.hoursTitle}
            </p>
            <div className="flex items-start gap-2 text-sm text-[#FAF7EE]/90">
              <Clock
                className="w-4 h-4 text-[#7BA87F] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{biz.operatingHours[language]}</p>
                <p className="text-xs text-[#FAF7EE]/75 mt-1">
                  {language === 'es'
                    ? 'Grúas articuladas, astilladoras y equipos propios.'
                    : 'Direct dispatch with grapple-saw crane & grinding fleet.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
              <a
                href={AV_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#EFE8D3] hover:text-white transition-colors"
              >
                <span>Google Business</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span className="text-[#EFE8D3]/25" aria-hidden="true">
                ·
              </span>
              <a
                href={AV_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#B9D3B8] hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span className="text-[#EFE8D3]/25" aria-hidden="true">
                ·
              </span>
              <a
                href={AV_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#EFE8D3] hover:text-white transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-display font-normal text-xs uppercase tracking-wider text-[#EFE8D3]">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#FAF7EE]/85">
              <li>
                <a href="#estimator" className="hover:text-[#EFE8D3] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#EFE8D3] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#EFE8D3] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#EFE8D3] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#EFE8D3] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Coverage + Styled Non-Satellite Google Map */}
        <div className="bg-[#1F3E2D] border border-[#7BA87F]/45 rounded-xl overflow-hidden shadow-lg">
          <div className="px-4 sm:px-5 py-3.5 border-b border-[#EFE8D3]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-display font-normal text-[#FAF7EE]">
              <MapPin className="w-4 h-4 text-[#EFE8D3]" aria-hidden="true" />
              <span>
                {t.footer.serviceAreaTitle} · {biz.cityState}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={AV_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#27573D] hover:bg-[#1C422E] border border-[#7BA87F]/50 text-[#FAF7EE] px-3 py-1.5 text-xs font-display font-normal transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#EFE8D3] shrink-0" aria-hidden="true" />
                <span>{language === 'es' ? 'Cómo Llegar en Google' : 'Google Directions'}</span>
                <ExternalLink className="w-3 h-3 text-[#EFE8D3] shrink-0" aria-hidden="true" />
              </a>
              <a
                href={AV_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#EFE8D3]/40 hover:border-[#EFE8D3] text-[#FAF7EE] hover:text-[#EFE8D3] px-3 py-1.5 text-xs font-display font-normal transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={AV_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#6B4A31] hover:bg-[#573B26] border border-[#EFE8D3]/35 text-[#FAF7EE] px-3 py-1.5 text-xs font-display font-normal transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy & City Badges */}
            <div className="lg:col-span-5 px-4 sm:px-6 py-6 flex flex-col justify-between gap-4 bg-gradient-to-br from-[#142B1F] via-[#1B3B2B] to-[#1F3E2D]">
              <div className="space-y-2.5">
                <p className="font-display font-normal text-base text-[#EFE8D3]">
                  {language === 'es'
                    ? 'Base Operativa en Green Cove Springs, FL'
                    : 'Green Cove Springs Operations Yard'}
                </p>
                <p className="text-sm text-[#FAF7EE]/90 leading-relaxed">
                  {language === 'es'
                    ? 'Tala de árboles con grúa articulada, poda técnica, destoconado, triturado forestal TimberPro, astilladora industrial Bandit y desmonte de lotes en el noreste de Florida.'
                    : 'Grapple-saw crane tree removal, certified arborist pruning, stump grinding, TimberPro forestry mulching, whole-tree wood grinding & lot clearing across Northeast Florida.'}
                </p>
                <p className="text-xs text-[#B9D3B8]">
                  {language === 'es'
                    ? `Agenda tu evaluación gratuita o llama al ${biz.phone}.`
                    : `Book your free property walk-through on the calendar or call ${biz.phone}.`}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {cityBadges.map((city) => (
                  <span
                    key={city}
                    className="rounded bg-[#142B1F]/90 border border-[#EFE8D3]/20 px-2.5 py-1 text-[11px] font-medium text-[#EFE8D3]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Styled Standard Road Map Embed (Non-Satellite, Zero API Key) */}
            <div className="lg:col-span-7 relative bg-[#EFE8D3] border-t lg:border-t-0 lg:border-l border-[#EFE8D3]/20 p-2 sm:p-3">
              <div className="relative w-full h-[270px] sm:h-[310px] rounded-lg overflow-hidden border-2 border-[#6B4A31]/55 bg-[#F6F2E4] shadow-inner">
                <iframe
                  title="ArborVation Tree Care & Land Management — Green Cove Springs, FL Map"
                  src={GOOGLE_MAPS_STANDARD_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 contrast-[1.03] saturate-[0.82] sepia-[0.14]"
                />
                <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#142B1F]/90 border border-[#EFE8D3]/45 px-2.5 py-1 text-[11px] font-semibold text-[#FAF7EE] shadow">
                  <MapPin className="w-3 h-3 text-[#B9D3B8]" aria-hidden="true" />
                  <span>5904 County Rd 209 S · Green Cove Springs, FL 32043</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Credits (ONLY company name changed per instructions) + Utility Tools */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#B9D3B8]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <p className="text-[#FAF7EE]/85">
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 w-fit rounded-md bg-[#27573D] hover:bg-[#1C422E] border border-[#7BA87F]/50 px-3 py-1.5 text-xs font-semibold text-[#FAF7EE] shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-[#EFE8D3]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenAdminCms && (
              <button
                type="button"
                onClick={onOpenAdminCms}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1F3E2D] hover:bg-[#27573D] border border-[#EFE8D3]/20 hover:border-[#7BA87F] px-3 py-1.5 text-xs font-semibold text-[#FAF7EE] hover:text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF7EE]/85 hover:text-[#EFE8D3] transition-colors cursor-pointer px-2 py-1"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.ownerAgendaButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContractorTool}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF7EE]/85 hover:text-[#EFE8D3] transition-colors cursor-pointer px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.contractorToolButton}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
