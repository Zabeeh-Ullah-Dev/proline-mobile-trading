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
        dark: '#0a130f',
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

  const stageInfo = t.booking.stageLabels[booking.status] ?? {
    label: booking.status,
    detail: '',
  };

  return (
    <div
      id="printable-ticket-card"
      className="mt-6 rounded-[4px] border border-[#22382c] bg-[#0a130f] p-6 text-white shadow-xl"
    >
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/12">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#34d399]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
            <span>{isAr ? 'تذكرة فحص رقمية' : 'DIGITAL CHECK-IN PASS'}</span>
          </div>
          <p
            data-testid="created-booking-code"
            className="mt-2 font-mono text-3xl font-medium tracking-[-0.02em] text-white tabular-nums"
            dir="ltr"
          >
            {booking.code}
          </p>
          <p className="mt-1 text-[12px] text-[#9db4a7]">
            {isAr ? 'برولاين · السطوة، دبي' : 'Proline Mobile Trading · Al Satwa, Dubai'}
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-center">
          <div className="w-[92px] h-[92px] rounded-[4px] border border-[#c6a87c]/40 bg-white/95 p-1.5 flex items-center justify-center backdrop-blur-md">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code for repair ticket ${booking.code}`}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="font-mono text-[10px] text-[#525954]">QR</span>
            )}
          </div>
          <span className="mt-1.5 text-[10px] text-[#9db4a7] text-center max-w-[100px] leading-tight">
            {t.booking.qrCaption}
          </span>
        </div>
      </div>

      <dl className="py-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-[11.5px] text-[#8c9b92]">{t.booking.customerLabel}</dt>
          <dd className="mt-0.5 font-medium text-white">{booking.deviceModel}</dd>
        </div>
        <div>
          <dt className="text-[11.5px] text-[#8c9b92]">{t.booking.serviceLabel}</dt>
          <dd className="mt-0.5 font-medium text-white">{booking.serviceTitle}</dd>
        </div>
        <div>
          <dt className="text-[11.5px] text-[#8c9b92]">{isAr ? 'التاريخ' : 'Created'}</dt>
          <dd className="mt-0.5 font-mono text-[13px] text-[#c6a87c] tabular-nums">
            {formatShortDate(booking.createdAt, locale)}
          </dd>
        </div>
        <div>
          <dt className="text-[11.5px] text-[#8c9b92]">{isAr ? 'الحالة' : 'Status'}</dt>
          <dd className="mt-0.5 font-medium text-[#34d399]">{stageInfo.label}</dd>
        </div>
      </dl>

      <div className="no-print rounded-[2px] border border-white/10 bg-white/5 px-3.5 py-2.5 text-[12px] text-[#b8c4bd]">
        {isAr
          ? 'يسجّل هذا الرمز طلبك في الورشة. لتأكيد الموعد والتفاصيل يرجى إرسال الرمز عبر واتساب.'
          : 'This pass logs your repair request. Send your ticket code on WhatsApp to confirm visit timing.'}
      </div>

      <div className="no-print mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-white/20 bg-white/5 hover:border-white/40 text-[12px] font-medium text-white transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#34d399]" strokeWidth={1.75} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />}
          {copied ? t.booking.copied : t.booking.copyCode}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-white/20 bg-white/5 hover:border-white/40 text-[12px] font-medium text-white transition-colors cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" strokeWidth={1.5} />
          {t.booking.printCard}
        </button>

        {onTrackLive && (
          <button
            type="button"
            onClick={() => onTrackLive(booking.code)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] bg-[#1b4332] hover:bg-[#235741] text-[12px] font-medium text-white transition-colors cursor-pointer"
          >
            {t.booking.trackLiveBtn}
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.5} />
          </button>
        )}

        <a
          href={buildWhatsappUrl(
            isAr
              ? `مرحباً برولاين لتجارة الهواتف المتحركة، رمز تذكرتي هو ${booking.code} لجهاز ${booking.deviceModel} (${booking.serviceTitle}).`
              : `Hello Proline Mobile Trading, my check-in ticket code is ${booking.code} for ${booking.deviceModel} (${booking.serviceTitle}).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-[#c6a87c] hover:bg-[#d4ba93] text-[#0a130f] text-[12px] font-medium transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
          {t.booking.whatsappConfirm}
        </a>
      </div>

      {onBookAnother && (
        <button
          type="button"
          onClick={onBookAnother}
          className="no-print mt-4 text-[12px] text-[#9db4a7] hover:text-white underline underline-offset-4 cursor-pointer"
        >
          {t.booking.anotherBooking}
        </button>
      )}
    </div>
  );
}
