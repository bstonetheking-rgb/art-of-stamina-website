import React from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { FEATURED_BOOK } from '../config';

/**
 * Reusable E.D. Elixir Book Cover & Direct Offer Promo Card
 * Links directly to FEATURED_BOOK.offerUrl across all blog pages and articles.
 */
export function FeaturedBookCover({ size = 'normal', className = '' }) {
  const widthClass =
    size === 'compact'
      ? 'w-[140px] sm:w-[160px]'
      : size === 'small'
      ? 'w-[120px] sm:w-[136px]'
      : 'w-[190px] sm:w-[220px]';

  return (
    <a
      href={FEATURED_BOOK.offerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-block no-underline flex-shrink-0 ${className}`}
      title={`Access ${FEATURED_BOOK.title} by ${FEATURED_BOOK.author}`}
    >
      <div
        className={`relative rounded-xl bg-black border border-[#c5a059]/35 overflow-hidden book-glow transition-transform duration-300 group-hover:scale-[1.03] ${widthClass}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(197,160,89,0.12),transparent_70%)]" />
        <img
          src={FEATURED_BOOK.imageUrl}
          alt={`${FEATURED_BOOK.title} — ${FEATURED_BOOK.subtitle} by ${FEATURED_BOOK.author}`}
          className="relative w-full h-auto object-cover block"
        />
      </div>
    </a>
  );
}

export default function FeaturedBookPromo({
  variant = 'full',
  kicker = 'FEATURED NATURAL GUIDE',
  headline = 'E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction',
  description,
  ctaLabel = 'GET E.D. ELIXIR NOW',
}) {
  const defaultDesc =
    `Discover ${FEATURED_BOOK.author}'s step-by-step natural protocol inside ${FEATURED_BOOK.title} to support stronger circulation, dependable firmness, and lasting confidence without synthetic quick fixes.`;

  if (variant === 'sidebar') {
    return (
      <div className="p-6 rounded-2xl bg-gradient-to-b from-[#181a28] to-[#12141f] border border-[#c5a059]/40 shadow-xl text-center space-y-4">
        <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-widest">
          FEATURED BOOK · BY {FEATURED_BOOK.author.toUpperCase()}
        </div>
        <div className="font-serif font-bold text-lg text-white">
          {FEATURED_BOOK.title}
        </div>
        <p className="text-xs text-[#9e9fad] font-light leading-relaxed">
          {FEATURED_BOOK.subtitle}
        </p>
        <div className="flex justify-center">
          <FeaturedBookCover size="compact" />
        </div>
        <a
          href={FEATURED_BOOK.offerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#dfc58b] via-[#c5a059] to-[#b38e47] text-[#0b0c10] font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all no-underline cursor-pointer shadow-md"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="my-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#171926] via-[#12141e] to-[#181a28] border border-[#c5a059]/45 shadow-2xl flex flex-col sm:flex-row items-center gap-6">
        <FeaturedBookCover size="compact" />
        <div className="space-y-3 text-center sm:text-left flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#dfc58b] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-[#c5a059]" />
            <span>{kicker}</span>
          </div>
          <h4 className="font-serif font-bold text-xl sm:text-2xl text-[#fbf9f4]">
            {headline}
          </h4>
          <p className="text-xs sm:text-sm text-[#9e9fad] leading-relaxed">
            {description || defaultDesc}
          </p>
          <div className="pt-1 flex flex-col sm:flex-row items-center gap-3">
            <a
              href={FEATURED_BOOK.offerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-[#dfc58b] via-[#c5a059] to-[#b38e47] text-[#0b0c10] font-extrabold text-xs tracking-wider uppercase shadow-lg hover:brightness-110 active:scale-95 transition-all no-underline cursor-pointer"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <span className="text-[11px] text-[#8e909a] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c5a059]" />
              By {FEATURED_BOOK.author}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-10 p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-[#181a28] via-[#141622] to-[#0e1018] border border-[#c5a059]/50 shadow-2xl space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1f2334] border border-[#c5a059]/50 text-[#dfc58b] text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>{kicker}</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#fbf9f4] leading-tight text-balance">
          {headline}
        </h3>
        <p className="text-sm sm:text-base text-[#cbc7be] font-light leading-relaxed">
          {description || defaultDesc}
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-2">
        <FeaturedBookCover size="normal" />

        <div className="space-y-4 max-w-md text-left">
          <div className="text-xs font-bold text-[#dfc58b] uppercase tracking-wider">
            Inside {FEATURED_BOOK.title} by {FEATURED_BOOK.author}:
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#dedad2]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Natural endothelial and nitric oxide support for healthy blood flow.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Daily nutrition, circulation, and lifestyle protocols you can follow at home.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Practical ways to support stronger erections, stamina, and bedroom confidence.</span>
            </li>
          </ul>

          <a
            href={FEATURED_BOOK.offerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 rounded-xl text-sm sm:text-base font-extrabold tracking-wider uppercase text-[#0b0c10] bg-gradient-to-r from-[#dfc58b] via-[#c5a059] to-[#b38e47] hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_8px_30px_rgba(197,160,89,0.35)] flex items-center justify-center gap-2.5 cursor-pointer no-underline"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
