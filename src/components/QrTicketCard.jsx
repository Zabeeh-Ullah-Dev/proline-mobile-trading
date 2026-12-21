import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Printer, MessageCircle, ArrowRight } from 'lucide-react';
import { buildWhatsappUrl, formatShortDate } from '../lib/repairLogic';

export default function QrTicketCard({
  booking,
  locale,
  t,
  onTrackLive,
  onBookAnother,
}) {
  const isAr = locale === 'ar';
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    const url = new URL(window.location.href);
    url.search = `?ticket=${encodeURIComponent(booking.code)}`;
    url.hash = 'book';

    QRCode.toDataURL(url.toString(), {
      width: 240,
      margin: 1,
      color: {
        dark: '#111312',
        light: '#ffffff',
      },
    })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [booking.code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(booking.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      id="printable-ticket-card"
      className="mt-6 rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] p-5 md:p-6"
    >
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#e2e4e0]">
        <div className="min-w-0">
          <p className="text-[12px] text-[#1b4332]">
            {isAr ? 'تذكرة فحص وحالة' : 'Check-in ticket'}
          </p>
          <p
            data-testid="created-booking-code"
            className="mt-1 font-mono text-3xl font-medium tracking-[-0.02em] text-[#111312] tabular-nums"
          >
            {booking.code}
          </p>
          <p className="mt-1 text-[12px] text-[#5a605c]">
            Proline Mobile Trading · Al Satwa, Dubai
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-center">
          <div className="w-[88px] h-[88px] rounded-[2px] border border-[#d5d9d3] bg-white p-1.5 flex items-center justify-center">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code for repair ticket ${booking.code}`}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="font-mono text-[10px] text-[#5a605c]">QR</span>
            )}
          </div>
          <span className="mt-1.5 text-[10px] text-[#5a605c] text-center max-w-[96px] leading-tight">
            {t.booking.qrCaption}
          </span>
        </div>
      </div>

      <dl className="py-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-[12px] text-[#5a605c]">{t.booking.customerLabel}</dt>
          <dd className="mt-0.5 font-medium text-[#111312]">{booking.deviceModel}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#5a605c]">{t.booking.serviceLabel}</dt>
          <dd className="mt-0.5 font-medium text-[#111312]">{booking.serviceTitle}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#5a605c]">{isAr ? 'التاريخ' : 'Created'}</dt>
          <dd className="mt-0.5 font-mono text-[13px] text-[#111312] tabular-nums">
            {formatShortDate(booking.createdAt, locale)}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#5a605c]">{isAr ? 'الحالة' : 'Status'}</dt>
          <dd className="mt-0.5 font-medium text-[#1b4332]">
            {t.booking.stageLabels[booking.status].label}
          </dd>
        </div>
      </dl>

      <div className="no-print mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-[#d5d9d3] bg-white hover:border-[#111312] text-[12px] font-medium text-[#111312] transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#1b4332]" strokeWidth={1.75} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />}
          {copied ? t.booking.copied : t.booking.copyCode}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-[#d5d9d3] bg-white hover:border-[#111312] text-[12px] font-medium text-[#111312] transition-colors cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" strokeWidth={1.5} />
          {t.booking.printCard}
        </button>

        {onTrackLive && (
          <button
            type="button"
            onClick={() => onTrackLive(booking.code)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] bg-[#1b4332] hover:bg-[#133124] text-[12px] font-medium text-white transition-colors cursor-pointer"
          >
            {t.booking.trackLiveBtn}
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.5} />
          </button>
        )}

        <a
          href={buildWhatsappUrl(
            `Hello Proline Mobile Trading, my check-in ticket code is ${booking.code} for ${booking.deviceModel} (${booking.serviceTitle}).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-[#111312] hover:bg-[#2a2e2b] text-white text-[12px] font-medium transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
          {t.booking.whatsappConfirm}
        </a>
      </div>

      {onBookAnother && (
        <button
          type="button"
          onClick={onBookAnother}
          className="no-print mt-4 text-[12px] text-[#5a605c] hover:text-[#111312] underline underline-offset-4 cursor-pointer"
        >
          {t.booking.anotherBooking}
        </button>
      )}
    </div>
  );
}
