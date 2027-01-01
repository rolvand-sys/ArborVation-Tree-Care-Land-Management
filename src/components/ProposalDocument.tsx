import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

export interface ProposalData {
  quoteNumber: string;
  issueDate: string;
  clientName: string;
  clientContact: string;
  propertyAddress: string;
  acreage: string;
  scopeOfWork: string;
  totalPrice: number;
  depositPercent: number;
  validFor: string;
}

export function formatCurrencyExact(amount: number): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

interface ProposalDocumentProps {
  data: ProposalData;
}

export function ProposalDocument({ data }: ProposalDocumentProps) {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const biz = cms.business;
  const c = t.contractorTool;

  const safeTotal = Math.max(0, Number(data.totalPrice) || 0);
  const safeDepositPct = Math.min(100, Math.max(0, Number(data.depositPercent) || 0));
  const depositDue = Math.round(safeTotal * (safeDepositPct / 100) * 100) / 100;
  const balanceDue = Math.max(0, Math.round((safeTotal - depositDue) * 100) / 100);
  const validDisplay = data.validFor.trim() || c.validForPlaceholder;

  const acceptanceNote =
    language === 'es'
      ? `La firma autoriza a ${biz.businessName} a programar el trabajo bajo los términos anteriores.`
      : `Acceptance authorizes ${biz.businessName} to schedule work under the terms above.`;

  return (
    <article className="bg-[#FAF7EE] text-[#1B3B2B] w-full max-w-[8.5in] mx-auto p-6 sm:p-8 border border-[#DDD4BE] print:border-0 print:p-0 print:max-w-none font-sans">
      {/* Brand Header Band */}
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b-2 border-[#27573D]">
        <div className="flex items-start gap-3">
          {biz.logoUrl ? (
            <div className="w-12 h-12 rounded-full bg-[#FAF7EE] border border-[#DDD4BE] overflow-hidden shrink-0">
              <img
                src={resolveAssetUrl(biz.logoUrl)}
                alt={biz.businessName}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="w-full h-full object-cover scale-[1.24]"
              />
            </div>
          ) : (
            <BrandMark size="lg" variant="light" />
          )}
          <div className="space-y-0.5">
            <h1 className="font-display text-2xl sm:text-3xl font-normal tracking-normal text-[#1B3B2B] leading-none">
              {biz.businessName}
            </h1>
            <p className="text-xs text-[#524B3E]">
              {biz.cityState}
              {biz.phone ? ` · ${biz.phone}` : ''}
              {biz.email ? ` · ${biz.email}` : ''}
            </p>
            <p className="text-[11px] text-[#6B4A31]">
              {c.serviceAreaPrefix}: {biz.serviceArea}
            </p>
          </div>
        </div>

        <div className="sm:text-right shrink-0 space-y-0.5">
          <p className="font-display text-xl font-normal tracking-normal text-[#27573D] uppercase leading-none">
            {c.proposalHeading}
          </p>
          <p className="text-xs font-mono font-semibold text-[#1B3B2B] tabular-nums">
            {c.quoteNumberPrefix}
            {data.quoteNumber}
          </p>
          <p className="text-[11px] text-[#524B3E] tabular-nums">
            {c.issuedLabel}: {data.issueDate} · {c.validForPrefix}: {validDisplay}
          </p>
        </div>
      </header>

      {/* Client & Property Details */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-[#DDD4BE]">
        <div className="bg-[#F6F2E4] border border-[#DDD4BE] rounded-md p-3.5 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B4A31]">
            {c.preparedForLabel}
          </p>
          <p className="text-sm font-bold text-[#1B3B2B]">
            {data.clientName.trim() || c.clientNameFallback}
          </p>
          <p className="text-xs text-[#524B3E]">
            {data.clientContact.trim() || c.clientContactFallback}
          </p>
        </div>

        <div className="bg-[#F6F2E4] border border-[#DDD4BE] rounded-md p-3.5 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B4A31]">
            {c.parcelLocationLabel}
          </p>
          <p className="text-sm font-bold text-[#1B3B2B]">
            {data.propertyAddress.trim() || c.propertyAddressFallback}
          </p>
          <p className="text-xs font-mono text-[#524B3E] tabular-nums">
            {c.estimatedAreaPrefix}: {data.acreage.trim() || c.tbdLabel}
          </p>
        </div>
      </section>

      {/* Scope of Work */}
      <section className="py-4 border-b border-[#DDD4BE] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wide text-[#1B3B2B]">
          {c.detailedScopeHeading}
        </h2>
        <div className="bg-[#F6F2E4] border border-[#DDD4BE] rounded-md p-3.5 text-xs sm:text-[13px] text-[#1B3B2B] leading-relaxed whitespace-pre-line min-h-[84px]">
          {data.scopeOfWork.trim() || c.scopeFallback}
        </div>
      </section>

      {/* Pricing & Payment Schedule */}
      <section className="py-4 border-b border-[#DDD4BE]">
        <h2 className="text-xs font-bold uppercase tracking-wide text-[#1B3B2B] mb-2.5">
          {c.quoteSummaryHeading}
        </h2>

        <div className="border border-[#DDD4BE] rounded-md overflow-hidden">
          <div className="grid grid-cols-3 divide-x divide-[#DDD4BE] bg-[#F6F2E4]">
            <div className="p-3.5">
              <p className="text-[11px] font-semibold text-[#524B3E]">
                {c.totalQuotedPriceLabel}
              </p>
              <p className="font-display text-2xl font-normal text-[#1B3B2B] tabular-nums mt-0.5">
                {formatCurrencyExact(safeTotal)}
              </p>
            </div>

            <div className="p-3.5">
              <p className="text-[11px] font-semibold text-[#524B3E]">
                {c.depositDuePrefix} ({safeDepositPct}%)
              </p>
              <p className="font-display text-2xl font-normal text-[#27573D] tabular-nums mt-0.5">
                {formatCurrencyExact(depositDue)}
              </p>
            </div>

            <div className="p-3.5">
              <p className="text-[11px] font-semibold text-[#524B3E]">
                {c.balanceUponCompletionLabel}
              </p>
              <p className="font-display text-2xl font-normal text-[#1B3B2B] tabular-nums mt-0.5">
                {formatCurrencyExact(balanceDue)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Standard Terms */}
      <section className="py-4 border-b border-[#DDD4BE] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wide text-[#1B3B2B]">
          {c.standardTermsHeading}
        </h2>
        <ol className="space-y-1.5 text-[11px] text-[#524B3E] leading-snug list-decimal pl-4">
          {c.standardTerms.map((term) => (
            <li key={term.title}>
              <strong className="text-[#1B3B2B]">{term.title}</strong> {term.body}
            </li>
          ))}
        </ol>
      </section>

      {/* Acceptance Signatures */}
      <footer className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
        <div className="space-y-5">
          <p className="text-[11px] text-[#524B3E]">{acceptanceNote}</p>
          <div className="pt-4 border-t border-[#8B7E68] flex justify-between text-[11px] text-[#524B3E]">
            <span>{c.clientSignatureLabel}</span>
            <span>{c.dateLabel}</span>
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-[11px] text-[#524B3E]">
            {c.preparedByPrefix} {biz.ownerName} · {c.licensedContractorNote}
          </p>
          <div className="pt-4 border-t border-[#8B7E68] flex justify-between text-[11px] text-[#524B3E]">
            <span>{c.authorizedContractorLabel}</span>
            <span>
              {c.validPrefix} {validDisplay}
            </span>
          </div>
        </div>
      </footer>
    </article>
  );
}
