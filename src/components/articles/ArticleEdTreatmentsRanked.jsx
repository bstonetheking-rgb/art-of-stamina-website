import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Compass,
  HeartPulse,
  HelpCircle,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wind
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleEdTreatmentsRanked({ post }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('lifestyle');
  const [selectedSituation, setSelectedSituation] = useState('vascular');
  const [planChecklist, setPlanChecklist] = useState({
    cardioActivity: false,
    balancedDiet: false,
    pelvicAssessment: false,
    anxietyCalm: false,
    doctorEval: false
  });

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const togglePlanItem = (key) => {
    setPlanChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checkedPlanCount = Object.values(planChecklist).filter(Boolean).length;

  const treatmentCategories = {
    lifestyle: {
      name: 'Lifestyle & Physical Habits',
      role: 'Foundational Root Support',
      evidence: 'Strong cardiovascular & metabolic backing',
      examples: 'Brisk 30-min walking, vascular nutrition, smoking cessation, weight management, sleep & pelvic floor coordination',
      reality:
        'May not produce overnight changes, yet addresses systemic circulation, insulin sensitivity, and energy—supporting overall sexual function long-term.'
    },
    psychological: {
      name: 'Psychological & Behavioral Care',
      role: 'Mind–Body Arousal Reset',
      evidence: 'Strong clinical support for anxiety-linked ED',
      examples: 'Sex therapy, cognitive behavioral therapy (CBT), Sensate Focus exercises, comfortable slow breathing',
      reality:
        'Essential when performance anxiety, spectatoring, depression, or relationship tension overrides otherwise healthy blood vessels—can also pair smoothly with medication.'
    },
    medication: {
      name: 'Prescription Oral PDE5 Pills',
      role: 'Established First-Line Medical Aid',
      evidence: 'Highest-tier clinical trial validation',
      examples: 'Sildenafil (Viagra), Tadalafil (Cialis, on-demand or daily), Vardenafil, Avanafil',
      reality:
        'Reliably enhances nitric-oxide smooth-muscle relaxation during sexual stimulation. Symptom relief does not fix underlying diabetes or vascular plaque, and nitrates remain strictly contraindicated.'
    },
    procedures: {
      name: 'Clinical Procedures (Li-ESWT)',
      role: 'Investigative Vascular Modality',
      evidence: 'Mixed / ongoing research',
      examples: 'Low-intensity extracorporeal shockwave therapy administered via specialized urology devices',
      reality:
        'Some mild-to-moderate vascular patients see improvements, yet protocols vary widely, durability is unconfirmed, and it is NOT an established permanent cure.'
    },
    advanced: {
      name: 'Advanced Urologic Interventions',
      role: 'Non-Responder & Post-Surgical Options',
      evidence: 'High mechanical/physiological efficacy under specialist supervision',
      examples: 'Intracavernosal injections (e.g., Trimix), vacuum erection devices (VEDs), inflatable penile implants',
      reality:
        'Effective even after nerve injury, prostatectomy, or pill non-response—injections require priapism precautions and implants are surgical mechanical solutions rather than natural tissue restoration.'
    }
  };

  const activeCat = treatmentCategories[selectedCategory];

  const situationMatcher = [
    {
      id: 'vascular',
      situation: 'Weaker erections alongside high blood pressure or diabetes',
      contributing: 'Vascular or metabolic impairment limiting arterial blood inflow and endothelial nitric oxide',
      treatments: 'Medical assessment, daily brisk walking & vascular nutrition, and prescribed PDE5 medication if cleared.'
    },
    {
      id: 'partnered',
      situation: 'Difficulties mainly during partnered intimacy (solo or sleep stays stronger)',
      contributing: 'Performance anxiety, spectatoring pressure, or relationship stress activating sympathetic adrenaline',
      treatments: 'Counseling, sex therapy, Sensate Focus touch exercises, unhurried breathing, and temporary medication when appropriate.'
    },
    {
      id: 'pelvic',
      situation: 'Pelvic pain, discomfort, or persistent lower-pelvis muscle tension',
      contributing: 'Overactive or poorly coordinated pelvic floor musculature',
      treatments: 'Clinical medical evaluation plus targeted assessment with a qualified pelvic health physiotherapist.'
    },
    {
      id: 'meds',
      situation: 'ED started shortly after beginning a new prescription medication',
      contributing: 'Possible drug side effect (such as certain antidepressants, antihypertensives, or hormone-modulating tablets)',
      treatments: 'Review timing, dose, or safe alternatives with your prescribing physician—never stop prescriptions abruptly.'
    },
    {
      id: 'nonresponder',
      situation: 'Oral ED medication (Viagra or Cialis) has failed to work adequately',
      contributing: 'Timing/meal errors, unaddressed low arousal, advancing underlying disease, or severe vascular/nerve ED',
      treatments: 'Confirm proper dosing technique, re-screen metabolic health, and discuss specialist second-line options with a urologist.'
    },
    {
      id: 'postop',
      situation: 'ED developed after prostate cancer surgery or serious pelvic injury',
      contributing: 'Nerve-bundle trauma or local pelvic blood-supply disruption',
      treatments: 'Early urology rehabilitation assessment, vacuum erection devices, penile injections, or surgical implants.'
    }
  ];

  const activeSituationObj =
    situationMatcher.find((item) => item.id === selectedSituation) || situationMatcher[0];

  const faqs = [
    {
      q: 'Is there a permanent cure for erectile dysfunction?',
      a: 'Sometimes erectile function improves dramatically when an underlying driver is resolved—such as tighter blood sugar control, quitting smoking, adjusting a culprit medication under medical care, or unwinding performance anxiety. However, no guaranteed permanent cure exists for every cause. Severe nerve damage or advanced arterial disease may need ongoing management, and while a penile implant delivers a durable mechanical result, it is not a biological cure.'
    },
    {
      q: 'Can walking for 30 minutes a day treat erectile dysfunction?',
      a: 'Consistent brisk walking supports cardiovascular fitness and endothelial function and may improve erectile quality—particularly when inactivity, excess weight, or metabolic risk factors play a role. It is a valuable daily habit rather than a guaranteed standalone cure, and long-term consistency matters more than expecting results within a fixed number of days.'
    },
    {
      q: 'What is the fastest-working ED treatment?',
      a: 'Among oral prescriptions, avanafil can begin working in roughly 15 to 30 minutes for some men, while sildenafil typically takes 30 to 60 minutes and tadalafil varies by regimen. Penile injections can produce an erection within minutes under medical training. The fastest option is not automatically the safest or best fit for every man.'
    },
    {
      q: 'Is testosterone therapy the best treatment for weak erections?',
      a: 'Only when clinical symptoms align with confirmed low testosterone on properly timed morning blood draws (typically repeated to verify). Low testosterone can lower libido and contribute to erection trouble, yet many men with ED have completely normal hormone levels. Testosterone therapy is not a general-purpose erection booster and can suppress fertility.'
    },
    {
      q: 'Can natural treatments replace Viagra or Cialis?',
      a: 'Exercise, vascular nutrition, better sleep, and stress or anxiety therapy can significantly help many men. However, over-the-counter supplements such as L-citrulline or herbal blends have far less consistent clinical evidence than prescription PDE5 inhibitors—and "natural" products can still interact with prescriptions or conceal undeclared drug compounds. Speak with your doctor before combining supplements with medical care.'
    }
  ];

  return (
    <div className="space-y-12 text-[#d4d1c9] leading-relaxed text-base sm:text-lg">
      {/* INTRO SECTION */}
      <section id="trt-intro" className="scroll-mt-24 space-y-6">
        <p className="text-lg sm:text-xl text-[#fbf9f4] font-serif italic border-b border-white/10 pb-4">
          Introduction: The Million-Dollar Question
        </p>

        <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#dfc58b] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
          When a man notices his erections are no longer as firm, dependable, or effortless as they once were, one question quickly moves to the front of his mind: <em>What is the best erectile dysfunction treatment?</em>
        </p>

        <p>
          Online, promises come from every direction—herbal capsules claiming overnight recovery, expensive acoustic-wave packages promising permanent blood-vessel renewal, or ads offering seven-day miracles. The reality is quieter and far more practical.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-[#c5a059]/35 space-y-3">
          <div className="font-serif font-bold text-base text-[#dfc58b]">
            Why There Is No Single &ldquo;Best&rdquo; ED Treatment for Every Man:
          </div>
          <p className="text-xs sm:text-sm text-[#cac5be]">
            Erectile dysfunction is a symptom rather than one uniform disease. It can stem from narrowed blood flow, diabetes, high blood pressure, medication side effects, hormonal shifts, nerve injury, stress, depression, relationship strain, or overactive pelvic muscles. The strongest treatment is the one matched directly to what is driving your symptoms:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm text-[#d4d1c9]">
            <li className="p-3 rounded-xl bg-[#0e1018] border border-white/10">
              <strong className="text-[#fbf9f4] block mb-0.5">Anxiety-Driven ED</strong>
              <span>Psychological support, Sensate Focus, and easing intimacy pressure.</span>
            </li>
            <li className="p-3 rounded-xl bg-[#0e1018] border border-white/10">
              <strong className="text-[#fbf9f4] block mb-0.5">Diabetes / Vascular ED</strong>
              <span>Medical management, lifestyle repair, and targeted prescription therapy.</span>
            </li>
            <li className="p-3 rounded-xl bg-[#0e1018] border border-white/10">
              <strong className="text-[#fbf9f4] block mb-0.5">Pelvic Tension</strong>
              <span>Assessment and tailored coordination work with a pelvic physiotherapist.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* CHAPTER 1: CATEGORIES + INTERACTIVE RANKING EXPLORER */}
      <section id="trt-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding the Five Categories of Erectile Dysfunction Treatment
        </h2>

        <p>
          Before comparing individual therapies, notice an essential distinction: some approaches support underlying health drivers over months, while others directly assist erections in the moment. Symptom-relieving medications are not &ldquo;inferior&rdquo;—helping a man regain reliable intimacy is valuable clinical care even while root health habits are rebuilt in parallel.
        </p>

        {/* INTERACTIVE TREATMENT SPECTRUM EXPLORER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#c5a059]" />
                <span>Interactive Treatment Spectrum Explorer</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fbf9f4]">
                Compare How Each Clinical Tier Works
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: 'lifestyle', label: 'Lifestyle & Physical' },
              { id: 'psychological', label: 'Psychological Care' },
              { id: 'medication', label: 'Oral PDE5 Pills' },
              { id: 'procedures', label: 'Shockwave (Li-ESWT)' },
              { id: 'advanced', label: 'Injections & Implants' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3 py-2 rounded-xl border font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h4 className="font-serif font-bold text-lg text-[#dfc58b]">{activeCat.name}</h4>
                <div className="text-xs text-[#8e909a]">{activeCat.role}</div>
              </div>
              <span className="text-xs font-mono text-[#fbf9f4]">{activeCat.evidence}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">Core Examples</div>
                <p className="text-[#cac5be]">{activeCat.examples}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">Clinical Reality</div>
                <p className="text-[#cac5be]">{activeCat.reality}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: LIFESTYLE FOUNDATION */}
      <section id="trt-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Lifestyle Changes — The Best Foundation for Long-Term Sexual Health
        </h2>

        <p>
          Because healthy erections rely directly on responsive arteries and endothelial signaling, daily habits that protect your heart also nourish long-term sexual reliability.
        </p>

        {/* FIGURE 1: CARDIOVASCULAR LIFESTYLE FOUNDATION */}
        {post.images?.lifestyleVascular && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.lifestyleVascular}
              alt="Matte black kettlebell, ceramic bowl of berries, walnuts, leafy greens, and brass stethoscope representing cardiovascular lifestyle therapy"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Daily Vascular Medicine.</strong> Regular brisk movement, antioxidant-rich whole foods, tobacco avoidance, and healthy metabolic weight build the circulatory foundation behind every ED therapy.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Foundational Care</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Regular Physical Activity</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Brisk 30-minute walks, swimming, or cycling most days of the week improve blood-vessel responsiveness and cardiovascular fitness. Build up gradually if starting from inactivity.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Vascular Nutrition</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Prioritize leafy greens, berries, citrus, beans, lentils, nuts, seeds, whole grains, and fish while trimming ultra-processed items, sugary drinks, and excess saturated fats.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Weight, Smoking &amp; Alcohol</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Quitting smoking is one of the highest-impact steps for protecting arterial health; moderating excess weight and heavy alcohol relieves metabolic and nervous-system drag.
            </p>
          </div>
        </div>

        <p className="text-sm text-[#a4a7b5]">
          <strong className="text-[#dfc58b]">Verdict:</strong> Lifestyle change is the unmatched long-term base—especially when metabolic or cardiovascular factors are present—though persistent symptoms still deserve medical evaluation.
        </p>

        {/* INTERLINKS: LIFESTYLE & NITRIC OXIDE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Daily Schedule</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Stamina Lifestyle: Daily Habits for Sleep &amp; Blood Flow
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

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Dietary Nitrates &amp; Endothelium</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Nitric Oxide Blueprint: Vascular Nutrition &amp; Performance Meals
              </div>
            </div>
            <Link
              to="/blog/nitric-oxide-blueprint-nutrition"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Nitric Oxide Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: PELVIC FLOOR PHYSICAL THERAPY */}
      <section id="trt-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Pelvic Floor Physical Therapy — When Muscle Coordination Matters
        </h2>

        <p>
          Pelvic floor muscles support the bladder, bowel, and erectile mechanics. Importantly, muscle weakness is not the only pattern: many men carry chronically tight, guarded pelvic muscles that cannot relax efficiently—which is why doing endless forceful Kegels can backfire.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3 text-xs sm:text-sm">
          <div className="font-serif font-bold text-base text-[#dfc58b]">
            What Qualified Pelvic Floor Physiotherapy May Include:
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[#cac5be] list-disc pl-5">
            <li>Targeted pelvic strengthening only when genuine weakness is confirmed</li>
            <li>Relaxation drills and gentle reverse Kegels paired with relaxed breathing (never forceful straining)</li>
            <li>Hip mobility, posture adjustments, and tension-habit retraining</li>
            <li>Coordinated timing drills tailored to whether muscles are weak, overactive, or uncoordinated</li>
          </ul>
          <p className="text-[#a4a7b5] pt-1">
            <strong className="text-[#dfc58b]">Verdict:</strong> Clinical studies note improved erectile outcomes for some men—especially alongside lifestyle care—though results vary and it is not a universal cure. Assessment by a trained pelvic health physiotherapist ensures you train what your muscles actually need.
          </p>
        </div>

        {/* INTERLINKS: PELVIC FLOOR GUIDES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Relaxation &amp; Control</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Pelvic Floor Control &amp; Reverse Kegels Masterclass
              </div>
            </div>
            <Link
              to="/blog/pelvic-floor-reverse-kegel-stamina"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Pelvic Floor Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Hips, Core &amp; Posture</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Pelvic Floor Synergy &amp; Functional Kinetic Chain Biomechanics
              </div>
            </div>
            <Link
              to="/blog/pelvic-floor-synergy-functional-kinetic-chain-stamina"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Biomechanics Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 4: LOW-INTENSITY SHOCKWAVE THERAPY */}
      <section id="trt-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Low-Intensity Shockwave Therapy (Li-ESWT) — Evidence vs. Clinic Hype
        </h2>

        <p>
          Low-intensity extracorporeal shockwave therapy applies controlled acoustic waves to erectile tissue, hypothesized to stimulate cellular repair pathways and micro-vessel formation in men with mild-to-moderate vascular ED.
        </p>

        {/* FIGURE 2: SHOCKWAVE ACOUSTIC BIOMEDICAL ILLUSTRATION */}
        {post.images?.shockwaveAcoustic && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.shockwaveAcoustic}
              alt="Biomedical illustration of gentle concentric acoustic waves radiating toward fine branching vascular capillaries and endothelial tissue"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Proposed Acoustic Micro-Vascular Mechanism (Li-ESWT).</strong> While research investigates angiogenic growth factors, real-world devices and durability remain inconsistent across trials.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Investigative Procedure</span>
            </figcaption>
          </figure>
        )}

        <div className="p-5 rounded-2xl bg-[#251518] border border-rose-500/35 flex items-start gap-3 text-xs sm:text-sm text-[#f3d1d4]">
          <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-white">Cautionary Clinical Verdict on Shockwave Clinics</div>
            <p>
              Studies vary widely in acoustic devices, pulse counts, and patient selection, and long-term durability is uncertain. Major urological guidelines treat Li-ESWT cautiously—it is <strong>not an established permanent cure</strong>. Be skeptical of clinics advertising guaranteed results or permanent freedom from medication without reviewing device data and costs with a qualified urologist.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 5: PRESCRIPTION ORAL MEDICATION */}
      <section id="trt-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Prescription Oral Medication (PDE5 Inhibitors) — Most Established Relief
        </h2>

        <p>
          Oral PDE5 inhibitors remain the most extensively proven medical treatments for erectile dysfunction. They amplify natural nitric-oxide smooth-muscle relaxation during arousal—meaning sexual stimulation is still required.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Tadalafil (Cialis)</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Offers up to an ~36-hour window of easier responsiveness when stimulated, with on-demand and daily low-dose options—and is also approved in many regions for BPH urinary symptoms.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Sildenafil (Viagra)</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Typically begins working within 30–60 minutes and lasts roughly four hours. Heavy, high-fat meals can slow absorption, so many men take it away from large dinners.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Vardenafil &amp; Avanafil</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Established alternatives selected according to individual side effects and timing preferences—avanafil can begin working faster (15–30 minutes) in some users.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#141724] border border-amber-500/30 text-xs sm:text-sm text-[#e8decb] space-y-1.5">
          <div className="font-bold text-[#dfc58b] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
            <span>Critical Safety Rule &amp; Verdict</span>
          </div>
          <p>
            Common side effects include headaches, flushing, congestion, indigestion, and dizziness. <strong>Never combine PDE5 pills with nitrate heart medications or recreational nitrites (&ldquo;poppers&rdquo;)</strong> due to dangerous blood-pressure drops. Using prescribed pills is not a sign of weakness and does not condemn you to lifelong use.
          </p>
        </div>

        {/* INTERLINKS: ED PILLS & ED MEDICATION GUIDES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Dosages &amp; Generics</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Complete Guide to ED Pills: Dosages, Timing &amp; Natural Alternatives
              </div>
            </div>
            <Link
              to="/blog/complete-guide-erectile-dysfunction-pills-types-dosages-side-effects-natural-alternatives"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read ED Pills Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Weaning &amp; Long-Term Plan</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                ED Medication: How It Works, Risks &amp; Weaning Off Safely
              </div>
            </div>
            <Link
              to="/blog/erectile-dysfunction-medication-how-it-works-types-risks-wean-off"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Medication Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* MID-ARTICLE BOOK PROMO: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Want to pair sound medical awareness with an actionable daily protocol? Discover Michael Manning's structured all-natural blueprint inside E.D. Elixir designed to nourish circulation, support firmer erections, and rebuild natural bedroom confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />
      </section>

      {/* CHAPTER 6: PERFORMANCE ANXIETY & PSYCHOLOGICAL ED */}
      <section id="trt-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Treating Performance Anxiety and Psychological ED
        </h2>

        <p>
          Stress, depression, relationship friction, and fear of disappointing a partner can interrupt arousal even when blood vessels are healthy. Anxiety-related ED is physically real: worrying makes you monitor your performance rather than enjoy touch, activating stress hormones that work against erection.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Comfortable Breathing</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Gentle nasal inhales followed by slightly longer, unhurried exhales help settle physical tension without turning breathing into another rigid performance rule.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Sensate Focus</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Structured touch exercises from sex therapy take penetration off the table temporarily so partners reconnect with pleasant sensations without scorekeeping.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Counseling &amp; Therapy</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Working with a qualified therapist or sex counselor—and pairing counseling with medication when helpful—resolves entrenched performance loops safely.
            </p>
          </div>
        </div>

        {/* INTERLINKS: PSYCHOLOGY & BREATHWORK */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Brain className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Breaking Spectatoring</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Psychology of Stamina: Rewiring Performance Anxiety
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
                <Wind className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Down-Regulation</span>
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
        </div>
      </section>

      {/* CHAPTER 7: ADVANCED TREATMENTS */}
      <section id="trt-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Advanced Medical Treatments — Injections, Vacuum Devices &amp; Implants
        </h2>

        <p>
          When oral pills do not deliver reliable results—or when severe diabetes, nerve trauma, or prostate surgery is involved—urologists offer effective second- and third-line options.
        </p>

        {/* FIGURE 3: CLINICAL UROLOGY INTERVENTIONS */}
        {post.images?.clinicalSpectrum && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.clinicalSpectrum}
              alt="Brushed steel clinical medical tray with amber glass vial, precision diagnostic instruments, and charcoal medical ledger"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Specialist Second- and Third-Line Care.</strong> Prescribed penile injections, vacuum erection devices, and surgical implants provide proven solutions when oral tablets fall short.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Urology Specialist Care</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Penile Injections (e.g., Trimix)</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Prescribed medication placed into erectile tissue with a tiny needle relaxes smooth muscle directly and works even when oral pills fail. Requires medical dosing training; an erection lasting 4+ hours (priapism) is an emergency.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Vacuum Erection Devices</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              A non-surgical pump cylinder draws blood into the penis and uses a constriction ring at the base to hold rigidity—helpful for men avoiding medications or recovering post-surgery.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Inflatable Penile Implants</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Two internal cylinders, a scrotal pump, and a fluid reservoir deliver high patient satisfaction when medical options fail. Surgery carries infection or mechanical risks and is a mechanical rather than biological solution.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 8: MATCHING TREATMENT TO SITUATION */}
      <section id="trt-ch8" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Best Erectile Dysfunction Treatment for Different Situations
        </h2>

        <p>
          More than one cause often overlaps—for instance, diabetes combined with performance anxiety after frustrating nights. Select a scenario below or review the clinical matching table to prepare for a doctor&apos;s visit:
        </p>

        {/* INTERACTIVE SITUATION MATCHER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: 'vascular', label: 'BP / Diabetes' },
              { id: 'partnered', label: 'Partner Anxiety' },
              { id: 'pelvic', label: 'Pelvic Tension' },
              { id: 'meds', label: 'New Medication' },
              { id: 'nonresponder', label: 'Pills Not Working' },
              { id: 'postop', label: 'Post-Surgery' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedSituation(tab.id)}
                className={`px-3 py-2 rounded-xl border font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSituation === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-3 text-xs sm:text-sm">
            <div className="font-serif font-bold text-base text-[#dfc58b]">{activeSituationObj.situation}</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">What May Be Contributing</div>
                <p className="text-[#cac5be]">{activeSituationObj.contributing}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">Treatments Worth Discussing</div>
                <p className="text-[#cac5be]">{activeSituationObj.treatments}</p>
              </div>
            </div>
          </div>
        </div>

        {/* FULL SITUATION TABLE */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12141e]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#181b2a] border-b border-white/10 text-[#dfc58b]">
                <th className="py-3 px-4 font-bold">Your Situation</th>
                <th className="py-3 px-4 font-bold">Likely Contributor</th>
                <th className="py-3 px-4 font-bold">Treatments to Discuss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[#cac5be]">
              {situationMatcher.map((row) => (
                <tr key={row.id}>
                  <td className="py-2.5 px-4 font-semibold text-[#fbf9f4]">{row.situation}</td>
                  <td className="py-2.5 px-4">{row.contributing}</td>
                  <td className="py-2.5 px-4">{row.treatments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* INTERACTIVE 5-POINT READINESS CHECKLIST */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/35 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="font-serif font-bold text-lg text-[#dfc58b]">
              5-Point Next-Step Action Checklist
            </div>
            <span className="text-xs font-mono text-[#c5a059] tabular-nums">
              {checkedPlanCount}/5 Reviewed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            {[
              { key: 'cardioActivity', label: 'Build a brisk 30-minute daily walking habit most days' },
              { key: 'balancedDiet', label: 'Prioritize greens, berries, whole grains, legumes & fish' },
              { key: 'pelvicAssessment', label: 'Check if pelvic tightness or pain warrants physiotherapy' },
              { key: 'anxietyCalm', label: 'Lower bedroom scorekeeping with slow breathing & Sensate Focus' },
              { key: 'doctorEval', label: 'Book a medical exam to check BP, HbA1c, lipids & meds' }
            ].map((item) => {
              const checked = planChecklist[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => togglePlanItem(item.key)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    checked
                      ? 'bg-[#c5a059]/15 border-[#c5a059]/60 text-[#fbf9f4]'
                      : 'bg-[#0e1018] border-white/10 text-[#b8b5ab] hover:border-white/25'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                      checked ? 'text-[#c5a059]' : 'text-[#5b5e6d]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* INTERLINKS: TESTS, SUPPLEMENTS & OTC */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <ClipboardCheck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Root-Cause Screening</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Erectile Dysfunction Tests: IIEF-5 &amp; Blood Panels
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

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Natural Evidence</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Best Natural Supplements for ED: Herbs &amp; Minerals
              </div>
            </div>
            <Link
              to="/blog/best-natural-supplements-erectile-dysfunction-guide"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Supplements Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Non-Prescription Safety</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Over-the-Counter ED Treatments: Eroxon &amp; Devices
              </div>
            </div>
            <Link
              to="/blog/over-the-counter-erectile-dysfunction-treatments-guide"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read OTC ED Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 9: FAQ */}
      <section id="trt-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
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
      </section>

      {/* CONCLUSION + BOOK PROMO */}
      <section id="trt-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase flex items-center gap-1.5">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Conclusion</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Choose the Treatment That Addresses the Real Problem
          </h2>
          <p className="text-[#cac5be]">
            The best erectile dysfunction treatment is rarely the newest clinic gadget, the most expensive capsule, or the highest pill strength—it is the therapy matched to the factors affecting your body. Persistent ED also warrants medical attention because it can serve as an early clue to diabetes, hypertension, or cardiovascular disease.
          </p>
          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-2.5">
            <div className="font-serif font-bold text-sm text-[#dfc58b]">
              Natural Wellness Habits Supporting Any Clinical Path:
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#cac5be]">
              <li className="flex items-start gap-2">
                <HeartPulse className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Nutrition and regular brisk exercise supporting cardiovascular blood flow</span>
              </li>
              <li className="flex items-start gap-2">
                <HeartPulse className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Pelvic floor awareness and tension-release routines</span>
              </li>
              <li className="flex items-start gap-2">
                <HeartPulse className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Unhurried breathing for easing performance anxiety</span>
              </li>
              <li className="flex items-start gap-2">
                <HeartPulse className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Consistent sleep and realistic habit building over time</span>
              </li>
            </ul>
          </div>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            Needing support does not diminish your masculinity—the goal is protecting your long-term health and choosing safe, realistic solutions that fit your body.
          </p>
        </div>

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Take practical control beyond symptom guesswork. Explore Michael Manning's structured all-natural blueprint inside E.D. Elixir for stronger circulation, dependable firmness, and lasting bedroom confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This guide is for informational purposes only and is not a substitute for personalized medical care. Always consult a qualified physician or urologist before starting, changing, or stopping any ED treatment.
        </p>
      </section>
    </div>
  );
}
