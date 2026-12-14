import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  Heart,
  HeartPulse,
  HelpCircle,
  Moon,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  Zap
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleEdMedication({ post }) {
  // Interactive FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(null);

  // Interactive PDE5 Comparison Selector state
  const [selectedDrug, setSelectedDrug] = useState('sildenafil');

  // Interactive Exit-Strategy Readiness Filter (Educational)
  const [takesNitratesOrPoppers, setTakesNitratesOrPoppers] = useState(false);
  const [takenForOtherCondition, setTakenForOtherCondition] = useState(false);
  const [reviewedHealthFactors, setReviewedHealthFactors] = useState(true);
  const [builtLifestyleBase, setBuiltLifestyleBase] = useState(true);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const pde5Profiles = {
    sildenafil: {
      name: 'Sildenafil (Viagra)',
      tagline: 'The well-known on-demand classic',
      onset: '30–60 minutes',
      duration: '4–5 hours (typical useful window)',
      foodEffect: 'Heavy or high-fat meals can delay absorption and onset.',
      regimen: 'Taken on demand prior to expected sexual activity.',
      notes:
        'Practical for men who want occasional support only when intimacy is planned. Does not cause a continuous 4-hour erection; sexual stimulation is still required and erections should subside naturally.'
    },
    tadalafil: {
      name: 'Tadalafil (Cialis)',
      tagline: 'The 36-hour or daily low-dose option',
      onset: '30–60 minutes (timing varies)',
      duration: 'Up to 36 hours',
      foodEffect: 'Food generally has little effect on absorption.',
      regimen: 'On-demand OR daily low dose (2.5 mg or 5 mg per doctor advice).',
      notes:
        'Valued for scheduling flexibility. Daily dosing maintains steady levels for spontaneity and may also be prescribed for certain urinary symptoms from an enlarged prostate. More often associated with temporary lower back or muscle aches.'
    },
    vardenafil: {
      name: 'Vardenafil (Levitra)',
      tagline: 'Comparable on-demand PDE5 inhibitor',
      onset: '30–60 minutes',
      duration: '4–5 hours',
      foodEffect: 'Heavy meals may delay absorption.',
      regimen: 'Taken on demand prior to sexual activity.',
      notes:
        'Works through the same cGMP preservation mechanism as sildenafil, though individual response and side-effect tolerance vary from person to person. No universal rule makes it automatically superior for diabetes or nerve-related ED.'
    },
    avanafil: {
      name: 'Avanafil (Stendra)',
      tagline: 'Faster-onset PDE5 inhibitor',
      onset: '15–30 minutes (approx.)',
      duration: 'Several hours',
      foodEffect: 'Food can affect onset timing depending on meal composition.',
      regimen: 'Taken on demand prior to sexual activity.',
      notes:
        'Appreciated by men looking for a shorter wait time before intimacy, though it may carry higher out-of-pocket costs or narrower pharmacy availability in certain regions.'
    }
  };

  const activeDrug = pde5Profiles[selectedDrug];

  const getExitReadiness = () => {
    if (takesNitratesOrPoppers) {
      return {
        status: 'CRITICAL SAFETY RULE',
        badgeClass: 'text-rose-300 border-rose-500/40 bg-rose-500/15',
        summary:
          'Never combine PDE5 inhibitors (Viagra, Cialis, Levitra, Stendra) with prescribed nitrates (such as nitroglycerin) or recreational nitrites ("poppers"). Together they can trigger a dangerous, life-threatening blood pressure drop.',
        nextStep:
          'Speak urgently with your prescribing physician about safe alternatives if you take chest-pain or nitrate medication.'
      };
    }

    if (takenForOtherCondition) {
      return {
        status: 'DO NOT STOP WITHOUT PRESCRIBER REVIEW',
        badgeClass: 'text-amber-300 border-amber-500/40 bg-amber-500/15',
        summary:
          'If your medication (such as certain sildenafil or tadalafil prescriptions) was prescribed for pulmonary arterial hypertension or urinary prostate symptoms, stopping abruptly can worsen those conditions.',
        nextStep:
          'Confirm the exact clinical indication with your doctor before changing or pausing any prescription.'
      };
    }

    if (!reviewedHealthFactors || !builtLifestyleBase) {
      return {
        status: 'ADDRESS UNDERLYING DRIVERS FIRST',
        badgeClass: 'text-amber-300 border-amber-500/40 bg-amber-500/15',
        summary:
          'PDE5 inhibitors do not require a withdrawal taper, yet stepping off pills works best after checking blood pressure, blood sugar, cholesterol, hormones, sleep, and performance pressure.',
        nextStep:
          'Work through medical screening and consistent vascular habits before trying a clinician-guided medication pause—and avoid high-pressure "self-testing."'
      };
    }

    return {
      status: 'READY FOR DOCTOR-GUIDED REVIEW',
      badgeClass: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15',
      summary:
        'You have verified your medical baseline and built supportive vascular, sleep, pelvic floor, and low-pressure intimacy habits.',
      nextStep:
        'Review your progress with your clinician to decide whether a supervised trial without medication—or continuing low-stress support—best fits your long-term health.'
    };
  };

  const exitAssessment = getExitReadiness();

  const faqs = [
    {
      q: 'Can you drink alcohol while taking ED medication?',
      a: 'Small amounts may be tolerated by some men, but alcohol can worsen erection difficulties and increase dizziness or low blood pressure. Heavy drinking is particularly unwise. Follow your prescriber’s advice and check the medication information for specific warnings.'
    },
    {
      q: 'Are generic Viagra and Cialis as effective as the brand-name versions?',
      a: 'Approved generic sildenafil and tadalafil contain the same active ingredients as their corresponding brand-name medicines and are expected to meet regulatory standards for quality and effectiveness. They are often less expensive. Buy only from a licensed pharmacy because counterfeit ED products are a real safety concern.'
    },
    {
      q: 'Does taking ED medication make you last longer in bed?',
      a: 'Not necessarily. PDE5 inhibitors are designed to help with erections, not directly delay ejaculation. Some men with both erectile dysfunction and premature ejaculation may notice improvements in overall sexual confidence, but the medication is not a direct treatment for every ejaculation problem.'
    },
    {
      q: 'Can a healthy man take ED pills recreationally?',
      a: 'Taking ED medication without a medical reason or prescription is not recommended. Even otherwise healthy men can experience side effects, dangerous interactions, or complications from counterfeit products. If you are having performance difficulties, a medical assessment is a safer starting point.'
    },
    {
      q: 'Can I stop taking Viagra or Cialis whenever I want?',
      a: 'PDE5 inhibitors generally do not require a withdrawal taper, but whether stopping is appropriate depends on why you were prescribed them. Discuss changes with your healthcare professional, especially if you take the medication for another condition such as pulmonary arterial hypertension or urinary symptoms.'
    },
    {
      q: 'What is the safest ED medication?',
      a: 'There is no single safest option for everyone. Sildenafil, tadalafil, vardenafil, and avanafil have different timing profiles, side effects, and drug interactions. Your medical history and current medications matter far more than choosing the most popular brand.'
    },
    {
      q: 'Can supplements replace Viagra or Cialis?',
      a: 'Some supplements have been studied for erectile function, but the evidence is limited and inconsistent. They are not proven replacements for prescription ED medication, and unverified sexual enhancers have sometimes been found to contain hidden prescription drugs.'
    },
    {
      q: 'When should I see a doctor about erectile dysfunction?',
      a: 'If erection problems keep happening, affect your confidence, or interfere with your relationship, arrange a medical assessment. Seek urgent emergency care for chest pain, sudden vision loss, fainting, or an erection lasting four hours or longer.'
    }
  ];

  return (
    <div className="space-y-12 text-[#cac5be] leading-relaxed font-sans text-base sm:text-lg">
      {/* INTRODUCTION */}
      <section id="med-intro" className="scroll-mt-24 space-y-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#12141e] border border-[#c5a059]/25 space-y-4">
          <div className="text-[#c5a059] font-semibold text-xs uppercase tracking-wider flex items-center gap-2">
            <Pill className="w-4 h-4 text-[#c5a059]" />
            <span>Pharmacology &amp; Clinical Safety Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] leading-tight text-balance">
            Introduction: The Pill That Changed the World
          </h2>
          <p className="text-[#a4a7b5] text-base sm:text-lg leading-relaxed">
            In 1998, a small blue, diamond-shaped tablet changed the way the world approached erectile dysfunction. That tablet was Viagra. Before its arrival, many men struggled with erection problems in silence, often believing there was little they could do about it. Suddenly, there was a medical treatment that could help men achieve and maintain an erection when sexual activity was desired.
          </p>
        </div>

        <p>
          Today, erectile dysfunction medication is widely used around the world. Getting a prescription has also become easier, with online consultations and telemedicine services allowing eligible patients to speak with healthcare professionals without always visiting a clinic.
        </p>

        <p>
          For many men, these medications have made a genuine difference. They can restore confidence, reduce the stress surrounding intimacy, and help couples enjoy a healthier sex life.
        </p>

        <p>
          <strong className="text-[#fbf9f4]">But there is more to the story than taking a tablet and expecting everything to work perfectly.</strong>
        </p>

        <p>
          ED medication can be highly effective, yet it is important to understand what it actually does. These drugs do not automatically increase sexual desire, repair every damaged blood vessel, or resolve every possible cause of erectile dysfunction. They help the body&apos;s natural erection process work more effectively.
        </p>

        <p>
          There is also a psychological side. Some men become so accustomed to taking a pill before sex that they start worrying about their ability to perform without it. This doesn&apos;t mean the medication has physically addicted them—it means their confidence may have become tied to having the medication available.
        </p>

        <p>
          In this guide, we&apos;ll explain how erectile dysfunction medication works, compare the major prescription options, discuss common side effects and serious safety concerns, and look at what to do if you eventually want to manage your erections without medication. The goal isn&apos;t to make you afraid of ED pills—it&apos;s to help you understand them and make informed decisions about your sexual health.
        </p>

        {/* FIGURE 1: HERO IMAGE */}
        {post.images?.hero && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.hero}
              alt={post.heroImageAlt || 'Modern clinical pharmacology and regulated erectile dysfunction medication evaluation'}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover object-center"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Beyond the Blue Pill.</strong> Understanding how PDE5 inhibitors support natural nitric oxide signaling—and where medical limits and lifestyle foundations meet.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Clinical Pharmacology</span>
            </figcaption>
          </figure>
        )}
      </section>

      {/* CHAPTER 1: HOW ED MEDICATIONS ACTUALLY WORK */}
      <section id="med-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Simple Science — How ED Medications Actually Work
        </h2>

        <p>
          Many people imagine that taking an ED pill is like switching on a light: you swallow the tablet, wait a little while, and suddenly an erection appears. That&apos;s not how it works. To understand how ED medication works, you first need to understand what happens inside the body during a natural erection.
        </p>

        {/* FIGURE 2: VASCULAR PATHWAY VISUAL */}
        {post.images?.pathway && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.pathway}
              alt="Relaxation of vascular smooth muscle and increased arterial blood inflow mediated by nitric oxide and cyclic GMP"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: The Nitric Oxide → cGMP Vascular Cascade.</strong> PDE5 inhibitors preserve cyclic GMP levels so smooth muscle stays relaxed during sexual stimulation, allowing fuller arterial inflow.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Hemodynamics</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-sm font-serif font-bold text-[#dfc58b]">1. The Garden Hose Analogy</div>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Sexual arousal sends nerve signals that release <strong className="text-[#fbf9f4]">nitric oxide</strong>, raising levels of <strong className="text-[#fbf9f4]">cyclic GMP (cGMP)</strong>. cGMP relaxes smooth muscle so blood fills the erectile chambers and compresses outgoing veins to hold firmness. An enzyme called <strong className="text-[#fbf9f4]">PDE5</strong> eventually breaks cGMP down.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-sm font-serif font-bold text-[#dfc58b]">2. What PDE5 Inhibitors Do</div>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Viagra, Cialis, Levitra, and Stendra belong to a class called <strong className="text-[#fbf9f4]">PDE5 inhibitors</strong>. They slow down the PDE5 enzyme so the natural cGMP erection signal stays active longer—supporting your body&apos;s own chemistry rather than manufacturing an artificial erection out of nowhere.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-sm font-serif font-bold text-[#dfc58b]">3. The Golden Rule: Stimulation</div>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              ED pills do <strong className="text-[#fbf9f4]">not</strong> create libido or trigger automatic erections without arousal. Exhaustion, alcohol, distraction, or anxiety about whether the pill will work can still blunt the natural signal needed for the drug to act.
            </p>
          </div>
        </div>

        {/* INTERLINK: NITRIC OXIDE BLUEPRINT */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Droplets className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Companion Vascular Physiology</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Nitric Oxide Blueprint: Nutrition, Endothelial Flow &amp; Nasal Breathing
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn how natural nitric oxide production fuels the exact vascular pathway PDE5 medications rely on.
            </div>
          </div>
          <Link
            to="/blog/nitric-oxide-blueprint-nutrition"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Nitric Oxide Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 2: THE BIG PLAYERS COMPARED */}
      <section id="med-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Big Players Compared — Viagra, Cialis, Levitra and Stendra
        </h2>

        <p>
          Although all four major medications are PDE5 inhibitors, they differ in how fast they act, how long their window lasts, and how meals affect absorption. Select any medication below to inspect its clinical profile:
        </p>

        {/* INTERACTIVE PDE5 COMPARATOR */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { id: 'sildenafil', label: 'Viagra (Sildenafil)' },
              { id: 'tadalafil', label: 'Cialis (Tadalafil)' },
              { id: 'vardenafil', label: 'Levitra (Vardenafil)' },
              { id: 'avanafil', label: 'Stendra (Avanafil)' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedDrug(item.id)}
                className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer whitespace-nowrap truncate ${
                  selectedDrug === item.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
              <h3 className="font-serif text-xl font-bold text-[#fbf9f4]">{activeDrug.name}</h3>
              <span className="text-xs text-[#dfc58b] font-medium">{activeDrug.tagline}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-3 rounded-lg bg-[#141624] border border-white/5 space-y-1">
                <div className="text-[#8e909a] text-xs">Typical Onset</div>
                <div className="font-semibold text-[#fbf9f4] tabular-nums">{activeDrug.onset}</div>
              </div>
              <div className="p-3 rounded-lg bg-[#141624] border border-white/5 space-y-1">
                <div className="text-[#8e909a] text-xs">Duration Window</div>
                <div className="font-semibold text-[#fbf9f4] tabular-nums">{activeDrug.duration}</div>
              </div>
              <div className="p-3 rounded-lg bg-[#141624] border border-white/5 space-y-1">
                <div className="text-[#8e909a] text-xs">Regimen</div>
                <div className="font-semibold text-[#fbf9f4]">{activeDrug.regimen}</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              <strong className="text-[#dfc58b]">Meal impact:</strong> {activeDrug.foodEffect}
            </p>
            <p className="text-xs sm:text-sm text-[#a4a7b5] leading-relaxed">{activeDrug.notes}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-3 text-sm sm:text-base">
          <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">
            Daily Cialis vs. On-Demand Cialis — and Which Medication Is Best?
          </h3>
          <p className="text-[#cac5be]">
            Daily tadalafil (typically 2.5 mg or 5 mg per physician guidance) keeps steady blood levels for greater spontaneity and can help men who also manage urinary symptoms from an enlarged prostate. On-demand dosing suits men who prefer taking medication only when intimacy is planned.
          </p>
          <p className="text-[#a4a7b5]">
            There is no single winner for everyone: the best medication is the one that is safe and effective for your individual health profile. <strong className="text-[#fbf9f4]">Never combine different ED medications or raise your dose on your own</strong> if one tablet feels insufficient—consult your prescriber first.
          </p>
        </div>

        {/* INTERLINK: OTC ED TREATMENTS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Prescription vs. Non-Prescription</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Over-the-Counter ED Treatments: Eroxon Gel, Gas-Station Pills &amp; Counterfeit Hazards
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare regulated OTC options against dangerous hidden-sildenafil convenience-store pills.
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

        {/* INTERLINK: COMPLETE GUIDE TO ED PILLS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Dosages, Generics &amp; Natural Options</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Pills: Types, Dosages &amp; Real Side Effects
            </div>
            <div className="text-xs text-[#8e909a]">
              Detailed tablet strengths, onset timing, meal interactions, and an honest breakdown of natural alternatives.
            </div>
          </div>
          <Link
            to="/blog/complete-guide-erectile-dysfunction-pills-types-dosages-side-effects-natural-alternatives"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read ED Pills Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 3: SIDE EFFECTS & SERIOUS RISKS */}
      <section id="med-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Common Side Effects Nobody Talks About
        </h2>

        <p>
          ED medications relax blood vessels throughout the entire body, not only those supplying the penis. Most side effects are temporary, yet serious drug interactions require strict awareness.
        </p>

        {/* FIGURE 3: SAFETY SCREENING */}
        {post.images?.safetyCheck && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.safetyCheck}
              alt="Clinical blood pressure cuff and physician stethoscope representing cardiovascular screening prior to ED medication"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Cardiovascular Compatibility Check.</strong> Reviewing blood pressure medications, chest-pain nitrates, and vision symptoms with a physician protects against severe hypotension.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Medication Safety</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Headaches &amp; Nasal Congestion</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Systemic vessel dilation commonly causes headaches, facial flushing, or a stuffy nose. If persistent or uncomfortable, ask your clinician rather than self-adjusting doses.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Heartburn &amp; Indigestion</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Smooth-muscle relaxation can affect the digestive tract, causing acid reflux or burning indigestion. Seek medical advice if symptoms recur or become severe.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Lower Back &amp; Muscle Aches</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Especially linked with tadalafil, dull aches in the lower back, buttocks, or thighs may occur temporarily. Contact a doctor if discomfort fails to settle.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">4. Visual Changes</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Sildenafil can briefly alter color perception (such as a blue tint) or light sensitivity. <strong className="text-[#fbf9f4]">Sudden vision loss</strong> in one or both eyes is an emergency—stop doses and seek urgent evaluation.
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#1d1518] border border-rose-500/40 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-serif font-bold text-lg">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>Critical Warning: Nitrates, Poppers &amp; Priapism</span>
          </div>
          <p className="text-xs sm:text-sm text-[#e8d5d7] leading-relaxed">
            <strong>PDE5 inhibitors must NEVER be combined with nitrate medications</strong> (such as nitroglycerin for chest pain) or recreational nitrites (“poppers”). Both lower blood pressure; together they can cause a dangerous, potentially life-threatening drop. Alpha-blockers and certain blood pressure prescriptions can also interact, so share your full medication list before starting treatment. Seek immediate emergency care for an erection lasting four hours or longer (<strong>priapism</strong>) to prevent permanent tissue injury.
          </p>
        </div>
      </section>

      {/* CHAPTER 4: PSYCHOLOGICAL DEPENDENCE */}
      <section id="med-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Mental Trap — Psychological Dependence
        </h2>

        <p>
          PDE5 inhibitors are not physically addictive like nicotine or opioids. Yet many men develop an emotional reliance on having a tablet nearby—crediting every good experience to the pill and panicking whenever it isn&apos;t available.
        </p>

        <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-4">
          <div className="font-serif font-bold text-lg text-[#dfc58b]">How the Pill-Confidence Cycle Forms</div>
          <ol className="space-y-2 text-sm text-[#dedad2] list-decimal pl-5 tabular-nums">
            <li>He worries about losing his erection during stress or fatigue.</li>
            <li>He takes medication defensively because he fears failing.</li>
            <li>The tablet supports his blood flow and helps him perform.</li>
            <li>He attributes 100% of the success to the pill rather than his own body.</li>
            <li>Anxiety spikes whenever he considers intimacy without a tablet.</li>
          </ol>
          <p className="text-xs sm:text-sm text-[#a4a7b5]">
            <strong className="text-[#fbf9f4]">Caution for younger men:</strong> Using ED pills recreationally without a medical evaluation exposes healthy men to side effects and counterfeits while reinforcing unrealistic expectations. Repeated erection struggles at a young age warrant checking stress, sleep, alcohol, and underlying health rather than guessing with pills.
          </p>
        </div>

        {/* INTERLINK: PSYCHOLOGY OF STAMINA */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Breaking Performance Anxiety</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Psychology of Stamina: Ending Spectatoring &amp; Bedroom Pressure
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn how to rebuild trust in your natural arousal response without turning intimacy into a pass-fail test.
            </div>
          </div>
          <Link
            to="/blog/the-psychology-of-stamina-rewiring-brain-performance"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Psychology Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* MID-ARTICLE BOOK PROMO: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Don't let your confidence depend forever on a prescription bottle. Discover Michael Manning's structured, all-natural protocol inside E.D. Elixir designed to support circulation, natural firmness, and lasting assurance."
          ctaLabel="GET E.D. ELIXIR NOW"
        />
      </section>

      {/* CHAPTER 5: WHY ED MEDICATIONS STOP WORKING */}
      <section id="med-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Why ED Medications Sometimes Stop Working
        </h2>

        <p>
          When a prescription pill works less reliably months or years later, raising the dose on your own is rarely the right answer. Look at what typically changes beneath the surface:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#fbf9f4]">1. Underlying Health Has Shifted</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Diabetes, hypertension, high cholesterol, and cardiovascular disease can progress over time. PDE5 pills assist signaling, but they do not clear arterial plaque or reverse diabetic nerve changes—worsening ED warrants a vascular check-up.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#fbf9f4]">2. Timing, Meals &amp; Alcohol</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Heavy high-fat meals delay sildenafil and vardenafil, rushing before onset misses the window, and heavy alcohol or minimal foreplay blunt stimulation.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#fbf9f4]">3. Rising Psychological Pressure</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Self-monitoring and fear of disappointing a partner suppress parasympathetic arousal even when the medication is active in the bloodstream.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#fbf9f4]">4. Medications &amp; Pelvic Floor Coordination</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Antidepressants, blood pressure changes, and poor sleep interfere with response. Meanwhile, pelvic floor issues involve either overactivity or poor coordination—meaning blind Kegels aren&apos;t automatically helpful; consult a pelvic physiotherapist if pelvic pain or tension exists.
            </p>
          </div>
        </div>

        {/* INTERLINKS: EARLY WARNING SIGNS & PELVIC FLOOR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Vascular Root Causes</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Early Warning Signs of Erectile Dysfunction &amp; Heart Health
              </div>
              <div className="text-xs text-[#8e909a]">
                Understand why declining pill response can reflect broader arterial or REM-sleep changes.
              </div>
            </div>
            <Link
              to="/blog/early-warning-signs-erectile-dysfunction-natural-fixes"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Early Warning Signs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Neuromuscular Balance</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Pelvic Floor Control, Reverse Kegels &amp; Tension Release
              </div>
              <div className="text-xs text-[#8e909a]">
                Learn why down-training chronic pelvic guarding supports healthier blood flow and comfort.
              </div>
            </div>
            <Link
              to="/blog/pelvic-floor-reverse-kegel-stamina"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Pelvic Control Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* INTERLINK: ERECTILE DYSFUNCTION TESTS GUIDE */}
        <div className="my-4 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Diagnostics &amp; Blood Panels</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Tests: IIEF-5, Morning Wood &amp; Blood Labs
            </div>
            <div className="text-xs text-[#8e909a]">
              When medication feels less effective, check HbA1c, lipid panels, morning testosterone, and penile Doppler diagnostics.
            </div>
          </div>
          <Link
            to="/blog/complete-guide-erectile-dysfunction-tests-home-lab-root-cause"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read ED Tests Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 6: OTHER PRESCRIPTION TREATMENTS */}
      <section id="med-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Other Prescription Treatments When Pills Are Not Enough
        </h2>

        <p>
          Men who cannot tolerate PDE5 inhibitors or do not respond adequately have established medical alternatives guided by urologists and specialists:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Penile Injections (Alprostadil / Combos)</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Direct micro-injections (alprostadil, or combinations with papaverine and phentolamine) trigger erections without requiring the oral PDE5 pathway. Requires specialist training and strict dosing to guard against bruising, scarring, or priapism.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Urethral Alprostadil</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              A small medicated pellet placed into the urethra using an applicator avoids needles, though some men experience urethral burning, dizziness, or lower efficacy than injections.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Testosterone Replacement Therapy (TRT)</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Appropriate only when lab tests and symptoms confirm genuine deficiency. Can improve libido, yet is not a blanket cure for vascular ED and suppresses sperm production—critical for men planning children.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">4. Vacuum Erection Devices</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Non-surgical cylinder pump plus constriction ring to draw and retain blood mechanically. Useful when oral medications are unsafe, provided ring time limits are strictly followed.
            </p>
          </div>
        </div>

        {/* INTERLINK: ENDOCRINE ARCHITECTURE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Hormones &amp; TRT Context</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              [The Endocrine Architecture] Testosterone, SHBG, Lab Testing &amp; TRT Realities
            </div>
            <div className="text-xs text-[#8e909a]">
              Understand when clinically low testosterone drives symptoms—and why blood flow still governs erections.
            </div>
          </div>
          <Link
            to="/blog/the-endocrine-architecture-testosterone-stamina-axis"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Endocrine Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 7: THE EXIT STRATEGY */}
      <section id="med-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Exit Strategy — How to Stop Relying on ED Medication Safely
        </h2>

        <p>
          Most men do <strong className="text-[#fbf9f4]">not</strong> need to taper PDE5 inhibitors the way one tapers steroids or antidepressants—these drugs do not cause chemical withdrawal. Still, never stop a prescribed medication without consulting the clinician managing your care, especially because sildenafil or tadalafil may also be prescribed for pulmonary hypertension or urinary symptoms.
        </p>

        {/* FIGURE 4: EXIT STRATEGY VASCULAR HABITS */}
        {post.images?.exitHabits && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.exitHabits}
              alt="Fresh beets, leafy spinach, avocado, olive oil, walnuts, water carafe, and running shoes for vascular recovery"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 4: Rebuilding Vascular Confidence.</strong> Regular aerobic exercise, dietary nitrates like leafy greens and beets, tobacco cessation, and restorative sleep improve the circulation foundation beneath every prescription.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Exit Protocol</span>
            </figcaption>
          </figure>
        )}

        <div className="space-y-4">
          {[
            {
              step: 'Step 1: Review Your Treatment With Your Doctor',
              body: 'Evaluate blood pressure, blood sugar, cholesterol, medication conflicts, and hormone panels—and confirm the pill is not treating pulmonary arterial hypertension before considering any change.'
            },
            {
              step: 'Step 2: Improve the Health of Your Blood Vessels',
              body: 'Walk consistently, eat vegetables, fruits, whole grains, legumes, beetroot, and healthy fats, cut heavily processed food, avoid smoking, limit alcohol before intimacy, and manage diabetes or hypertension.'
            },
            {
              step: 'Step 3: Don’t Overlook Pelvic Floor Health',
              body: 'Practice gentle diaphragmatic breathing to release unnecessary abdominal and pelvic guarding rather than forcing endless contractions; see a pelvic physiotherapist if discomfort persists.'
            },
            {
              step: 'Step 4: Address Performance Anxiety',
              body: 'Communicate openly with your partner, take pressure off penetration-only expectations, and consider sex therapy if fear dominates intimacy.'
            },
            {
              step: 'Step 5: Review Progress Rather Than "Testing" Yourself',
              body: 'Repeatedly attempting sex off medication just to "prove" you pass turns intimacy into an exam. Plan a calm, clinician-guided pause instead—recognizing both pill-free intimacy and continued medical treatment are valid, healthy outcomes.'
            }
          ].map((item) => (
            <div key={item.step} className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
              <h3 className="font-serif text-lg font-bold text-[#dfc58b]">{item.step}</h3>
              <p className="text-sm text-[#cac5be]">{item.body}</p>
            </div>
          ))}
        </div>

        {/* INTERACTIVE EXIT READINESS CHECK */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-[#c5a059]" />
                <span>Interactive Pre-Appointment Checklist (Non-Diagnostic)</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fbf9f4]">
                Medication Safety &amp; Exit-Strategy Readiness Check
              </h3>
            </div>
            <span className={`px-3 py-1 rounded-lg text-xs font-bold border whitespace-nowrap ${exitAssessment.badgeClass}`}>
              {exitAssessment.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Using nitrates (nitroglycerin) or poppers?</span>
              <input
                type="checkbox"
                checked={takesNitratesOrPoppers}
                onChange={(e) => setTakesNitratesOrPoppers(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Prescribed for prostate / lung hypertension too?</span>
              <input
                type="checkbox"
                checked={takenForOtherCondition}
                onChange={(e) => setTakenForOtherCondition(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Checked BP, glucose, lipids &amp; meds with doctor?</span>
              <input
                type="checkbox"
                checked={reviewedHealthFactors}
                onChange={(e) => setReviewedHealthFactors(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[#dedad2]">Built consistent cardio, sleep &amp; low-stress habits?</span>
              <input
                type="checkbox"
                checked={builtLifestyleBase}
                onChange={(e) => setBuiltLifestyleBase(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#0e1018] border border-[#c5a059]/30 space-y-2">
            <p className="text-sm text-[#fbf9f4] font-medium">{exitAssessment.summary}</p>
            <p className="text-xs text-[#a4a7b5]">{exitAssessment.nextStep}</p>
          </div>
        </div>

        {/* INTERLINKS: NATURAL SUPPLEMENTS & STAMINA LIFESTYLE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Botanicals &amp; Nutrients</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Best Natural Supplements for Erectile Dysfunction
              </div>
              <div className="text-xs text-[#8e909a]">
                Review L-Citrulline, Panax ginseng, Zinc, and Vitamin D3 evidence—and why supplements don&apos;t replace PDE5 medicines.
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
              <div className="text-xs text-[#dfc58b] font-semibold">Daily Routine</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Stamina Lifestyle: Sleep, Cardio &amp; Vascular Habits
              </div>
              <div className="text-xs text-[#8e909a]">
                Structure daily sleep, nicotine/alcohol reduction, and stress recovery to support blood flow naturally.
              </div>
            </div>
            <Link
              to="/blog/stamina-lifestyle-daily-habits"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Stamina Lifestyle</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* INTERLINK: ICD-10 CODES GUIDE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Diagnosis Codes &amp; Drug-Induced ED (N52.2)</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction ICD-10 Codes: Meaning &amp; Insurance View
            </div>
            <div className="text-xs text-[#8e909a]">
              Decode N52.2 drug-induced ED, N52.9, and F52.21 on medical records—plus prescription coverage and privacy questions.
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

        {/* INTERLINK: CANNABIS & PDE5 INTERACTIONS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Cannabis &amp; ED Pill Interactions</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Does Smoking Weed Cause Erectile Dysfunction? Science &amp; Mixing Risks With PDE5 Pills
            </div>
            <div className="text-xs text-[#8e909a]">
              Explore how THC affects blood pressure alongside Viagra or Cialis, smoke oxygen impact, and recovery steps.
            </div>
          </div>
          <Link
            to="/blog/does-smoking-weed-cause-erectile-dysfunction-science-weed-dick"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Cannabis ED Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* INTERLINK: ED TREATMENTS RANKED */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <HeartPulse className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Full Spectrum of ED Options</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Best Erectile Dysfunction Treatments Ranked: From Natural Habits to Surgery
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare oral PDE5 medication alongside exercise, pelvic physiotherapy, shockwave trials, vacuum pumps, and injections.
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

      {/* CHAPTER 8: FAQ */}
      <section id="med-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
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

      {/* CONCLUSION + FEATURED BOOK CTA */}
      <section id="med-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: Take Control of Your Sexual Health
          </h2>
          <p className="text-[#cac5be]">
            Erectile dysfunction medication has helped millions of men regain confidence and enjoy a healthier sex life. For the right person, it can be an effective and appropriate treatment—yet understanding how it works is just as important as knowing when to take it.
          </p>
          <p className="text-[#cac5be]">
            Viagra, Cialis, and other PDE5 inhibitors support the body&apos;s natural erection process. They do not automatically fix every underlying cause of erectile dysfunction, and they are not suitable for everyone. If you use ED medication, there is no weakness in taking a treatment recommended by your clinician. At the same time, protect the bigger picture: cardiovascular fitness, sleep, stress management, and open communication with your partner.
          </p>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            The real goal is not simply getting rid of a pill bottle—it&apos;s understanding your body, protecting your health, and enjoying intimacy with confidence.
          </p>
        </div>

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Ready to strengthen your natural circulation, address root lifestyle drivers, and rebuild lasting bedroom confidence alongside medical care? Explore Michael Manning's complete all-natural framework inside E.D. Elixir."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This article is for informational purposes only and does not replace professional medical advice, diagnosis, or prescription guidance. Never start, combine, or discontinue prescribed ED medications without consulting a qualified healthcare professional.
        </p>
      </section>
    </div>
  );
}
