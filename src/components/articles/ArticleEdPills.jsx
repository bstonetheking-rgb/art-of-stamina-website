import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HeartPulse,
  HelpCircle,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wind
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleEdPills({ post }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedPill, setSelectedPill] = useState('sildenafil');
  const [stepChecked, setStepChecked] = useState({
    prescriber: false,
    confidence: false,
    breathwork: false,
    lifestyle: false
  });

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const toggleStep = (key) => {
    setStepChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedStepsCount = Object.values(stepChecked).filter(Boolean).length;

  const pillComparison = {
    sildenafil: {
      name: 'Sildenafil (Viagra)',
      nickname: 'The Familiar Blue Pill',
      doses: '25mg, 50mg, 100mg (common starting dose: 50mg)',
      onset: 'Around 30–60 minutes',
      duration: 'Around 4 hours',
      foodNote: 'A heavy, high-fat meal can slow absorption and delay onset; often more predictable on an empty stomach.',
      bestFor: 'Men who prefer an on-demand option and do not need a multi-day flexibility window.'
    },
    tadalafil: {
      name: 'Tadalafil (Cialis)',
      nickname: 'The Weekend Favourite',
      doses: 'On-demand: 10mg or 20mg · Daily: 2.5mg or 5mg once daily',
      onset: 'Around 30–120 minutes',
      duration: 'Up to 36 hours',
      foodNote: 'Food has little effect on absorption, making timing around meals much more convenient.',
      bestFor: 'Men wanting greater spontaneity, weekend flexibility, or combined support for certain enlarged-prostate urinary symptoms.'
    },
    vardenafil: {
      name: 'Vardenafil (Levitra)',
      nickname: 'Established On-Demand Alternative',
      doses: '5mg, 10mg, 20mg',
      onset: 'Around 30–60 minutes',
      duration: 'Around 4–5 hours',
      foodNote: 'Heavy meals may affect absorption for certain formulations.',
      bestFor: 'Men exploring another PDE5 option under prescriber guidance if another tablet caused unwanted side effects or lacked consistency.'
    },
    avanafil: {
      name: 'Avanafil (Stendra)',
      nickname: 'Faster-Acting On-Demand Option',
      doses: '50mg, 100mg, 200mg',
      onset: 'Around 15–30 minutes',
      duration: 'Several hours',
      foodNote: 'Can be taken with or without food.',
      bestFor: 'Men preferring a shorter waiting period prior to sexual activity, while observing the exact same nitrate and blood pressure rules.'
    }
  };

  const activePill = pillComparison[selectedPill];

  const faqs = [
    {
      q: 'Can young, healthy men take ED pills just for fun?',
      a: 'Prescription ED medication should not be used casually or borrowed from someone else. A young man without erectile dysfunction may experience side effects without receiving a meaningful benefit, and some men develop anxiety about performing without medication. If you regularly struggle with erections, it is far better to understand the cause than to self-medicate.'
    },
    {
      q: 'Do generic ED pills work as well as brand-name versions?',
      a: 'Approved generic medications contain the same active ingredient and must meet applicable regulatory standards for quality, strength, safety, and bioequivalence. Generic sildenafil and tadalafil are legitimate alternatives to Viagra and Cialis—just be sure to purchase from licensed pharmacies rather than unverified online sellers.'
    },
    {
      q: 'Can I take two ED pills if the first one doesn’t work?',
      a: 'No. Never double your dose or combine different ED medications unless a healthcare professional specifically instructs you to do so. Taking more medication increases the risk of severe side effects, including dangerously low blood pressure.'
    },
    {
      q: 'Will ED pills make my penis bigger?',
      a: 'No. These medications do not permanently increase penis size. They help improve blood flow so you may achieve a firmer erection, potentially allowing you to reach your normal erect size.'
    },
    {
      q: 'Do ED pills help men last longer?',
      a: 'Their main purpose is to improve erectile function, not delay ejaculation. Some men notice that reduced anxiety or improved erection confidence changes their sexual experience, but PDE5 inhibitors are not standard treatments for premature ejaculation.'
    },
    {
      q: 'Can I take ED pills every day?',
      a: 'Some medications—particularly low-dose tadalafil (2.5mg or 5mg)—are prescribed for daily use. However, daily dosing is not appropriate for everyone; your medical history, other prescriptions, and reason for treatment must be reviewed by a clinician.'
    },
    {
      q: 'Are over-the-counter ED pills safe?',
      a: 'Products marketed as over-the-counter ED pills vary widely. In many countries, PDE5 inhibitors require a prescription, while supplements sold for sexual enhancement may lack strong evidence or consistent quality controls. Avoid any product with secret ingredients, exaggerated promises, or unclear manufacturing details.'
    }
  ];

  return (
    <div className="space-y-12 text-[#d4d1c9] leading-relaxed text-base sm:text-lg">
      {/* INTRO SECTION */}
      <section id="pills-intro" className="scroll-mt-24 space-y-6">
        <p className="text-lg sm:text-xl text-[#fbf9f4] font-serif italic border-b border-white/10 pb-4">
          Introduction: The Little Tablet in Every Nightstand
        </p>

        <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#dfc58b] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
          There was a time when erectile dysfunction was something many men dealt with in silence. If you struggled to get or maintain an erection, you might have assumed it was simply part of getting older—or blamed stress, relationship friction, or low confidence. Because the topic felt uncomfortable, many men avoided bringing it up with a doctor.
        </p>

        <p>
          Today, erectile dysfunction pills are widely available, and millions of men use them to reduce frustration, lower bedroom stress, and restore comfort during intimacy. Yet having easy access to medication does not mean you should take it without understanding how it works.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-base text-[#dfc58b]">
            Six Essential Questions Every Man Should Answer Before Taking an ED Pill:
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#cac5be]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>What exactly does an ED pill do inside the body?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Is Viagra better than Cialis?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>What is the difference between 25mg, 50mg, and 100mg?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Why does a pill sometimes work perfectly and fail another night?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Can you become dependent on ED medication?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Are natural ED pills actually effective?</span>
            </li>
          </ul>
        </div>

        <p>
          This guide answers those questions in clear language—comparing the major prescription options, explaining typical dosages and absorption timing, detailing side effects and drug-interaction warnings, and evaluating natural alternatives without pretending supplements are miracle cures.
        </p>
      </section>

      {/* CHAPTER 1: FOUR MAIN CATEGORIES */}
      <section id="pills-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Four Main Categories of ED Pills
        </h2>

        <p>
          Not every product advertised as an erectile dysfunction pill contains the same compounds or carries the same level of clinical evidence and oversight. Almost all products fall into four distinct categories:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Category 01</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">On-Demand Prescription Pills</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Taken prior to anticipated sexual activity (about 15 to 60 minutes beforehand depending on the drug). Includes <strong className="text-[#fbf9f4]">Sildenafil (Viagra)</strong>, <strong className="text-[#fbf9f4]">Tadalafil (Cialis)</strong>, <strong className="text-[#fbf9f4]">Vardenafil (Levitra)</strong>, and <strong className="text-[#fbf9f4]">Avanafil (Stendra)</strong>—all PDE5 inhibitors that support blood flow during sexual stimulation.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Category 02</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Daily Low-Dose Prescription Pills</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Daily tadalafil (commonly <strong className="text-[#fbf9f4]">2.5mg or 5mg</strong> once daily) maintains a steady baseline level in the bloodstream for greater spontaneity—and is also prescribed for certain urinary symptoms of an enlarged prostate. Daily dosing is not automatically superior to on-demand use; the right choice depends on your health and preferences.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Category 03</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Natural Nutritional Supplements</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Formulas containing amino acids, minerals, vitamins, or botanicals such as <strong className="text-[#fbf9f4]">L-Citrulline, Korean Red Ginseng, Zinc, Magnesium, Maca,</strong> and <strong className="text-[#fbf9f4]">Ashwagandha</strong>. While studied for circulation or general wellness, they are not proven equivalents to prescription PDE5 therapy.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#251518] border border-rose-500/35 space-y-2.5">
            <div className="text-xs font-mono text-rose-300 uppercase flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Category 04 · High Safety Risk</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Counterfeit &amp; Unregulated Enhancement Pills</h3>
            <p className="text-xs sm:text-sm text-[#f3d1d4]">
              Exaggerated convenience-store or online pills (such as Rhino or Black Mamba brands) frequently test positive for <strong className="text-white">undeclared sildenafil-like pharmaceuticals</strong> at unpredictable doses. This poses severe cardiovascular danger, especially alongside blood pressure or nitrate drugs.
            </p>
          </div>
        </div>

        {/* INTERLINK: OTC ED TREATMENTS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Non-Prescription &amp; Counterfeit Risks</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Over-the-Counter ED Treatments: Eroxon Gel, Gas-Station Pills &amp; FDA Warnings
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn how regulated OTC topicals compare against hidden-drug sexual enhancement tablets.
            </div>
          </div>
          <Link
            to="/blog/over-the-counter-erectile-dysfunction-treatments-guide"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read OTC ED Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 2: THE BIG FOUR COMPARED */}
      <section id="pills-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Big Four Prescription ED Pills Compared
        </h2>

        <p>
          Understanding how Sildenafil, Tadalafil, Vardenafil, and Avanafil differ in onset window, active duration, dosages, and meal sensitivity helps you have a practical conversation with your healthcare professional.
        </p>

        {/* FIGURE 1: DOSAGE & COMPARISON VISUAL */}
        {post.images?.dosageComparison && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.dosageComparison}
              alt="Four distinct pharmaceutical tablets and apothecary vials arranged cleanly on dark stone representing Sildenafil, Tadalafil, Vardenafil, and Avanafil"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Four Major PDE5 Formulations.</strong> Despite belonging to the same drug family, differences in absorption speed, food sensitivity, and half-life shape how each prescription fits real life.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Pharmacokinetics</span>
            </figcaption>
          </figure>
        )}

        {/* COMPARISON TABLE */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12141e]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#181b2a] border-b border-white/10 text-[#dfc58b]">
                <th className="py-3 px-4 font-bold">Medication</th>
                <th className="py-3 px-4 font-bold">Typical Onset</th>
                <th className="py-3 px-4 font-bold">Approximate Duration</th>
                <th className="py-3 px-4 font-bold">Food Considerations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[#cac5be] tabular-nums">
              <tr>
                <td className="py-3 px-4 font-bold text-[#fbf9f4]">Sildenafil (Viagra)</td>
                <td className="py-3 px-4">Around 30–60 minutes</td>
                <td className="py-3 px-4">Around 4 hours</td>
                <td className="py-3 px-4">Heavy meals can delay absorption</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-[#fbf9f4]">Tadalafil (Cialis)</td>
                <td className="py-3 px-4">Around 30–120 minutes</td>
                <td className="py-3 px-4">Up to 36 hours</td>
                <td className="py-3 px-4">Food has little effect</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-[#fbf9f4]">Vardenafil (Levitra)</td>
                <td className="py-3 px-4">Around 30–60 minutes</td>
                <td className="py-3 px-4">Around 4–5 hours</td>
                <td className="py-3 px-4">Food may affect some formulations</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-[#fbf9f4]">Avanafil (Stendra)</td>
                <td className="py-3 px-4">Around 15–30 minutes</td>
                <td className="py-3 px-4">Several hours</td>
                <td className="py-3 px-4">Can be taken with or without food</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs sm:text-sm text-[#8e909a]">
          These ranges are approximate averages, not guarantees. Remember that the window a medication stays active is <strong className="text-[#fbf9f4]">not</strong> the duration of a single continuous erection.
        </p>

        {/* INTERACTIVE PILL PROFILE EXPLORER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#dfc58b] uppercase tracking-wider">
            <Pill className="w-4 h-4 text-[#c5a059]" />
            <span>Interactive Dosage &amp; Profile Explorer</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { id: 'sildenafil', label: 'Sildenafil (Viagra)' },
              { id: 'tadalafil', label: 'Tadalafil (Cialis)' },
              { id: 'vardenafil', label: 'Vardenafil (Levitra)' },
              { id: 'avanafil', label: 'Avanafil (Stendra)' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPill(tab.id)}
                className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer whitespace-nowrap truncate ${
                  selectedPill === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
                {activePill.name}
              </h3>
              <span className="text-xs text-[#dfc58b] font-semibold">{activePill.nickname}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm tabular-nums">
              <div className="p-3 rounded-lg bg-[#141624] border border-white/5">
                <div className="text-[#8e909a] text-[11px]">Standard Doses</div>
                <div className="font-semibold text-[#fbf9f4] mt-0.5">{activePill.doses}</div>
              </div>
              <div className="p-3 rounded-lg bg-[#141624] border border-white/5">
                <div className="text-[#8e909a] text-[11px]">Typical Onset</div>
                <div className="font-semibold text-[#fbf9f4] mt-0.5">{activePill.onset}</div>
              </div>
              <div className="p-3 rounded-lg bg-[#141624] border border-white/5">
                <div className="text-[#8e909a] text-[11px]">Active Window</div>
                <div className="font-semibold text-[#fbf9f4] mt-0.5">{activePill.duration}</div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#cac5be]">
              <strong className="text-[#dfc58b]">Food impact:</strong> {activePill.foodNote}
            </p>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              <strong className="text-[#fbf9f4]">Who it may suit:</strong> {activePill.bestFor}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm sm:text-base">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#dfc58b]">1. Sildenafil (Viagra): 25mg, 50mg &amp; 100mg</h3>
            <p className="text-[#cac5be]">
              Commonly started at 50mg about one hour before sexual activity, with lower doses (25mg) used depending on age, medications, or health status, and 100mg when prescribed. Because a heavy, high-fat meal slows absorption, many men find sildenafil more predictable away from rich dinners.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#dfc58b]">2. Tadalafil (Cialis): On-Demand vs. Daily</h3>
            <p className="text-[#cac5be]">
              Prescribed either on-demand (typically 10mg or 20mg) or daily (2.5mg or 5mg) with effects lasting up to 36 hours during sexual stimulation. Some men experience temporary back pain or muscle aches—any severe or persistent pain should be reviewed with a doctor.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#dfc58b]">3. Vardenafil (Levitra) &amp; 4. Avanafil (Stendra)</h3>
            <p className="text-[#cac5be]">
              Vardenafil (5mg, 10mg, 20mg) offers a familiar on-demand option; if one PDE5 inhibitor isn&apos;t effective, discuss switching with your prescriber rather than raising doses yourself. Avanafil (50mg, 100mg, 200mg) may act faster (15–30 minutes), though faster onset does not make it risk-free—all side effects and interactions still apply.
            </p>
          </div>
        </div>

        {/* INTERLINK: WEANING OFF & MEDICATION RISKS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <HeartPulse className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Deep Dive on Prescriptions &amp; Alternatives</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Erectile Dysfunction Medication: Hidden Risks, Injections &amp; How to Wean Off Safely
            </div>
            <div className="text-xs text-[#8e909a]">
              Explore why pills lose effectiveness, alternative clinical therapies, and a doctor-guided exit plan.
            </div>
          </div>
          <Link
            to="/blog/erectile-dysfunction-medication-how-it-works-types-risks-wean-off"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Medication Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 3: HOW ED PILLS WORK */}
      <section id="pills-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          How ED Pills Work Inside Your Body
        </h2>

        <p>
          An erection begins in the brain and nervous system. Sexual stimulation triggers nitric oxide release inside penile tissue, elevating a chemical messenger called <strong className="text-[#fbf9f4]">cyclic GMP (cGMP)</strong>. That messenger relaxes smooth muscle in the penis so blood can fill the erectile chambers, creating pressure that slows venous outflow and firms the erection.
        </p>

        <p>
          Normally, an enzyme called <strong className="text-[#dfc58b]">PDE5</strong> breaks down cGMP. Prescription PDE5 inhibitors temporarily block that breakdown so cGMP stays active longer—amplifying your body&apos;s natural erection signal rather than forcing an artificial response.
        </p>

        {/* FIGURE 2: NITRIC OXIDE & CGMP MECHANISM */}
        {post.images?.cgmpMechanism && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.cgmpMechanism}
              alt="Biomedical illustration of nitric oxide and cGMP signaling relaxing vascular smooth muscle to increase blood flow"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: The Nitric Oxide → cGMP Pathway.</strong> Sexual arousal initiates nitric oxide release; PDE5 inhibitors preserve cGMP so vascular smooth muscle remains relaxed for fuller inflow.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Cellular Mechanism</span>
            </figcaption>
          </figure>
        )}

        <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-4">
          <div className="font-serif font-bold text-lg text-[#dfc58b] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#c5a059]" />
            <span>What Happens After You Take a Pill?</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-1">
              <div className="font-mono text-[#c5a059] font-bold">First 15–30 Minutes</div>
              <p className="text-[#cac5be]">
                The tablet dissolves and absorption begins, shaped by drug formulation, recent meals, and individual metabolism.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-1">
              <div className="font-mono text-[#c5a059] font-bold">Around 30–120 Minutes</div>
              <p className="text-[#cac5be]">
                Blood concentration nears peak levels depending on the specific medication, making the compound ready to assist blood flow.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-1">
              <div className="font-mono text-[#c5a059] font-bold">During Sexual Stimulation</div>
              <p className="text-[#cac5be]">
                Your brain and nerves still initiate arousal; the pill preserves the chemical messengers that keep smooth muscle relaxed.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-1">
              <div className="font-mono text-[#c5a059] font-bold">Over the Following Hours</div>
              <p className="text-[#cac5be]">
                The drug is gradually cleared—shorter for sildenafil and vardenafil, far longer for tadalafil.
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#dfc58b] font-semibold">
            Key takeaway: ED pills are not aphrodisiacs and do not create sexual desire on their own—you still need mental and physical stimulation.
          </p>
        </div>
      </section>

      {/* CHAPTER 4: FIVE REASONS ED PILLS FAIL */}
      <section id="pills-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Five Reasons Erectile Dysfunction Pills Sometimes Fail
        </h2>

        <p>
          Taking a tablet and seeing disappointing results is discouraging, yet one off attempt rarely means your body is broken. Look closely at these five common culprits:
        </p>

        <div className="space-y-3 text-sm sm:text-base">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-[#fbf9f4]">1. You Took It After a Heavy Meal</h3>
            <p className="text-[#cac5be] text-xs sm:text-sm">
              A large, fatty dinner can significantly delay the absorption of sildenafil and certain other tablets, pushing peak effect well past when you expected it.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-[#fbf9f4]">2. You Drank Too Much Alcohol</h3>
            <p className="text-[#cac5be] text-xs sm:text-sm">
              Heavy alcohol dampens nerve signaling and sexual responsiveness while amplifying dizziness and blood-pressure drops alongside PDE5 medication.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-[#fbf9f4]">3. Performance Anxiety Took Over</h3>
            <p className="text-[#cac5be] text-xs sm:text-sm">
              Monitoring yourself (&ldquo;Is it working? What if I go soft?&rdquo;) triggers a fight-or-flight adrenaline surge that shuts down arousal—even when the medication is active in your bloodstream.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-[#fbf9f4]">4. You Expected an Erection Without Stimulation</h3>
            <p className="text-[#cac5be] text-xs sm:text-sm">
              Swallowing a tablet and waiting passively without touch, intimacy, or mental arousal rarely produces an erection because nitric oxide release still depends on stimulation.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-[#fbf9f4]">5. An Underlying Health Problem Is Interfering</h3>
            <p className="text-[#cac5be] text-xs sm:text-sm">
              Hypertension, diabetes, high cholesterol, hormonal shifts, cardiovascular disease, or interacting prescriptions can blunt medication response. Never keep escalating your dose on your own—get evaluated properly.
            </p>
          </div>
        </div>

        {/* INTERLINKS: PSYCHOLOGY & ED TESTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Overcoming Spectatoring</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Psychology of Stamina: Rewiring Performance Anxiety
              </div>
              <div className="text-xs text-[#8e909a]">
                Stop treating intimacy like an exam and break the adrenaline loop that blocks pill response.
              </div>
            </div>
            <Link
              to="/blog/the-psychology-of-stamina-rewiring-brain-performance"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Psychology Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Root-Cause Screening</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Complete Guide to ED Tests: IIEF-5, Morning Wood &amp; Labs
              </div>
              <div className="text-xs text-[#8e909a]">
                Pinpoint whether blood flow, HbA1c, hormones, or anxiety is behind inconsistent results.
              </div>
            </div>
            <Link
              to="/blog/complete-guide-erectile-dysfunction-tests-home-lab-root-cause"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read ED Tests Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* MID-ARTICLE BOOK PROMO: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Do not rely solely on trial-and-error pills. Discover Michael Manning's all-natural vascular and lifestyle system inside E.D. Elixir to support stronger blood flow, reliable firmness, and lasting confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />
      </section>

      {/* CHAPTER 5: SIDE EFFECTS & SAFETY RED FLAGS */}
      <section id="pills-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Side Effects of Erectile Dysfunction Pills and Safety Red Flags
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs sm:text-sm">
          {[
            { title: 'Headaches', desc: 'Mild to noticeable throbbing from systemic blood vessel dilation.' },
            { title: 'Facial Flushing', desc: 'Warmth or redness across the face, neck, or chest.' },
            { title: 'Nasal Congestion', desc: 'Temporary blocked or stuffy nose from dilated nasal vessels.' },
            { title: 'Indigestion', desc: 'Heartburn or mild upper stomach discomfort.' },
            { title: 'Back & Muscle Pain', desc: 'Temporary aches most often noted after tadalafil.' },
            { title: 'Visual Changes', desc: 'Occasional brief colour shifts or blurred vision (more noted with sildenafil).' }
          ].map((item) => (
            <div key={item.title} className="p-4 rounded-xl bg-[#131520] border border-white/10 space-y-1">
              <div className="font-serif font-bold text-[#dfc58b]">{item.title}</div>
              <p className="text-xs text-[#a4a7b5]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-[#271518] border border-rose-500/45 space-y-4">
          <div className="flex items-center gap-2 text-rose-300 font-serif font-bold text-lg">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>Four Serious Safety Warnings You Must Never Ignore</span>
          </div>

          <ol className="space-y-3 text-xs sm:text-sm text-[#f4d4d7] list-decimal pl-5">
            <li>
              <strong className="text-white">Never Combine ED Pills With Nitrates:</strong> Combining PDE5 inhibitors with nitrate chest-pain drugs (such as nitroglycerin) or recreational nitrites (&ldquo;poppers&rdquo;) can cause a dangerous, life-threatening plunge in blood pressure.
            </li>
            <li>
              <strong className="text-white">Priapism (Erection Lasting Over 4 Hours):</strong> Even if painless, an erection lasting 4 hours or longer is a medical emergency that can permanently injure penile tissue. Go to an emergency department immediately.
            </li>
            <li>
              <strong className="text-white">Sudden Vision or Hearing Loss:</strong> Stop taking the medication and seek urgent medical care immediately if sudden vision or hearing loss occurs.
            </li>
            <li>
              <strong className="text-white">Dangerous Blood Pressure Drops &amp; Chest Pain:</strong> Alpha-blockers and certain blood pressure medicines can interact with PDE5 inhibitors—share every medication and supplement with your prescriber. If chest pain arises during sex, stop, call emergency care, and tell paramedics which ED pill you took and when before receiving any nitrates.
            </li>
          </ol>
        </div>
      </section>

      {/* CHAPTER 6: ARE THERE REAL NATURAL ED PILLS? */}
      <section id="pills-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Are There Real Natural ED Pills?
        </h2>

        <p>
          Many men prefer starting with a natural option rather than a prescription. While several ingredients have been studied for circulation or sexual wellbeing, &ldquo;natural&rdquo; does not automatically guarantee safety or clinical equivalence to prescription PDE5 therapy.
        </p>

        {/* FIGURE 3: NATURAL FOUNDATIONS */}
        {post.images?.naturalFoundations && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.naturalFoundations}
              alt="Fresh beetroot, leafy greens, Korean ginseng root, pumpkin seeds, walnuts, and botanical capsules on dark slate"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Whole-Food Nutrients &amp; Studied Botanicals.</strong> Ingredients like L-Citrulline, Panax ginseng, zinc, and magnesium can support nutritional balance, though they cannot replace medical diagnosis or guarantee medication-free erections.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Natural Foundations</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">L-Citrulline</h3>
            <p className="text-[#cac5be]">
              An amino acid converted into L-arginine to support nitric oxide synthesis. Small trials suggest mild benefit in select men, though research remains limited with no universally proven ED dosage.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">Korean Red Ginseng</h3>
            <p className="text-[#cac5be]">
              Contains active ginsenosides explored for circulation and sexual function, with mixed results and limited evidence—and potential interactions with blood thinners and diabetes medications.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">Zinc &amp; Magnesium</h3>
            <p className="text-[#cac5be]">
              Zinc supports hormone and immune function when correcting a deficiency, while excess zinc causes nausea and copper depletion. Magnesium supports muscle/nerve health but is not a standalone ED cure.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">Maca &amp; Ashwagandha</h3>
            <p className="text-[#cac5be]">
              Marketed for libido, stress resilience, and energy. Limited studies point to general wellbeing support, but specific evidence for reversing ED is insufficient and interactions can occur.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#161926] border border-[#c5a059]/35 text-xs sm:text-sm text-[#e6e1d5]">
          <strong className="text-[#dfc58b]">The Honest Difference:</strong> Prescription PDE5 inhibitors carry robust clinical trial backing for erectile dysfunction, whereas dietary supplements vary widely in purity and evidence. Always check supplements with your doctor if you take heart, diabetes, or blood pressure medicine.
        </div>

        {/* INTERLINK: BEST NATURAL SUPPLEMENTS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Evidence-Based Supplement Breakdown</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Best Natural Supplements for Erectile Dysfunction: Herbs, Minerals &amp; Vitamins
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare clinical research on L-Citrulline, Pycnogenol, Vitamin D3, Ginseng, and overhyped herbs.
            </div>
          </div>
          <Link
            to="/blog/best-natural-supplements-erectile-dysfunction-guide"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Supplements Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 7: GENERIC ED PILLS */}
      <section id="pills-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Generic ED Pills: Are They as Good as Brand Names?
        </h2>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3 text-sm sm:text-base">
          <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-[#c5a059]" />
            <span>Same Active Compound—Provided the Pharmacy Is Legitimate</span>
          </div>
          <p className="text-[#cac5be]">
            Approved generic <strong className="text-[#fbf9f4]">sildenafil</strong> contains the same active ingredient as Viagra, and generic <strong className="text-[#fbf9f4]">tadalafil</strong> contains the same active ingredient as Cialis. Regulated generics must satisfy strict standards for strength, purity, bioequivalence, and effectiveness—typically differing only in inactive fillers, tablet appearance, and lower cost.
          </p>
          <p className="text-xs sm:text-sm text-[#f3d1d4]">
            <strong className="text-white">Where you buy matters most:</strong> Only obtain prescription tablets through a licensed pharmacy and legitimate medical screening. Unverified sites selling &ldquo;prescription-strength&rdquo; pills without checks frequently ship contaminated or counterfeit tablets.
          </p>
        </div>
      </section>

      {/* CHAPTER 8: REDUCING PSYCHOLOGICAL DEPENDENCE */}
      <section id="pills-ch8" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          How to Reduce Psychological Dependence on ED Pills
        </h2>

        <p>
          PDE5 inhibitors are not physically addictive drugs and do not cause classic withdrawal. However, <strong className="text-[#fbf9f4]">psychological dependence</strong> is common: becoming so accustomed to having a pill on standby that you lose faith in your body without it. Before making any changes, separate why the drug was prescribed from confidence habits you can rebuild step by step:
        </p>

        {/* INTERACTIVE 4-STEP HABIT TRACKER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-serif font-bold text-lg text-[#dfc58b]">
              4-Step Confidence &amp; Foundation Checklist
            </div>
            <span className="text-xs font-mono text-[#c5a059] tabular-nums">
              {completedStepsCount}/4 Reviewed
            </span>
          </div>

          <div className="space-y-3">
            {[
              {
                key: 'prescriber',
                title: 'Step 1: Review Your Treatment With Your Prescriber',
                body: 'Confirm whether your medication is also treating urinary symptoms (tadalafil) or pulmonary hypertension (sildenafil), and discuss whether underlying health drivers have improved.'
              },
              {
                key: 'confidence',
                title: 'Step 2: Rebuild Confidence Without Turning Sex Into a Test',
                body: 'Shift focus back to affection, touch, communication, and mutual pleasure rather than grading firmness—consider psychosexual counselling or CBT if anxiety persists.'
              },
              {
                key: 'breathwork',
                title: 'Step 3: Practise Slow Relaxation & Breathwork',
                body: 'Inhale gently through your nose for 4 seconds and exhale slowly for 6–8 seconds over several minutes while softening your shoulders and abdomen to lower tension.'
              },
              {
                key: 'lifestyle',
                title: 'Step 4: Support Vascular Health & Pelvic Floor Assessment',
                body: 'Consistent exercise, restorative sleep, balanced nutrition, avoiding smoking, and moderating alcohol nourish blood vessels. If pelvic tightness exists, consult a pelvic health physiotherapist—not every man needs more Kegels.'
              }
            ].map((step) => {
              const checked = stepChecked[step.key];
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => toggleStep(step.key)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    checked
                      ? 'bg-[#c5a059]/15 border-[#c5a059]/60'
                      : 'bg-[#0e1018] border-white/10 hover:border-white/25'
                  }`}
                >
                  <CheckCircle2
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      checked ? 'text-[#c5a059]' : 'text-[#5b5e6d]'
                    }`}
                  />
                  <div className="space-y-1">
                    <div className="font-serif font-bold text-sm sm:text-base text-[#fbf9f4]">
                      {step.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#b8b5ab]">{step.body}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* INTERLINKS: BREATHWORK, PELVIC FLOOR, LIFESTYLE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Autonomic Calm</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Breath of Stamina: Arousal Control Breathwork
              </div>
            </div>
            <Link
              to="/blog/the-breath-of-stamina-arousal-control-breathwork"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Breathwork Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Pelvic Muscle Balance</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Pelvic Floor Control &amp; Reverse Kegels
              </div>
            </div>
            <Link
              to="/blog/pelvic-floor-reverse-kegel-stamina"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Pelvic Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Daily Habits</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Stamina Lifestyle: Daily Habits &amp; Sleep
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

        {/* INTERLINK: ICD-10 CODES GUIDE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Diagnosis Paperwork &amp; Insurance Coverage</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction ICD-10 Codes: N52.9, N52.01 &amp; Insurance
            </div>
            <div className="text-xs text-[#8e909a]">
              Understand the diagnosis codes on your summary and how health plans evaluate generic pills, labs, and specialist care.
            </div>
          </div>
          <Link
            to="/blog/complete-guide-erectile-dysfunction-icd-10-codes-diagnosis-insurance"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read ICD-10 Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* INTERLINK: ED TREATMENTS RANKED */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <HeartPulse className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Comparing All Treatment Tiers</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Best Erectile Dysfunction Treatments Ranked: Natural Fixes to Modern Medicine
            </div>
            <div className="text-xs text-[#8e909a]">
              See how oral pills stack up against lifestyle repair, pelvic therapy, shockwave evidence, injections, and implants.
            </div>
          </div>
          <Link
            to="/blog/best-erectile-dysfunction-treatments-ranked-natural-to-medical"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Treatments Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 9: FAQ */}
      <section id="pills-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 9
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Frequently Asked Questions About Erectile Dysfunction Pills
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
      </section>

      {/* CONCLUSION + BOOK PROMO */}
      <section id="pills-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: Reclaiming Confidence Without Ignoring Your Health
          </h2>
          <p className="text-[#cac5be]">
            Erectile dysfunction pills have helped millions of men overcome frustrating setbacks, and there is no shame in using an appropriately prescribed treatment. Yet medication is only one piece of a much broader picture that includes cardiovascular health, blood sugar, hormones, sleep, stress, movement, and mental wellbeing.
          </p>
          <p className="text-[#cac5be]">
            If erection difficulties persist, do not assume taking a stronger pill is the only path forward—get a proper medical assessment. And if your goal is reducing reliance on ED tablets, build supportive daily health habits alongside your healthcare professional rather than forcing risky self-tests.
          </p>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            The aim is not proving you can perform without medication at any cost—it is building a healthy, satisfying sex life and feeling confident about every choice you make.
          </p>
        </div>

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Want to look beyond prescription tablets and nourish stronger circulation naturally? Explore Michael Manning's complete step-by-step protocol inside E.D. Elixir to support healthier blood flow, firmer erections, and lasting bedroom confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This guide is for informational purposes only and is not a substitute for prescribed medical care. Never stop or alter prescription ED medication without consulting your healthcare professional.
        </p>
      </section>
    </div>
  );
}
