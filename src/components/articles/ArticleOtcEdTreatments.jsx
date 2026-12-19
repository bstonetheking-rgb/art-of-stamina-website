import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  FlaskConical,
  Heart,
  HeartPulse,
  HelpCircle,
  Moon,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Wind,
  Zap
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleOtcEdTreatments({ post }) {
  // Interactive FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(null);

  // Interactive OTC Safety & Red-Flag Checker state
  const [hasLabelAmounts, setHasLabelAmounts] = useState(true);
  const [promisesInstantCure, setPromisesInstantCure] = useState(false);
  const [takesNitratesOrBpMeds, setTakesNitratesOrBpMeds] = useState(false);
  const [soldAtGasStationOrUnknown, setSoldAtGasStationOrUnknown] = useState(false);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const evaluateOtcSafety = () => {
    if (soldAtGasStationOrUnknown || promisesInstantCure) {
      return {
        level: 'HIGH RISK — AVOID',
        badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        borderColor: 'border-rose-500/40',
        summary:
          'Warning signs of unverified sexual enhancement products. Gas-station pills, honey sachets, and products promising instant multi-day performance frequently contain undeclared PDE5 drugs at unpredictable doses.',
        action:
          'Do not consume. If taking nitrates or blood-pressure medications, hidden sildenafil or tadalafil can trigger a dangerous drop in blood pressure. Use only regulated pharmacy treatments or clinician-guided care.'
      };
    }

    if (takesNitratesOrBpMeds || !hasLabelAmounts) {
      return {
        level: 'CAUTION — PHARMACIST REVIEW NEEDED',
        badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        borderColor: 'border-amber-500/40',
        summary:
          !hasLabelAmounts
            ? 'Proprietary blends without clearly stated milligram dosages prevent verifying whether an ingredient matches clinical study ranges or interacts safely with other compounds.'
            : 'Even studied herbs and over-the-counter compounds can interact with cardiovascular, blood pressure, or nitrate medications.',
        action:
          'Bring the exact ingredient label to a licensed doctor or pharmacist before starting, or focus first on zero-risk cardiovascular habits (walking, sleep, whole foods).'
      };
    }

    return {
      level: 'LOWER RISK — VERIFY EVIDENCE & EXPECTATIONS',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      borderColor: 'border-emerald-500/40',
      summary:
        'Transparently labeled products from regulated pharmacies avoid hidden-drug traps, though supplements like L-Citrulline or Panax Ginseng still offer modest, variable results rather than guaranteed ED cures.',
      action:
        'Combine any clinician-cleared OTC option with brisk walking, sleep protection, and a vascular check-up if erection difficulties persist.'
    };
  };

  const safetyAssessment = evaluateOtcSafety();

  const supplementComparison = [
    {
      name: 'Tribulus terrestris',
      claim: 'Dramatically increases testosterone and erection strength',
      evidence:
        'Human research has not consistently shown meaningful testosterone increases or reliable ED treatment effects.'
    },
    {
      name: 'Horny goat weed',
      claim: '“Natural Viagra”',
      evidence:
        'Icariin has shown PDE5-related activity in laboratory research, but this does not establish that retail supplements work in humans.'
    },
    {
      name: 'Maca root',
      claim: 'Cures ED and boosts erection hardness',
      evidence:
        'Some research suggests possible effects on sexual desire, but evidence for treating physical erectile dysfunction is limited.'
    },
    {
      name: 'Yohimbine',
      claim: 'Instant erection booster',
      evidence:
        'Can cause anxiety, rapid heartbeat, increased blood pressure, and other adverse effects; it is not a safe choice for unsupervised use.'
    }
  ];

  const faqs = [
    {
      q: 'Can I buy real Viagra or Cialis over the counter in the United States?',
      a: 'Traditional Viagra and Cialis tablets are prescription medicines in the United States. Some countries have different pharmacy rules, so requirements depend on where you live. Be cautious of websites claiming to sell prescription ED medicines without the required checks.'
    },
    {
      q: 'Do male enhancement gummies actually work?',
      a: 'There is no reliable evidence that male enhancement gummies as a general product category can treat erectile dysfunction. Some contain vitamins or herbal ingredients, but the presence of an ingredient does not prove that the finished product works. Avoid products with secret blends or unrealistic promises.'
    },
    {
      q: 'How long do natural supplements take to work?',
      a: 'There is no universal timeline. Some studies have examined supplements over several weeks or months, but results are inconsistent. A supplement may not help at all, particularly if the underlying problem is related to diabetes, cardiovascular disease, nerve damage, or medication side effects.'
    },
    {
      q: 'Is Eroxon better than Viagra?',
      a: 'They work differently, so one cannot be declared better for everyone. Eroxon is a topical gel that stimulates local sensory nerves, while sildenafil is an oral PDE5 inhibitor that helps improve blood flow during sexual stimulation. The most appropriate option depends on the cause of ED, your health, and your preferences.'
    },
    {
      q: 'Can OTC treatments cure performance anxiety?',
      a: 'Not necessarily. If anxiety, stress, fear of failure, or relationship tension is contributing to erection problems, a supplement or gel may not address the underlying issue. Counselling, stress management, communication with your partner, and appropriate medical support can help.'
    },
    {
      q: 'Are natural ED supplements safe?',
      a: 'Not automatically. Herbal ingredients can cause side effects and interact with prescription medicines. Some products marketed as natural have also been found to contain undeclared pharmaceutical ingredients. Speak with a healthcare professional before starting a supplement, especially if you take medication or have an existing health condition.'
    }
  ];

  return (
    <div className="space-y-12 text-[#cac5be] leading-relaxed font-sans text-base sm:text-lg">
      {/* INTRODUCTION */}
      <section id="otc-intro" className="scroll-mt-24 space-y-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#12141e] border border-[#c5a059]/25 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-[#c5a059] font-semibold text-xs uppercase tracking-wider">
            <Pill className="w-4 h-4 text-[#c5a059]" />
            <span>Evidence-Based Consumer Safety Review</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] leading-tight text-balance">
            Introduction: The Search for a Private Solution
          </h2>
          <p className="text-[#a4a7b5] text-base sm:text-lg leading-relaxed">
            Let’s be honest: talking about erectile dysfunction with a doctor can feel uncomfortable. For many men, admitting that they are having trouble getting or maintaining an erection is not an easy conversation. Some worry about being judged, while others simply don&apos;t know how to explain what is happening.
          </p>
        </div>

        <p>
          So instead of making an appointment, they look for a private solution. They search online, visit pharmacies, browse supplement stores, or buy products advertised on social media. They want something simple: a treatment they can purchase without a prescription, use discreetly, and hopefully see results from.
        </p>

        <p>
          The market knows this. Walk into almost any supplement store or browse male enhancement products online and you&apos;ll find promises of stronger erections, increased stamina, improved blood flow, and bedroom performance that supposedly lasts all night.
        </p>

        <p>
          Some products come in capsules. Others are sold as gummies, herbal drinks, honey sachets, or topical gels. The packaging often looks impressive, and the promises can be even more impressive.
        </p>

        <p className="font-serif text-xl font-bold text-[#dfc58b]">
          But do these over-the-counter erectile dysfunction treatments actually work?
        </p>

        <p>
          The honest answer is that some non-prescription options may help certain men, but the evidence varies considerably. Some products have been studied in clinical trials, some devices can provide practical assistance, and some products are little more than clever marketing. Others may contain hidden prescription drugs and pose serious health risks.
        </p>

        <p>
          This guide explains the difference. We&apos;ll look at topical treatments such as Eroxon, supplements, erection rings, vacuum devices, and everyday habits that support sexual health. Most importantly, we&apos;ll explain what to avoid so that the search for better performance doesn&apos;t put your health at risk.
        </p>

        {/* FIGURE 1: HERO IMAGE */}
        {post.images?.hero && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.hero}
              alt={post.heroImageAlt || 'Pharmacy remedies, herbal extracts, and clinical medical evaluation'}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover object-center"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1:</strong> Separating regulated non-prescription options and studied botanicals from unverified marketing claims.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Clinical Consumer Guide</span>
            </figcaption>
          </figure>
        )}
      </section>

      {/* CHAPTER 1: REAL MEDICINE VS SUPPLEMENTS */}
      <section id="otc-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Difference Between Real Medicine and Dietary Supplements
        </h2>

        <p>
          Before buying anything, it helps to understand what you&apos;re actually purchasing. Not every product marketed for male enhancement is a medicine, even if its packaging makes it look like one.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-[#131624] border border-emerald-500/25 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-serif font-bold text-lg">
              <ShieldCheck className="w-5 h-5" />
              <span>Prescription ED Medication</span>
            </div>
            <p className="text-sm text-[#cac5be] leading-relaxed">
              Well-known erectile dysfunction medications include <strong className="text-[#fbf9f4]">sildenafil</strong> (Viagra) and <strong className="text-[#fbf9f4]">tadalafil</strong> (Cialis). These medicines belong to a group called <strong className="text-[#fbf9f4]">PDE5 inhibitors</strong>. They help relax blood vessels and improve blood flow to the penis when a man is sexually stimulated.
            </p>
            <p className="text-sm text-[#a4a7b5] leading-relaxed">
              In many countries, these medications require a prescription, though rules differ by location and some countries allow certain products to be supplied through a pharmacist after a health assessment. Approved ED medicines meet strict manufacturing standards and let a clinician check compatibility with heart disease or blood pressure conditions.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#131624] border border-amber-500/25 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-serif font-bold text-lg">
              <FlaskConical className="w-5 h-5" />
              <span>Dietary Supplements</span>
            </div>
            <p className="text-sm text-[#cac5be] leading-relaxed">
              Most products advertised as male enhancement pills are dietary supplements rather than approved ED medicines. In the United States, the FDA does not approve dietary supplements for safety and effectiveness before they are marketed in the same way it approves prescription medicines.
            </p>
            <p className="text-sm text-[#a4a7b5] leading-relaxed">
              A bottle may contain zinc, ginseng, amino acids, or herbal mixtures. Evidence for a raw ingredient does not prove a specific bottle works—the studied dosage may differ dramatically from what is inside. Always inspect ingredient lists, serving sizes, and safety warnings, and stay skeptical of “instant cure” promises.
            </p>
          </div>
        </div>

        {/* INTERLINK TO EARLY WARNING SIGNS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Companion Vascular Assessment</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Early Warning Signs of Erectile Dysfunction &amp; The Hardness Scale
            </div>
            <div className="text-xs text-[#8e909a]">
              Check where your baseline sits on the 4-level Erection Hardness Score (EHS) before choosing any intervention.
            </div>
          </div>
          <Link
            to="/blog/early-warning-signs-erectile-dysfunction-natural-fixes"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Early Warning Signs</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* INTERLINK TO PRESCRIPTION ED MEDICATION GUIDE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Prescription PDE5 Comparison</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Erectile Dysfunction Medication: Viagra, Cialis, Side Effects &amp; Safe Exit Strategy
            </div>
            <div className="text-xs text-[#8e909a]">
              Understand how prescribed PDE5 inhibitors compare—and how to avoid psychological reliance or nitrate hazards.
            </div>
          </div>
          <Link
            to="/blog/erectile-dysfunction-medication-how-it-works-types-risks-wean-off"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read ED Medication Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 2: TOPICAL OTC TREATMENTS (EROXON) */}
      <section id="otc-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The New Wave of Topical OTC Treatments (Eroxon Review)
        </h2>

        <p>
          For years, most men associated ED treatment with tablets. More recently, topical products have attracted attention because they offer another approach. One product that has received considerable attention is <strong className="text-[#fbf9f4]">Eroxon</strong>, also known as MED3000.
        </p>

        <div className="p-6 rounded-2xl bg-[#141724] border border-[#c5a059]/30 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-2">
              <div className="text-xs font-bold text-[#dfc58b] uppercase tracking-wider">What Is Eroxon?</div>
              <p className="text-xs sm:text-sm text-[#b8b5ab]">
                A topical gel applied directly to the head of the penis shortly before sexual activity. Authorized for non-prescription sale in certain markets, including FDA clearance in the United States (check local purchasing rules).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-2">
              <div className="text-xs font-bold text-[#dfc58b] uppercase tracking-wider">How Does It Work?</div>
              <p className="text-xs sm:text-sm text-[#b8b5ab]">
                Not a PDE5 inhibitor. As the gel evaporates, it creates a rapid cooling-then-warming thermal sensation that stimulates sensory nerve endings, with studies reporting erections suitable for intercourse in roughly 10 minutes for some men.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-2">
              <div className="text-xs font-bold text-[#dfc58b] uppercase tracking-wider">Limitations</div>
              <p className="text-xs sm:text-sm text-[#b8b5ab]">
                Applied locally rather than swallowed, which appeals to men avoiding oral pills—but it is not a cure. It does not reverse diabetic nerve damage, remove arterial plaque, or cure cardiovascular disease, and mild local irritation can occur.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border-l-4 border-[#c5a059] text-sm text-[#dedad2]">
            <strong className="text-[#dfc58b]">Eroxon Review Bottom Line:</strong> Eroxon is a legitimate treatment option in markets where it is authorized. It is worth understanding if you are researching non-prescription ED treatments, though results vary and it is not a guaranteed solution for every cause of erectile dysfunction.
          </div>
        </div>
      </section>

      {/* CHAPTER 3: DANGER ZONE - GAS STATION PILLS & HONEY */}
      <section id="otc-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Danger Zone — Gas Station Pills and Male Enhancement Honey
        </h2>

        <p>
          If there is one category of male enhancement products that deserves serious caution, it is the collection of pills and honey sachets sold through questionable online shops, convenience stores, and unverified sellers.
        </p>

        <p>
          Their packaging often features muscular men, bold lettering, “100% natural herbs” labels, and promises of effects that supposedly last for several days. The problem is that a product&apos;s label does not always tell you what is inside.
        </p>

        {/* FIGURE 2: SAFETY COMPARISON CHART */}
        {post.images?.safetyChart && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.safetyChart}
              alt="Comparison between regulated pharmacy treatments and unverified convenience store pills with undeclared ingredients"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Regulated Care vs. Hidden-Drug Risk.</strong> Health authorities repeatedly warn that unverified “herbal” pills and honey packets may contain undeclared sildenafil or tadalafil analogs.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">FDA Safety Alert</span>
            </figcaption>
          </figure>
        )}

        <div className="p-5 sm:p-6 rounded-2xl bg-[#1d1518] border border-rose-500/35 space-y-4">
          <div className="flex items-center gap-2 text-rose-400 font-serif font-bold text-lg">
            <ShieldAlert className="w-5 h-5 flex-shrink-0" />
            <span>Why Hidden Ingredients Can Be Dangerous</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#e8d5d7]">
            <div className="p-4 rounded-xl bg-black/30 border border-rose-500/20 space-y-1">
              <div className="font-bold text-[#fbf9f4]">1. Dangerous Blood Pressure Drops</div>
              <p className="text-xs sm:text-sm text-[#d1b9bc]">
                PDE5 inhibitors interact dangerously with nitrate medicines used for chest pain, triggering severe blood pressure drops. Taking hidden sildenafil unknowingly creates a serious hazard.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/30 border border-rose-500/20 space-y-1">
              <div className="font-bold text-[#fbf9f4]">2. Unknown Doses</div>
              <p className="text-xs sm:text-sm text-[#d1b9bc]">
                You cannot verify the active drug amount inside an unapproved pill—and taking a second capsule when the first feels slow multiplies overdose risk.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/30 border border-rose-500/20 space-y-1">
              <div className="font-bold text-[#fbf9f4]">3. Drug Interactions</div>
              <p className="text-xs sm:text-sm text-[#d1b9bc]">
                Undeclared pharmaceutical compounds can conflict with blood pressure drugs, heart medications, and other prescriptions.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/30 border border-rose-500/20 space-y-1">
              <div className="font-bold text-[#fbf9f4]">4. Poor Manufacturing Standards</div>
              <p className="text-xs sm:text-sm text-[#d1b9bc]">
                Unverified manufacturers frequently exhibit inconsistent potency, contamination, or misleading labels regardless of flashy packaging or online reviews.
              </p>
            </div>
          </div>
        </div>

        <p className="text-sm font-medium text-[#dfc58b]">
          Avoid unverified gas-station enhancement pills and honey sachets. If you want an ED medicine, obtain it through a legitimate healthcare provider or regulated pharmacy.
        </p>
      </section>

      {/* CHAPTER 4: STUDIED SUPPLEMENTS */}
      <section id="otc-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          OTC Supplements That Have Been Studied
        </h2>

        <p>
          Some supplements contain ingredients that have been investigated for their possible effects on blood flow, sexual function, or general health. That does not mean they are proven cures for erectile dysfunction—it simply means there is research worth understanding accurately.
        </p>

        {/* FIGURE 3: SUPPLEMENTS STILL LIFE */}
        {post.images?.supplements && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.supplements}
              alt="Studied nutritional compounds including L-Citrulline, Panax Ginseng, maritime pine bark, and Vitamin D"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Investigated Compounds.</strong> Amino acids (L-Citrulline), Panax ginseng, maritime pine bark (Pycnogenol), and micronutrients studied for endothelial and metabolic support.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Nutritional Science</span>
            </figcaption>
          </figure>
        )}

        <div className="space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
              1. L-Citrulline
            </h3>
            <p className="text-sm sm:text-base text-[#cac5be]">
              L-Citrulline is an amino acid involved in producing <strong className="text-[#fbf9f4]">nitric oxide</strong>, which helps blood vessels relax so blood can flow into penile tissue. Converted into L-Arginine in the body, it improved erection hardness in some men with mild ED in a small clinical study—though larger trials are needed and it is not a substitute for medical evaluation.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
              2. Panax Ginseng
            </h3>
            <p className="text-sm sm:text-base text-[#cac5be]">
              Sometimes called Korean ginseng, its active <strong className="text-[#fbf9f4]">ginsenosides</strong> have been studied for blood-vessel effects. Clinical research suggests modest improvements in some men, though study quality varies. Because ginseng can interact with medicines and affect blood sugar or sleep, check with a healthcare professional if you take regular medication.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
              3. Pycnogenol
            </h3>
            <p className="text-sm sm:text-base text-[#cac5be]">
              A branded French maritime pine bark extract rich in antioxidants studied for vascular function. Small trials combining Pycnogenol with L-Arginine reported encouraging outcomes in select cases, yet evidence remains insufficient to claim reliable ED treatment across the board.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
              4. Zinc and Magnesium
            </h3>
            <p className="text-sm sm:text-base text-[#cac58b]">
              <span className="text-[#cac5be]">
                Essential minerals for reproductive function, hormone synthesis, and nerve/muscle health. Correcting a deficiency helps general wellness, but taking extra zinc or magnesium when levels are already adequate does not act as a direct erection drug—and megadoses can impair copper absorption, upset digestion, or stress impaired kidneys.
              </span>
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
              5. Vitamin D
            </h3>
            <p className="text-sm sm:text-base text-[#cac5be]">
              Observational research links low vitamin D levels with cardiovascular and sexual health concerns, though association does not prove high-dose vitamin D cures ED. Ask a clinician before testing or supplementing rather than taking extreme doses based on ads.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#161926] border border-[#c5a059]/35 text-sm text-[#e6e1d5]">
          <strong className="text-[#dfc58b]">A Useful Rule:</strong> Correcting a nutritional deficiency supports general health, but taking more vitamins and minerals than your body needs does not guarantee better sexual performance.
        </div>

        {/* MID-ARTICLE BOOK PROMO */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Skip overpriced supplement hype. Discover Michael Manning's structured, all-natural protocol in E.D. Elixir designed to support healthy circulation, nitric oxide signaling, and reliable performance."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        {/* INTERLINKS: NITRIC OXIDE & ENDOCRINE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Endothelial Nutrition</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Nitric Oxide Blueprint: Foods &amp; Circulation
              </div>
              <div className="text-xs text-[#8e909a]">
                Deep dive into dietary nitrates, L-Citrulline pathways, and endothelial vasodilation.
              </div>
            </div>
            <Link
              to="/blog/nitric-oxide-blueprint-nutrition"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Nitric Oxide Blueprint</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Hormones &amp; Micronutrients</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Endocrine Architecture: Testosterone &amp; Stamina
              </div>
              <div className="text-xs text-[#8e909a]">
                How sleep, resistance exercise, Zinc, and Vitamin D genuinely influence male hormones.
              </div>
            </div>
            <Link
              to="/blog/the-endocrine-architecture-testosterone-stamina-axis"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Endocrine Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* INTERLINK: NATURAL SUPPLEMENTS DEEP DIVE */}
        <div className="my-4 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <FlaskConical className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Full Botanical &amp; Mineral Breakdown</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Best Natural Supplements for Erectile Dysfunction: Science-Backed Herbs, Minerals &amp; Vitamins
            </div>
            <div className="text-xs text-[#8e909a]">
              Deep dive into L-Citrulline dosages, Panax ginseng, Pycnogenol, Zinc (40 mg limit), Vitamin D3, and Ashwagandha.
            </div>
          </div>
          <Link
            to="/blog/best-natural-supplements-erectile-dysfunction-guide"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Supplements Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* INTERLINK: COMPLETE GUIDE TO ED PILLS */}
        <div className="my-4 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <FlaskConical className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Prescription &amp; Pill Comparison</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Pills: Types, Dosages, Side Effects &amp; Generics
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare regulated Viagra, Cialis, Levitra, and Stendra alongside generic safety and natural alternatives.
            </div>
          </div>
          <Link
            to="/blog/complete-guide-erectile-dysfunction-pills-types-dosages-side-effects-natural-alternatives"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read ED Pills Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 5: MORE HYPE THAN HELP */}
      <section id="otc-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Supplements That Are Often More Hype Than Help
        </h2>

        <p>
          The male enhancement industry is full of ingredients with impressive names and even more impressive promises. Natural does not automatically mean harmless—herbs can trigger side effects and interact with prescription medications.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12141e]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#181b2a] border-b border-white/10 text-[#dfc58b] uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-bold">Supplement</th>
                <th className="py-3.5 px-4 font-bold">Common Marketing Claim</th>
                <th className="py-3.5 px-4 font-bold">What the Evidence Suggests</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {supplementComparison.map((row) => (
                <tr key={row.name} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-serif font-bold text-[#fbf9f4] whitespace-nowrap">{row.name}</td>
                  <td className="py-3.5 px-4 text-[#b8b5ab]">{row.claim}</td>
                  <td className="py-3.5 px-4 text-[#cac5be]">{row.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-lg text-[#fbf9f4]">
            Three Questions to Ask Before Buying Any Supplement
          </div>
          <ul className="space-y-2 text-sm text-[#dedad2]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Is there good human research supporting the ingredient?</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Does the actual product contain a clearly stated amount?</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Could it interact with medication or an existing health condition?</span>
            </li>
          </ul>
          <p className="text-xs text-[#dfc58b] font-semibold">
            If the seller cannot answer these questions, keep your money.
          </p>
        </div>

        {/* INTERACTIVE OTC SUPPLEMENT & SAFETY EVALUATOR */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 shadow-2xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <div className="text-[11px] font-bold text-[#dfc58b] uppercase tracking-wider">
                Interactive Consumer Filter
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fbf9f4]">
                OTC Product Safety &amp; Red-Flag Check
              </h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${safetyAssessment.badgeColor}`}>
              {safetyAssessment.level}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Clear milligram amounts listed?</span>
              <input
                type="checkbox"
                checked={hasLabelAmounts}
                onChange={(e) => setHasLabelAmounts(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Promises instant / multi-day results?</span>
              <input
                type="checkbox"
                checked={promisesInstantCure}
                onChange={(e) => setPromisesInstantCure(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Sold at gas station / honey sachet / unverified shop?</span>
              <input
                type="checkbox"
                checked={soldAtGasStationOrUnknown}
                onChange={(e) => setSoldAtGasStationOrUnknown(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Taking nitrates, heart, or BP medication?</span>
              <input
                type="checkbox"
                checked={takesNitratesOrBpMeds}
                onChange={(e) => setTakesNitratesOrBpMeds(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
          </div>

          <div className={`p-4 rounded-xl bg-[#0e1018] border ${safetyAssessment.borderColor} space-y-2`}>
            <p className="text-sm text-[#fbf9f4] font-medium">{safetyAssessment.summary}</p>
            <p className="text-xs text-[#a4a7b5]">{safetyAssessment.action}</p>
          </div>
        </div>
      </section>

      {/* CHAPTER 6: MECHANICAL OTC DEVICES */}
      <section id="otc-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Mechanical OTC Devices — Pumps and Erection Rings
        </h2>

        <p>
          Not every non-prescription ED treatment comes in a bottle. Certain mechanical devices can help men achieve or maintain an erection without relying on medication.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
            <h3 className="font-serif text-xl font-bold text-[#fbf9f4]">1. Constriction Rings</h3>
            <p className="text-sm text-[#cac5be]">
              Usually made from silicone or flexible material and placed around the base of the penis after an erection develops, helping slow blood outflow to preserve firmness.
            </p>
            <div className="p-3.5 rounded-xl bg-[#1b1518] border border-amber-500/30 text-xs text-amber-200 space-y-1">
              <div className="font-bold">Critical Safety Rules:</div>
              <p>
                Never wear a painfully tight ring, never sleep while wearing one, and do not exceed the recommended duration (commonly capped at 30 minutes). Remove immediately if you notice pain, numbness, unusual swelling, or skin colour change. Consult a clinician first if you have bleeding disorders or reduced penile sensation.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
            <h3 className="font-serif text-xl font-bold text-[#fbf9f4]">2. Vacuum Erection Devices</h3>
            <p className="text-sm text-[#cac5be]">
              Sometimes called a penis pump, a vacuum cylinder removes air to gently draw blood into the penis, after which a constriction ring helps maintain rigidity during intimacy.
            </p>
            <p className="text-sm text-[#a4a7b5]">
              Vacuum devices are recognized ED options for men who cannot take medications or prefer a mechanical route. Choose a medical-grade model with a pressure-limiting valve, follow instructions carefully to avoid bruising, and recognize that pumps assist mechanically rather than repairing underlying blood vessels.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 7: ZERO-DOLLAR APPROACH */}
      <section id="otc-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Zero-Dollar Approach — Everyday Habits That Support Better Erections
        </h2>

        <p>
          Men sometimes spend hundreds of dollars on supplements while overlooking daily habits that directly govern blood vessel elasticity, sleep hormones, and nervous-system balance. They are not instant pills—yet they produce the most durable foundation.
        </p>

        {/* FIGURE 4: DAILY CARDIOVASCULAR HABITS */}
        {post.images?.habits && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.habits}
              alt="Brisk morning cardiovascular walking and daily circulation habits"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 4: The Zero-Dollar Foundation.</strong> Regular brisk walking, vascular eating, pelvic floor balance, and 7–9 hours of sleep protect erectile circulation long-term.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Daily Lifestyle</span>
            </figcaption>
          </figure>
        )}

        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#dfc58b]">
              <Activity className="w-5 h-5 text-[#c5a059]" />
              <span>1. Walk Regularly</span>
            </div>
            <p className="text-sm text-[#b8b5ab]">
              Start with a brisk 20- to 30-minute walk most days of the week (or shorter sessions if rebuilding fitness). Regular movement supports blood pressure, blood sugar control, and overall cardiovascular circulation.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#dfc58b]">
              <Wind className="w-5 h-5 text-[#c5a059]" />
              <span>2. Pay Attention to Your Pelvic Floor</span>
            </div>
            <p className="text-sm text-[#b8b5ab]">
              Blindly performing hundreds of Kegels can worsen overly tense muscles. Gentle breathing and relaxation support neuromuscular comfort, though they do not physically unblock penile arteries. Consult a pelvic physiotherapist if you have pelvic pain or urinary symptoms.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#dfc58b]">
              <Moon className="w-5 h-5 text-[#c5a059]" />
              <span>3. Improve Your Sleep</span>
            </div>
            <p className="text-sm text-[#b8b5ab]">
              Aim for a consistent schedule and 7 to 9 hours per night. If you snore heavily or wake exhausted, get checked for sleep apnoea, which is closely linked with erectile dysfunction.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#dfc58b]">
              <Heart className="w-5 h-5 text-[#c5a059]" />
              <span>4. Stop Smoking and Limit Alcohol</span>
            </div>
            <p className="text-sm text-[#b8b5ab]">
              Smoking damages blood vessel linings critical for erections, while heavy alcohol interferes with nervous-system signaling, sleep, and hormone balance.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#dfc58b]">
              <HeartPulse className="w-5 h-5 text-[#c5a059]" />
              <span>5. Eat for Cardiovascular Health</span>
            </div>
            <p className="text-sm text-[#b8b5ab]">
              Build meals around vegetables, fruit, beans, whole grains, nuts, fish, and quality proteins while limiting heavily processed foods and excess sugar. Penile arteries are part of the exact same vascular network feeding your heart.
            </p>
          </div>
        </div>

        {/* INTERLINKS: PELVIC FLOOR & LIFESTYLE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider">Pelvic Floor Mechanics</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Pelvic Floor Control &amp; Reverse Kegels
              </div>
              <div className="text-xs text-[#8e909a]">
                Learn why relaxing chronic pelvic tension often outperforms blind Kegel clenching.
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link
                to="/blog/pelvic-floor-reverse-kegel-stamina"
                className="inline-flex items-center gap-1 text-[#dfc58b] hover:underline no-underline"
              >
                <span>Reverse Kegels</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/blog/pelvic-floor-synergy-functional-kinetic-chain-stamina"
                className="inline-flex items-center gap-1 text-[#dfc58b] hover:underline no-underline"
              >
                <span>Kinetic Chain Synergy</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider">24-Hour Habits</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Stamina Lifestyle: Daily Recovery Schedule
              </div>
              <div className="text-xs text-[#8e909a]">
                Practical blueprints for sleep architecture, alcohol/nicotine reduction, and daily cardio.
              </div>
            </div>
            <Link
              to="/blog/stamina-lifestyle-daily-habits"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Lifestyle Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 8: WHEN TO SEE A DOCTOR */}
      <section id="otc-ch8" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          When Should You Stop Self-Treating and See a Doctor?
        </h2>

        <p>
          Wanting a private solution is natural, but persistent erectile dysfunction deserves proper clinical evaluation—because it can be an early clue to diabetes, hypertension, high cholesterol, cardiovascular disease, hormone shifts, or medication side effects.
        </p>

        <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-lg text-[#fbf9f4]">Arrange a Medical Assessment If:</div>
          <ul className="space-y-2 text-sm text-[#dedad2]">
            <li className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>You regularly struggle to get or maintain an erection.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Your erection problems started suddenly without an obvious explanation.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>You have diabetes, high blood pressure, or known heart disease.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>You have lost sexual desire or notice symptoms pointing to a hormonal shift.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>You experience pain, penile curvature, or other unusual changes.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>You have tried several OTC options without meaningful improvement.</span>
            </li>
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-[#2a1717] border border-rose-500/40 text-xs sm:text-sm text-rose-200 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Urgent Red Flag:</strong> Seek immediate medical attention for chest pain, fainting, or severe symptoms during sexual activity, or for an erection lasting four hours or longer.
          </span>
        </div>

        {/* INTERLINK: ERECTILE DYSFUNCTION TESTS GUIDE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>At-Home &amp; Lab Evaluation</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Tests: IIEF-5, Morning Wood &amp; Blood Labs
            </div>
            <div className="text-xs text-[#8e909a]">
              Score your baseline on the 5-item IIEF-5 scale and see which blood tests doctors actually check.
            </div>
          </div>
          <Link
            to="/blog/complete-guide-erectile-dysfunction-tests-home-lab-root-cause"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read ED Tests Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 9: FAQ */}
      <section id="otc-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 9
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#141624] border border-white/10 overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="font-serif font-bold text-sm sm:text-base text-[#fbf9f4] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                  <span>{item.q}</span>
                </span>
                <span className="p-1 rounded bg-[#1e2234] text-[#dfc58b] flex-shrink-0">
                  {openFaq === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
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

        {/* INTERLINK: PERFORMANCE ANXIETY */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Mindset &amp; Performance Anxiety</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Psychology of Stamina: Ending Spectatoring &amp; Bedroom Pressure
            </div>
            <div className="text-xs text-[#8e909a]">
              When adrenaline and performance worry cause erections to fade, learn cognitive grounding and sensate focus.
            </div>
          </div>
          <Link
            to="/blog/the-psychology-of-stamina-rewiring-brain-performance"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Psychology Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CONCLUSION + LONGEVITY INTERLINK + E.D. ELIXIR BOOK BRIDGE */}
      <section id="otc-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: Be Smart, Be Safe, and Rebuild from Within
          </h2>
          <p className="text-[#cac5be]">
            Searching for an over-the-counter erectile dysfunction treatment is understandable, but convenience should never come at the expense of your health. Eroxon offers an authorized topical option in select markets, certain studied ingredients like L-Citrulline and Panax ginseng carry modest data, and medical-grade vacuum devices or properly used constriction rings offer practical mechanical support—while unverified gas-station pills and honey sachets carry dangerous hidden-drug risks.
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-[#dedad2]">
            <li><strong className="text-[#fbf9f4]">Choose legitimate products:</strong> Buy from regulated pharmacies and reputable manufacturers rather than unknown sellers.</li>
            <li><strong className="text-[#fbf9f4]">Be realistic about supplements:</strong> Studied ingredients are supportive tools, never guaranteed cures for ED.</li>
            <li><strong className="text-[#fbf9f4]">Consider established treatments:</strong> Ask a pharmacist or doctor whether topical gels, prescription therapies, or vacuum devices fit your profile.</li>
            <li><strong className="text-[#fbf9f4]">Look after your cardiovascular health:</strong> Exercise, balanced nutrition, restorative sleep, and avoiding smoking protect blood flow naturally.</li>
            <li><strong className="text-[#fbf9f4]">Investigate persistent symptoms:</strong> Erectile changes can be an early signal of broader cardiovascular or metabolic health.</li>
          </ol>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            Erectile dysfunction is common and treatable—the key is choosing a safe path grounded in evidence rather than promises printed on a colourful box.
          </p>
        </div>

        {/* LONGEVITY PROTOCOL INTERLINK */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Vascular Protection For Life</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Longevity Protocol: Age-Proofing Your Vascular Clock
            </div>
            <div className="text-xs text-[#8e909a]">
              Explore decade-by-decade strategies to keep endothelial blood flow resilient naturally.
            </div>
          </div>
          <Link
            to="/blog/the-longevity-protocol-age-proofing-sexual-stamina"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Longevity Protocol</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* ED TREATMENTS RANKED INTERLINK */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Natural vs. Medical Spectrum</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Best Erectile Dysfunction Treatments Ranked: From Lifestyle to Modern Medicine
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare non-prescription steps alongside oral pills, pelvic floor physiotherapy, shockwave trials, and vacuum pumps.
            </div>
          </div>
          <Link
            to="/blog/best-erectile-dysfunction-treatments-ranked-natural-to-medical"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Treatments Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* PRACTICAL OTC GUIDE INTERLINK */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Companion OTC Breakdown</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              What Helps With Erectile Dysfunction Over the Counter? Gels, Supplements, Devices &amp; Foods
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare Eroxon gel vs. delay sprays, top 5 supplements, beetroot/watermelon nutrition, and everyday vascular habits.
            </div>
          </div>
          <Link
            to="/blog/what-helps-with-erectile-dysfunction-over-the-counter-practical-guide"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Practical Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Skip risky convenience-store pills and confusing supplement labels. Inside Michael Manning's E.D. Elixir, discover practical all-natural protocols for healthy blood flow, dependable firmness, and lasting confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This article is for general informational and consumer-safety purposes only and does not constitute medical advice, diagnosis, or treatment. Always consult a licensed physician or pharmacist before starting any supplement, topical treatment, or device—especially if you take nitrates or cardiovascular medication.
        </p>
      </section>
    </div>
  );
}
