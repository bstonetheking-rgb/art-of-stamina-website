import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Droplets,
  FlaskConical,
  HeartPulse,
  HelpCircle,
  Leaf,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  Wind,
  XCircle,
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';
import { FEATURED_BOOK } from '../../config';

export default function ArticleOtcPracticalGuide({ post }) {
  const [activeCategory, setActiveCategory] = useState('topical');
  const [supplementFilter, setSupplementFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? -1 : index));
  };

  const otcCategories = {
    topical: {
      title: 'Topical Treatments & Physical Devices',
      badge: 'Localized Support',
      summary:
        'Products applied directly to the skin—such as the FDA-authorized non-medicated gel Eroxon (MED3000)—or mechanical tools like vacuum erection devices and constriction rings designed to assist erections without oral drugs.',
      bestFor: 'Men who prefer localized, non-systemic support or cannot tolerate oral ED medications.',
      caution: 'Do not confuse erection-supporting gels with numbing delay sprays designed for premature ejaculation.',
    },
    supplements: {
      title: 'Nutritional Supplements & Dietary Support',
      badge: 'Gradual Pathway',
      summary:
        'Vitamins, minerals, amino acids, and herbal extracts formulated to support blood circulation, nitric oxide production, hormone balance, and overall reproductive wellness over time.',
      bestFor: 'Men addressing documented nutrient gaps (zinc, magnesium) or layering subtle circulation support.',
      caution: 'Dietary supplements do not work like instant prescription tablets and vary widely in purity and dosing.',
    },
    lifestyle: {
      title: 'Lifestyle & Circulation Habits',
      badge: 'Long-Term Foundation',
      summary:
        'Daily choices—cardiovascular exercise, deep sleep, stress regulation, whole foods, and blood-pressure/blood-sugar management—that protect the small blood vessels responsible for firm, reliable erections.',
      bestFor: 'Every man seeking durable improvement, whether using OTC tools, prescription therapy, or neither.',
      caution: 'Results accumulate steadily over weeks and months rather than minutes.',
    },
  };

  const supplements = [
    {
      name: 'L-Citrulline',
      group: 'circulation',
      evidence: 'Moderate (Circulation)',
      role: 'Amino acid converted to L-arginine in the kidneys, raising nitric oxide bioavailability to help blood vessels relax and widen.',
      foodNote: 'Naturally abundant in watermelon (especially near the rind).',
      safety: 'Often better absorbed orally than L-arginine. Check with a clinician if taking blood-pressure medication.',
    },
    {
      name: 'Korean Red Ginseng (Panax ginseng)',
      group: 'herbal',
      evidence: 'Moderate (Traditional & Clinical)',
      role: 'One of the most studied herbal options for male sexual function; linked in several small human trials to modest improvements in erection quality and energy.',
      foodNote: 'Available as standardized root extracts; check exact ginsenoside content.',
      safety: 'May interact with blood thinners, stimulants, or diabetes medication; can cause insomnia in sensitive individuals.',
    },
    {
      name: 'Pycnogenol (Maritime Pine Bark)',
      group: 'circulation',
      evidence: 'Preliminary / Combined',
      role: 'Antioxidant-rich bark extract studied primarily alongside amino acids like L-arginine or L-citrulline for endothelial flexibility and blood flow.',
      foodNote: 'Derived from French maritime pine bark; not obtained through everyday diet.',
      safety: 'Generally well tolerated in studied amounts, though long-term large-scale trials remain limited.',
    },
    {
      name: 'Zinc',
      group: 'nutrient',
      evidence: 'Targeted (Deficiency Only)',
      role: 'Essential trace mineral involved in normal testosterone production, immune function, and reproductive health.',
      foodNote: 'Found in shellfish, beef, pumpkin seeds, and legumes.',
      safety: 'Helpful mainly if dietary intake is low. Excess supplemental zinc can interfere with copper absorption and upset digestion.',
    },
    {
      name: 'Magnesium',
      group: 'nutrient',
      evidence: 'Indirect Support',
      role: 'Supports vascular relaxation, healthy sleep architecture, nervous-system calm, and balanced metabolic health.',
      foodNote: 'Plentiful in dark leafy greens, almonds, pumpkin seeds, and dark chocolate.',
      safety: 'High doses can cause loose stools; people with kidney conditions should ask a doctor before supplementing.',
    },
  ];

  const filteredSupplements =
    supplementFilter === 'all'
      ? supplements
      : supplements.filter((item) => item.group === supplementFilter);

  const faqs = [
    {
      q: 'Can you buy genuine Viagra or Cialis over the counter?',
      a: 'In most countries, including the United States, prescription ED medications such as sildenafil (Viagra) and tadalafil (Cialis) are not available over the counter. In the United Kingdom, a specific pharmacist-screened sildenafil product (Viagra Connect) is available after a short consultation. Be cautious of any unverified website or retail shop offering prescription-strength pills without proper screening.',
    },
    {
      q: 'Do natural supplements work for erectile dysfunction?',
      a: 'Certain ingredients—such as L-citrulline, Panax ginseng, and Pycnogenol—have limited to moderate scientific evidence suggesting modest support for blood flow or erection firmness in mild cases. However, they are not guaranteed cures, act gradually rather than instantly, and work best alongside foundational cardiovascular habits.',
    },
    {
      q: 'Can food alone improve erections?',
      a: 'A single meal will not produce an instant medication-like effect. However, consistently eating whole foods rich in dietary nitrates, L-citrulline, and antioxidants—such as beetroot, watermelon, spinach, and pomegranate—supports healthier endothelial blood vessels over time, especially when combined with regular exercise and quality sleep.',
    },
    {
      q: 'Are vacuum pumps safe to use?',
      a: 'Medical-grade vacuum erection devices equipped with a pressure-limiting safety valve are generally safe when used according to instructions. To prevent bruising, numbness, or tissue injury, pump gently, follow recommended time limits for any constriction ring (commonly no more than 30 minutes), never fall asleep wearing a ring, and consult a physician if you have bleeding disorders or reduced penile sensation.',
    },
    {
      q: 'When should someone consult a doctor instead of relying on OTC options?',
      a: 'Arrange a medical checkup if erection difficulties happen regularly, begin suddenly without an obvious cause, persist despite lifestyle changes, or occur alongside diabetes, high blood pressure, heart disease, low desire, pain, or penile curvature. Because persistent ED can be an early marker of cardiovascular or metabolic conditions, a simple evaluation protects both your confidence and your long-term health.',
    },
  ];

  const activeCategoryData = otcCategories[activeCategory];

  return (
    <div className="space-y-12 text-[#dedad2] leading-relaxed text-base sm:text-[17px]">
      {/* INTRODUCTION */}
      <section id="otcp-intro" className="scroll-mt-24 space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#dfc58b]">
          <BookOpen className="w-4 h-4 text-[#c5a059]" />
          <span>Introduction · Non-Prescription Options Explained</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance leading-tight">
          Finding the Right Solution Without a Prescription
        </h2>

        <p>
          Walking into a pharmacy or browsing an online health store in search of something that helps with erectile dysfunction can quickly become confusing. Shelves are filled with products claiming to improve male performance, increase stamina, support blood circulation, and restore confidence. Some promise impressive results within minutes, while others advertise themselves as natural solutions for long-term improvement.
        </p>

        <p>
          For someone experiencing difficulties getting or maintaining an erection, finding a reliable solution can feel overwhelming. Many men want something convenient, affordable, and discreet. They would rather explore available options before arranging a medical appointment or discussing a personal health concern.
        </p>

        <p className="text-[#fbf9f4] font-serif text-lg sm:text-xl italic">
          However, not every product marketed for erectile dysfunction delivers what it promises.
        </p>

        <p>
          Some non-prescription options have legitimate medical uses, while others have limited scientific evidence behind them. Even worse, certain products sold online or in convenience stores contain undisclosed prescription ingredients that can create serious safety risks. Understanding the difference between genuinely useful options, modest supportive tools, and questionable products helps you make safer, smarter decisions for your health.
        </p>

        {/* Grounded Editorial Notice + Quick Links */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#dfc58b]">
            <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
            <span>What This Guide Covers</span>
          </div>
          <p className="text-sm text-[#cac5be]">
            In this practical breakdown, you will learn how over-the-counter topical gels, vacuum devices, single-ingredient supplements, circulation-friendly foods, and daily lifestyle changes compare—plus which red-flag products to leave on the shelf. Looking for a quick safety checklist focused on hidden gas-station pills? Read our companion review on{' '}
            <Link
              to="/blog/over-the-counter-erectile-dysfunction-treatments-guide"
              className="text-[#dfc58b] hover:underline font-medium"
            >
              OTC ED treatments and hidden-drug warnings
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CHAPTER 1 */}
      <section id="otcp-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding the Different Types of Over-the-Counter ED Support
        </h2>

        <p>
          Before buying any product, it helps to understand how over-the-counter options work. Most non-prescription approaches fall into three broad categories—each with distinct timelines, strengths, and limitations.
        </p>

        {/* Interactive 3-Category Explorer */}
        <div className="p-6 sm:p-7 rounded-2xl bg-[#141624] border border-[#c5a059]/30 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
              Explore the 3 Non-Prescription Categories
            </h3>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#dfc58b]">
              Interactive Overview
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { id: 'topical', label: '1. Topical & Devices' },
              { id: 'supplements', label: '2. Supplements' },
              { id: 'lifestyle', label: '3. Lifestyle Habits' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-serif font-bold text-lg text-[#fbf9f4]">
                {activeCategoryData.title}
              </h4>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c5a059]">
                {activeCategoryData.badge}
              </span>
            </div>
            <p className="text-sm text-[#cac5be]">{activeCategoryData.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 rounded-lg bg-[#141624] border border-white/5 text-[#dedad2]">
                <strong className="text-[#dfc58b] block mb-0.5">Best Suited For:</strong>
                {activeCategoryData.bestFor}
              </div>
              <div className="p-3 rounded-lg bg-[#191418] border border-amber-500/20 text-amber-100/90">
                <strong className="text-amber-300 block mb-0.5">Keep in Mind:</strong>
                {activeCategoryData.caution}
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Because none of these options act identically, many men combine a sensible lifestyle foundation with one targeted approach rather than stacking multiple untested pills. For a full side-by-side ranking including prescription care and pelvic therapy, visit our guide on{' '}
          <Link
            to="/blog/best-erectile-dysfunction-treatments-ranked-natural-to-medical"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            the best erectile dysfunction treatments ranked
          </Link>
          .
        </p>
      </section>

      {/* CHAPTER 2 */}
      <section id="otcp-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Topical Treatments and Gels for Erectile Dysfunction
        </h2>

        <p>
          Among non-prescription topical options, <strong className="text-[#fbf9f4]">Eroxon (MED3000)</strong> stands apart as a non-medicated gel specifically developed for men experiencing erectile dysfunction. In <strong className="text-[#fbf9f4]">June 2023</strong>, the U.S. Food and Drug Administration (FDA) granted marketing authorization for Eroxon as an over-the-counter treatment for adult men aged 22 and older.
        </p>

        {/* FIGURE 2: TOPICAL VS DEVICES */}
        {post.images?.devicesVsSprays && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.devicesVsSprays}
              alt="Minimalist studio arrangement showing an unlabelled frosted glass topical gel pump beside a matte brass cylinder and folded charcoal linen cloth on slate"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Non-Systemic Support.</strong> Authorized topical gels and mechanical devices act locally, offering options for men who prefer to avoid oral prescription pills.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Topical &amp; Mechanical</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-lg">
              <Droplets className="w-5 h-5 text-[#c5a059]" />
              <span>How Eroxon (MED3000) Works</span>
            </div>
            <p className="text-sm text-[#cac5be]">
              Unlike prescription oral drugs that circulate through the entire bloodstream, Eroxon relies on a physical cooling-and-warming evaporation effect applied directly to the head of the penis shortly before intimacy. That sensory stimulation triggers local nerve signals that encourage blood flow when sexual arousal is present.
            </p>
            <p className="text-xs text-[#9ea1ad]">
              Because it contains no active systemic drug, it avoids many drug-to-drug interactions associated with oral medications, though effectiveness tends to be more modest than prescription PDE5 inhibitors—especially in severe vascular ED.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#1b1518] border border-amber-500/30 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-serif font-bold text-lg">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Don&apos;t Confuse Gels With Delay Sprays</span>
            </div>
            <p className="text-sm text-[#e8dfd5]">
              Pharmacy shelves often place <strong className="text-white">desensitizing or numbing sprays</strong> (usually containing lidocaine or benzocaine) right next to sexual-wellness products. Those sprays are designed to prolong time to ejaculation—not to create or maintain erections.
            </p>
            <p className="text-xs text-amber-200/85">
              Applying a numbing spray when firmness is already unreliable can actually reduce physical sensation and make erections harder to hold. Always confirm whether a product targets erection support or premature ejaculation before purchasing.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 3 */}
      <section id="otcp-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Physical Devices That May Help With Erectile Dysfunction
        </h2>

        <p>
          When pills or topical gels aren&apos;t suitable—or when you prefer a drug-free mechanical aid—two established non-prescription devices can help support erection firmness safely when used properly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
            <h3 className="font-serif text-xl font-bold text-[#fbf9f4]">
              1. Vacuum Erection Devices (VEDs)
            </h3>
            <p className="text-sm text-[#cac5be]">
              A vacuum erection device uses a clear cylinder placed over the penis paired with a hand or battery pump. Gently removing air creates mild negative pressure that draws blood into the erectile chambers, creating an erection without medication.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#b8b5ab]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Choose a medical-grade model equipped with a pressure-limiting release valve.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Use water-based lubricant to create a comfortable seal and prevent skin irritation.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Stop immediately if you notice discomfort, pinching, or tiny bruising spots.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
            <h3 className="font-serif text-xl font-bold text-[#fbf9f4]">
              2. Constriction Rings
            </h3>
            <p className="text-sm text-[#cac5be]">
              Often paired with a vacuum pump—or used alone by men who can achieve an erection but lose it quickly—a flexible silicone constriction ring sits snugly at the base of the penis to slow venous blood outflow and help hold firmness during intimacy.
            </p>
            <div className="p-3.5 rounded-xl bg-[#1b1518] border border-amber-500/30 text-xs text-amber-200 space-y-1.5">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Essential Safety Rules</span>
              </div>
              <p>
                Never wear a painfully tight ring, never fall asleep while wearing one, and remove it promptly after intimacy—commonly capped at <strong className="text-white">30 minutes maximum</strong>. Men with bleeding disorders, blood-thinning prescriptions, or reduced sensation should speak with a clinician before use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 4 */}
      <section id="otcp-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Do Over-the-Counter Supplements Actually Help?
        </h2>

        <p>
          Dietary supplements are the most heavily advertised non-prescription category—and the most misunderstood. While none act as an instant cure or rival prescription medications for moderate-to-severe vascular ED, several single ingredients have meaningful biological rationale and varying degrees of human research.
        </p>

        {/* Interactive Supplement Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {[
            { id: 'all', label: 'All 5 Supplements' },
            { id: 'circulation', label: 'Blood Flow / NO' },
            { id: 'herbal', label: 'Herbal Extracts' },
            { id: 'nutrient', label: 'Core Minerals' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSupplementFilter(btn.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                supplementFilter === btn.id
                  ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                  : 'bg-[#12141e] text-[#b8b5ab] border-white/10 hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredSupplements.map((supp) => (
            <div
              key={supp.name}
              className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4] flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                  <span>{supp.name}</span>
                </h3>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#dfc58b]">
                  {supp.evidence}
                </span>
              </div>
              <p className="text-sm text-[#cac5be]">{supp.role}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="text-[#a4a7b5]">
                  <strong className="text-[#dedad2]">Dietary context:</strong> {supp.foodNote}
                </div>
                <div className="text-amber-200/85">
                  <strong className="text-amber-300">Safety note:</strong> {supp.safety}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#b8b5ab]">
          For deeper dosage context, third-party testing seals (USP, NSF, ConsumerLab), and interaction warnings with heart or blood-pressure drugs, read our dedicated breakdown of the{' '}
          <Link
            to="/blog/best-natural-supplements-erectile-dysfunction-guide"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            best natural supplements for erectile dysfunction
          </Link>
          .
        </p>

        {/* MID-ARTICLE BOOK PROMO: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline={`${FEATURED_BOOK.title}: A Structured All-Natural Protocol`}
          description={`Skip guesswork and confusing pharmacy aisles. Explore ${FEATURED_BOOK.author}'s natural approach to supporting blood flow, vascular vitality, and dependable confidence inside ${FEATURED_BOOK.title}.`}
          ctaLabel="EXPLORE E.D. ELIXIR"
        />
      </section>

      {/* CHAPTER 5 */}
      <section id="otcp-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Everyday Foods That Support Healthy Blood Circulation
        </h2>

        <p>
          Before spending heavily on capsules, look at what sits on your plate. Because erections depend heavily on healthy nitric oxide signaling and smooth, flexible blood vessels, everyday nitrate- and antioxidant-rich foods reinforce the exact vascular pathways needed for stronger circulation.
        </p>

        {/* FIGURE 3: CIRCULATION FOODS */}
        {post.images?.circulationFoods && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.circulationFoods}
              alt="Overhead editorial photograph of sliced crimson beetroot, ruby watermelon wedge, fresh spinach leaves, and split pomegranate on dark slate"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Vascular Nutrition.</strong> Whole foods naturally supply dietary nitrates, L-citrulline, magnesium, and polyphenols that help maintain resilient blood-vessel linings.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Dietary Support</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Utensils,
              title: '1. Beetroot',
              text: 'Rich in natural dietary nitrates that the body converts into nitric oxide—supporting arterial relaxation and healthier blood-pressure balance during daily activity.',
            },
            {
              icon: Leaf,
              title: '2. Watermelon',
              text: 'One of the richest natural food sources of L-citrulline, the amino acid precursor tied to nitric oxide production and gentle vascular support.',
            },
            {
              icon: Leaf,
              title: '3. Spinach & Leafy Greens',
              text: 'Spinach, arugula, and Swiss chard pair dietary nitrates with magnesium and folate, supporting smooth blood vessel function and everyday energy.',
            },
            {
              icon: Sparkles,
              title: '4. Pomegranate',
              text: 'Packed with antioxidant polyphenols studied for protecting delicate endothelial vessel linings from oxidative stress that can impair circulation over time.',
            },
          ].map((food) => {
            const Icon = food.icon;
            return (
              <div
                key={food.title}
                className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2"
              >
                <h3 className="font-serif text-lg font-bold text-[#dfc58b] flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[#c5a059]" />
                  <span>{food.title}</span>
                </h3>
                <p className="text-sm text-[#cac5be]">{food.text}</p>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Want practical meal combinations and timing tips to maximize dietary nitric oxide? Read our{' '}
          <Link
            to="/blog/nitric-oxide-blueprint-nutrition"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            Nitric Oxide Blueprint nutrition guide
          </Link>
          .
        </p>
      </section>

      {/* CHAPTER 6 */}
      <section id="otcp-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          What to Avoid When Shopping for Male Enhancement Products
        </h2>

        <p>
          Knowing what to skip is just as protective as knowing what works. Regulatory agencies repeatedly warn consumers about over-the-counter products making aggressive promises while concealing safety risks.
        </p>

        <div className="space-y-4">
          {[
            {
              title: '1. Unregulated Convenience-Store Pills & Enhancement Honey',
              body: 'Products sold under novelty branding—such as Rhino capsules, Black Panther tablets, or single-serve “royal honey” sachets—have repeatedly tested positive in FDA lab analyses for hidden prescription drug ingredients (like sildenafil or tadalafil) or unapproved chemical analogs. Mixing undisclosed PDE5 drugs with nitrate heart medications or blood-pressure drugs can cause a dangerous drop in blood pressure.',
            },
            {
              title: '2. Supplements With Hidden Ingredients or Vague “Proprietary Blends”',
              body: 'If a bottle groups ten herbs together under a single total milligram weight without listing individual amounts, you have no way to verify whether any ingredient reaches a meaningful dose—or what might trigger side effects.',
            },
            {
              title: '3. Products Promising Permanent Enlargement',
              body: 'No over-the-counter pill, cream, oil, or herbal extract can permanently increase penile size. Marketing claims promising permanent enlargement or “instant 72-hour cures” are reliable warning signs to close the tab and keep your money.',
            },
          ].map((warn) => (
            <div
              key={warn.title}
              className="p-5 sm:p-6 rounded-2xl bg-[#1d1518] border border-rose-500/30 space-y-2"
            >
              <div className="flex items-start gap-2.5 text-rose-300 font-serif font-bold text-lg">
                <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-1" />
                <span>{warn.title}</span>
              </div>
              <p className="text-sm text-[#e8d5d7] pl-7">{warn.body}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Curious how verified, doctor-prescribed oral medications actually compare in dosage, onset, and safety screening? Review our{' '}
          <Link
            to="/blog/complete-guide-erectile-dysfunction-pills-types-dosages-side-effects-natural-alternatives"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            complete guide to erectile dysfunction pills
          </Link>
          .
        </p>
      </section>

      {/* CHAPTER 7 */}
      <section id="otcp-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Natural Lifestyle Changes That Support Erectile Health
        </h2>

        <p>
          Over-the-counter tools work best on top of strong biological fundamentals. Because the arteries supplying the penis are much narrower than those feeding the heart, everyday habits show up in erectile reliability sooner than almost anywhere else.
        </p>

        {/* FIGURE 4: DAILY WELLNESS HABITS */}
        {post.images?.safetyHabits && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.safetyHabits}
              alt="Calm morning still life featuring a clear glass of water, folded charcoal linen, dark leather journal with brass pen, and running shoes in warm sunlight"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: The Durable Foundation.</strong> Restorative sleep, steady movement, hydration, and stress recovery consistently outperform quick-fix pills over the long term.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Daily Protocol</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Activity,
              title: '1. Regular Physical Activity',
              text: 'Brisk walking, cycling, swimming, and strength training improve arterial flexibility, circulation, and insulin sensitivity—all core drivers of reliable erections.',
            },
            {
              icon: Moon,
              title: '2. Quality Sleep (7–9 Hours)',
              text: 'Deep and REM sleep regulate overnight testosterone rhythms and natural nocturnal erections that oxygenate erectile tissue. Persistent loud snoring warrants a sleep-apnea check.',
            },
            {
              icon: Wind,
              title: '3. Stress & Anxiety Management',
              text: 'Chronic stress keeps adrenaline elevated, constricting blood vessels and pulling focus out of the moment. Slow breathing, boundaries, and mindful transitions help shift back into calm arousal.',
            },
            {
              icon: HeartPulse,
              title: '4. Blood Pressure & Blood Sugar',
              text: 'Uncontrolled hypertension, elevated cholesterol, and high blood sugar quietly damage blood vessel linings and nerve endings over years. Routine lab checkups catch issues early.',
            },
          ].map((habit) => {
            const Icon = habit.icon;
            return (
              <div
                key={habit.title}
                className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-2"
              >
                <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#dfc58b]">
                  <Icon className="w-5 h-5 text-[#c5a059]" />
                  <span>{habit.title}</span>
                </div>
                <p className="text-sm text-[#b8b5ab]">{habit.text}</p>
              </div>
            );
          })}
        </div>

        {/* Interlink cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <Link
            to="/blog/stamina-lifestyle-daily-habits"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                Daily Routine Blueprint
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                The Stamina Lifestyle: Daily Habits for Sleep, Circulation &amp; Energy
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read Lifestyle Guide <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/blog/the-psychology-of-stamina-rewiring-brain-performance"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                Stress &amp; Bedroom Pressure
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                The Psychology of Stamina: Ending Anxiety &amp; Overthinking
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read Mindset Guide <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* CHAPTER 8: FAQ */}
      <section id="otcp-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Frequently Asked Questions About Over-the-Counter ED Treatments
        </h2>

        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <div
              key={item.q}
              className="rounded-xl bg-[#141624] border border-white/10 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                aria-expanded={openFaq === idx}
              >
                <span className="font-serif font-bold text-sm sm:text-base text-[#fbf9f4] flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                  <span>{item.q}</span>
                </span>
                <span className="p-1 rounded bg-[#1e2234] text-[#dfc58b] flex-shrink-0">
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#a4a7b5] leading-relaxed border-t border-white/5 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Helpful Diagnostic Interlinks */}
        <div className="p-5 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>When to Check Your Baseline</span>
            </div>
            <div className="font-serif font-bold text-base text-[#fbf9f4]">
              Pinpoint Root Causes With At-Home Checks &amp; Basic Lab Tests
            </div>
            <p className="text-xs text-[#8e909a]">
              Learn how doctors evaluate vascular, hormonal, and stress-related causes—and recognize early signs before symptoms worsen.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 flex-shrink-0">
            <Link
              to="/blog/complete-guide-erectile-dysfunction-tests-home-lab-root-cause"
              className="px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-colors no-underline"
            >
              ED Tests Guide
            </Link>
            <Link
              to="/blog/early-warning-signs-erectile-dysfunction-natural-fixes"
              className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/15 text-[#dedad2] text-xs font-bold border border-white/10 transition-colors no-underline"
            >
              Early Signs
            </Link>
          </div>
        </div>

        {/* Urgent Medical Flag */}
        <div className="p-4 rounded-xl bg-[#2a1717] border border-rose-500/40 text-xs sm:text-sm text-rose-200 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Important Safety Note:</strong> Seek immediate medical attention for chest pain, dizziness, or fainting during sexual activity, or for an erection lasting four hours or longer.
          </span>
        </div>
      </section>

      {/* CONCLUSION */}
      <section id="otcp-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: Choose a Long-Term Strategy, Not a Miracle Product
          </h2>
          <p className="text-[#cac5be]">
            Exploring over-the-counter options for erectile dysfunction is completely reasonable—so long as you approach them with clear expectations and safety in mind. Authorized non-medicated gels like Eroxon and medical-grade vacuum devices offer practical localized support, while transparent single-ingredient supplements and nitrate-rich foods can gently reinforce circulation.
          </p>
          <p className="text-[#cac5be]">
            Skip unregulated gas-station capsules, honey sachets, and permanent-enlargement promises. Instead, build a steady routine around cardiovascular movement, deep sleep, stress recovery, and routine medical checkups—and talk with a qualified healthcare provider whenever symptoms persist.
          </p>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            Durable confidence comes from supporting how your body actually works, not chasing overnight shortcuts.
          </p>
        </div>

        {/* TAKE THE NEXT STEP: COMPLETE STAMINA AND WELLNESS GUIDE (HOMEPAGE) */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#131520] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#dfc58b]">
              Take the Next Step
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#fbf9f4]">
              Discover the Complete Stamina and Wellness Guide
            </h3>
            <p className="text-sm text-[#a4a7b5]">
              Ready to pair vascular habits with practical breathing, nervous-system calm, and endurance training? Explore the free Art of Stamina guide on our homepage—or dive straight into{' '}
              <a
                href={FEATURED_BOOK.offerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#dfc58b] hover:underline font-semibold"
              >
                {FEATURED_BOOK.title} by {FEATURED_BOOK.author}
              </a>
              .
            </p>
          </div>
          <Link
            to="/"
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#c5a059] hover:bg-[#dfc58b] text-black text-xs sm:text-sm font-bold tracking-wide transition-colors no-underline"
          >
            <span>Explore Full Guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* BOTTOM FEATURED BOOK PROMO */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline={`${FEATURED_BOOK.title}: ${FEATURED_BOOK.subtitle}`}
          description={`Go beyond over-the-counter guesswork. Inside ${FEATURED_BOOK.author}'s ${FEATURED_BOOK.title}, learn a practical all-natural protocol built to support healthy blood flow, firmer erections, and lasting bedroom confidence.`}
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This article is for general informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified doctor or pharmacist before starting any supplement, topical product, or device—especially if you manage cardiovascular conditions or take prescription medications.
        </p>
      </section>
    </div>
  );
}
