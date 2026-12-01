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
  FileText,
  HeartPulse,
  HelpCircle,
  Pill,
  ShieldCheck,
  Stethoscope,
  Wind
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleEdIcd10({ post }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedCode, setSelectedCode] = useState('N52.9');
  const [selectedFamilyFilter, setSelectedFamilyFilter] = useState('all');
  const [activeNextStep, setActiveNextStep] = useState('N52.01');
  const [insuranceChecklist, setInsuranceChecklist] = useState({
    prescriptionCoverage: false,
    quantityLimits: false,
    priorAuth: false,
    specialistReferral: false,
    diagnosticLabs: false,
    outOfPocketGeneric: false
  });

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const toggleInsuranceItem = (key) => {
    setInsuranceChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checkedInsuranceCount = Object.values(insuranceChecklist).filter(Boolean).length;

  const icdCodes = [
    {
      code: 'N52.01',
      family: 'N52',
      label: 'Erectile dysfunction due to arterial insufficiency',
      meaning: 'Inflow of blood into the penile arteries may be reduced.',
      commonContext:
        'Atherosclerosis (narrowing of the arteries), high blood pressure, diabetes, high cholesterol, and smoking. Because penile arteries are narrower than coronary vessels, ED can sometimes surface as an early vascular warning sign.',
      clinicalNote:
        'A doctor typically starts with history, exam, and metabolic blood work rather than immediately ordering a penile Doppler ultrasound unless specialist results will change treatment.'
    },
    {
      code: 'N52.02',
      family: 'N52',
      label: 'Corporovenous occlusive dysfunction (venous leakage)',
      meaning: 'Difficulty trapping blood inside erectile tissue so an erection stays firm.',
      commonContext:
        'Blood flows in, yet smooth-muscle relaxation is insufficient to compress the draining veins against the outer fibrous sleeve, causing hardness to fade quickly.',
      clinicalNote:
        'Losing an erection quickly does not automatically prove venous leakage. Anxiety, insufficient stimulation, medication effects, and situational factors can look very similar without specialized testing.'
    },
    {
      code: 'N52.03',
      family: 'N52',
      label: 'Combined arterial insufficiency and corporovenous occlusive dysfunction',
      meaning: 'Reduced arterial blood inflow alongside reduced blood-trapping capacity.',
      commonContext:
        'Seen in more complex vascular evaluations where both delivery into the corpora cavernosa and veno-occlusion during erection are impaired.',
      clinicalNote:
        'Usually documented after specialist urology testing when overlapping vascular factors are confirmed.'
    },
    {
      code: 'N52.1',
      family: 'N52',
      label: 'Erectile dysfunction due to diseases classified elsewhere',
      meaning: 'ED documented as connected to another diagnosed medical condition.',
      commonContext:
        'Diabetes mellitus, neurological disorders, or other chronic medical conditions that affect nerve signaling or blood vessel health.',
      clinicalNote:
        'Helps clinicians coordinate care across endocrinology, primary care, cardiology, and urology.'
    },
    {
      code: 'N52.2',
      family: 'N52',
      label: 'Drug-induced erectile dysfunction',
      meaning: 'Erection difficulties associated with a prescription medication.',
      commonContext:
        'Certain antidepressants (especially SSRIs such as sertraline, fluoxetine, or escitalopram), selected blood pressure drugs (such as certain beta-blockers), and medications including finasteride or dutasteride.',
      clinicalNote:
        'Never stop or change a prescribed medication abruptly on your own—speak with your prescriber about safe dose adjustments or alternatives.'
    },
    {
      code: 'N52.31',
      family: 'N52',
      label: 'Erectile dysfunction following radical prostatectomy',
      meaning: 'ED occurring after surgical removal of the prostate gland.',
      commonContext:
        'Prostate cancer surgery sits next to delicate erectile nerves and blood vessels; even with nerve-sparing approaches, recovery can take many months.',
      clinicalNote:
        'Often supports medical-necessity documentation for rehabilitation plans, devices, or specialist therapies.'
    },
    {
      code: 'N52.32',
      family: 'N52',
      label: 'Erectile dysfunction following other radical pelvic surgery',
      meaning: 'Post-surgical ED after major pelvic procedures outside prostatectomy.',
      commonContext:
        'Major colorectal, bladder, or pelvic surgeries that can disrupt pelvic nerves or local blood supply.',
      clinicalNote:
        'Clarifies surgical etiology for long-term urologic follow-up.'
    },
    {
      code: 'N52.8',
      family: 'N52',
      label: 'Other male erectile dysfunction',
      meaning: 'Specific male ED presentations not covered by the standard subcodes above.',
      commonContext:
        'Used when a clinician documents a defined physical or mixed scenario that does not fall cleanly under another N52 subcategory.',
      clinicalNote:
        'Allows accurate chart specificity when uncommon contributors are recorded.'
    },
    {
      code: 'N52.9',
      family: 'N52',
      label: 'Male erectile dysfunction, unspecified',
      meaning: 'Male ED is documented, without yet locking in a single confirmed physical cause.',
      commonContext:
        'The single most common code on initial visits, general medical records, and early lab or consultation claims before specialist workups.',
      clinicalNote:
        'Seeing N52.9 does not mean your case is permanent, unimportant, or misdiagnosed—it simply means an evaluation is starting.'
    },
    {
      code: 'F52.21',
      family: 'F52',
      label: 'Male erectile disorder (psychogenic erectile dysfunction)',
      meaning: 'Sexual dysfunction primarily linked to psychological factors rather than a known medical condition or substance.',
      commonContext:
        'Performance anxiety, fear of losing an erection after an off night, relationship conflict, depression, high stress, or negative sexual experiences.',
      clinicalNote:
        'Common pattern: firm erections during sleep or solo activity alongside partner struggle. Adrenaline during fight-or-flight triggers real, physical blood-vessel constriction.'
    }
  ];

  const filteredCodes =
    selectedFamilyFilter === 'all'
      ? icdCodes
      : icdCodes.filter((item) => item.family === selectedFamilyFilter);

  const activeCodeDetail = icdCodes.find((c) => c.code === selectedCode) || icdCodes[8];

  const nextStepPlans = {
    'N52.01': {
      title: 'If Your Record Suggests Vascular Factors (N52.01)',
      subtitle: 'Focus on supporting cardiovascular and arterial circulation alongside medical care.',
      points: [
        'Prioritize regular physical activity, a balanced heart-conscious diet, restorative sleep, and stopping smoking.',
        'Monitor blood pressure, blood sugar, and cholesterol closely with your physician.',
        'Note on supplements: Some men ask about L-citrulline or pycnogenol; clinical research remains limited and mixed, and supplements should never replace proven cardiovascular medical care.'
      ]
    },
    'N52.02': {
      title: 'If Your Evaluation Mentions Venous Leakage (N52.02)',
      subtitle: 'Review specialist treatment pathways without self-diagnosing pelvic tightness.',
      points: [
        'Discuss appropriate medical therapies with a urologist, which may include prescription tablets, vacuum erection devices, or injectable options depending on clinical findings.',
        'Do not automatically assume overly tight pelvic muscles explain blood-trapping difficulties.',
        'If you notice pelvic pain, urinary symptoms, or discomfort around sitting or intimacy, ask a pelvic health physiotherapist for a direct assessment.'
      ]
    },
    'F52.21': {
      title: 'If Your Code Is Psychological or Anxiety-Related (F52.21)',
      subtitle: 'Lower performance pressure and calm sympathetic adrenaline surges.',
      points: [
        'Step back from grading intimacy like a pass-or-fail test; shift attention toward unhurried connection and touch.',
        'Use slow breathing (for example, inhaling gently for 4 seconds and exhaling slowly for 6–8 seconds) to calm physical tension—helpful for relaxation, though not a guaranteed cure on its own.',
        'Consider psychosexual counselling or cognitive behavioral therapy (CBT) to unlearn performance-anxiety loops.'
      ]
    },
    'N52.2': {
      title: 'If Your Symptoms Appear Linked to Medication (N52.2)',
      subtitle: 'Collaborate with your prescriber rather than making sudden changes.',
      points: [
        'Never stop antidepressants, blood pressure tablets, or prostate medications abruptly on your own.',
        'Review timing, dosage, or potential alternatives with your doctor—for instance, switching from certain antidepressants to options like bupropion is evaluated individually based on your health needs.',
        'Keep tracking symptom timing relative to when prescriptions were started or adjusted.'
      ]
    }
  };

  const activeNextPlan = nextStepPlans[activeNextStep];

  const faqs = [
    {
      q: 'Will an erectile dysfunction ICD-10 code stay on my medical record forever?',
      a: 'Medical records generally preserve the history of past consultations, tests, and diagnoses. However, having a past ED diagnosis does not mean you will always experience symptoms—your doctor can update active problem lists and clinical notes if your condition improves or resolves.'
    },
    {
      q: 'Can an erectile dysfunction diagnosis affect my life insurance?',
      a: 'Insurance underwriting evaluates overall medical risk. Mild erectile dysfunction on its own is rarely a major issue for life insurance, whereas underlying conditions such as uncontrolled diabetes, severe high blood pressure, or heart disease carry much greater weight in underwriting.'
    },
    {
      q: 'Can my employer see my erectile dysfunction diagnosis?',
      a: 'In the United States, medical records are generally protected under HIPAA, and employers do not normally have access to your private diagnoses or ICD-10 codes. Narrow exceptions can apply in specialized roles involving specific occupational health clearances or formal disability claims.'
    },
    {
      q: 'Can a doctor change my diagnosis from N52.9 to F52.21?',
      a: 'Yes. If initial paperwork used an unspecified code such as N52.9 and further evaluation shows the pattern is mainly driven by performance anxiety or psychological stress, a clinician can update your diagnosis accordingly.'
    },
    {
      q: 'What is the difference between an ICD-10 code and a CPT code?',
      a: 'An ICD-10 code identifies the diagnosis or reason for the visit (what condition was evaluated), while a CPT code identifies the specific medical service, office consultation, test, or procedure performed.'
    },
    {
      q: 'Does N52.9 mean my erectile dysfunction is permanent?',
      a: 'No. N52.9 simply means male erectile dysfunction, unspecified—the cause has not yet been narrowed down or specified in that billing entry. Many men with N52.9 improve significantly once underlying physical, lifestyle, medication, or anxiety factors are addressed.'
    }
  ];

  return (
    <div className="space-y-12 text-[#d4d1c9] leading-relaxed text-base sm:text-lg">
      {/* INTRO SECTION */}
      <section id="icd-intro" className="scroll-mt-24 space-y-6">
        <p className="text-lg sm:text-xl text-[#fbf9f4] font-serif italic border-b border-white/10 pb-4">
          Introduction: The Mysterious Code on Your Medical Bill
        </p>

        <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#dfc58b] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
          Imagine visiting a doctor because you&apos;ve been struggling to get or maintain an erection. You discuss your symptoms, answer a few questions, and perhaps undergo some initial tests. A few days later, you check your medical summary or insurance statement and notice a strange code beside your diagnosis.
        </p>

        <p>
          It might say <strong className="text-[#fbf9f4]">N52.9</strong>, <strong className="text-[#fbf9f4]">N52.01</strong>, or <strong className="text-[#fbf9f4]">F52.21</strong>. At first, these codes may look like random letters and numbers—leaving you wondering what your chart actually means.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-base text-[#dfc58b]">
            Four Common Questions Men Ask When Seeing an ED Diagnosis Code:
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#cac5be]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Does N52.9 mean you have a serious physical problem?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Does F52.21 mean your erectile dysfunction is psychological?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Will an official diagnosis help insurance pay for treatment?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Will this code remain on your medical record permanently?</span>
            </li>
          </ul>
        </div>

        <p>
          An ICD-10 code is not a life sentence, a judgment on your masculinity, or a complete explanation of what is happening inside your body. It is a standardized medical classification used to document diagnoses, coordinate care between professionals, support clinical research, and process insurance claims. Understanding your code helps you decode your paperwork and ask sharper questions at your next appointment.
        </p>
      </section>

      {/* CHAPTER 1: WHAT IS AN ICD-10 CODE? */}
      <section id="icd-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          What Is an ICD-10 Code?
        </h2>

        <p>
          <strong className="text-[#fbf9f4]">ICD-10</strong> stands for the <em>International Classification of Diseases, Tenth Revision</em>—a standardized system used around the world to classify diseases, disorders, injuries, and other health conditions. Think of it as a shared medical language so clinicians do not have to write a paragraph every time they record a diagnosis.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Purpose 01</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Medical Documentation</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              When you move from a family physician to a urologist or specialist clinic, standardized codes clearly communicate why you are being evaluated.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Purpose 02</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Insurance Billing</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Insurers require diagnosis codes alongside procedure codes to evaluate claims, confirm medical necessity, and track plan eligibility.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Purpose 03</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Research &amp; Statistics</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Public health agencies and medical researchers rely on uniform diagnostic coding to understand prevalence and care patterns across populations.
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#b8b5ab] p-4 rounded-xl bg-[#131520] border border-white/10">
          <strong className="text-[#dfc58b]">U.S. Coding Note (ICD-10-CM):</strong> In the United States, healthcare providers use a clinical modification called <strong>ICD-10-CM</strong>, which introduces finer subcodes (such as <strong>N52.01</strong> and <strong>F52.21</strong>) than the baseline international ICD-10 framework.
        </p>
      </section>

      {/* CHAPTER 2: TWO MAJOR FAMILIES */}
      <section id="icd-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Two Major Families of Erectile Dysfunction Codes
        </h2>

        <p>
          When erectile dysfunction is recorded in clinical charts, most diagnoses fall into one of two broad coding families—each reflecting how the problem was categorized at that visit:
        </p>

        {/* FIGURE 1: N52 VS F52 FAMILIES */}
        {post.images?.familiesSplit && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.familiesSplit}
              alt="Clinical diagnostic stethoscope, apothecary vessels, and medical documentation notebook representing N52 physical and F52 psychogenic coding pathways"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Dual Diagnostic Coding Pathways.</strong> Clinicians separate organic or unspecified male ED (<span className="font-mono">N52</span>) from primary psychogenic erectile disorder (<span className="font-mono">F52</span>)—though real patients often share elements of both.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">ICD-10-CM Structure</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-[#131520] border border-[#c5a059]/35 space-y-2.5">
            <div className="font-mono text-xs text-[#dfc58b] uppercase">Family 01 · Genitourinary / Physical or Unspecified</div>
            <h3 className="font-serif text-xl font-bold text-[#fbf9f4]">The N52 Family</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Covers male erectile dysfunction linked to blood flow, chronic disease, medications, surgery, or an unspecified initial classification. Seeing an <strong className="text-[#fbf9f4]">N52</strong> code does not automatically prove severe arterial or nerve damage—many initial visits are coded <strong className="text-[#fbf9f4]">N52.9</strong> before testing happens.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#131520] border border-white/15 space-y-2.5">
            <div className="font-mono text-xs text-[#dfc58b] uppercase">Family 02 · Behavioral &amp; Psychogenic</div>
            <h3 className="font-serif text-xl font-bold text-[#fbf9f4]">The F52 Family</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Includes sexual dysfunctions not caused by a substance or known physiological condition—most notably <strong className="text-[#fbf9f4]">F52.21 (Male erectile disorder)</strong> when psychological pressure, stress, or performance anxiety drives the struggle.
            </p>
          </div>
        </div>

        <p>
          <strong className="text-[#fbf9f4]">Important overlap rule:</strong> Human sexual function is rarely purely physical or purely mental. A man with mild diabetes may also develop performance anxiety after an unexpected failure, creating a combined physical-plus-stress loop that one billing code alone cannot fully capture.
        </p>

        {/* INTERLINK: ED TESTS GUIDE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <ClipboardCheck className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Pinpointing Physical vs. Psychological</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Tests: At-Home Checks &amp; Lab Panels
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn how morning erection patterns, the IIEF-5 score, and morning testosterone/glucose labs help clarify a vague diagnosis code.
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

      {/* CHAPTER 3: MAIN PHYSICAL ED CODES (N52) + INTERACTIVE DECODER */}
      <section id="icd-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding the Main Physical &amp; Clinical ED Codes (N52)
        </h2>

        <p>
          Explore the interactive decoder below or scan the summary table to see what each <strong className="text-[#fbf9f4]">N52</strong> subcode and <strong className="text-[#fbf9f4]">F52.21</strong> actually tell your care team.
        </p>

        {/* INTERACTIVE ICD-10-CM CODE DECODER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#c5a059]" />
                <span>Interactive ICD-10-CM Code Decoder</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fbf9f4]">
                Select Any Diagnosis Code on Your Summary
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {[
                { id: 'all', label: 'All Codes' },
                { id: 'N52', label: 'N52 Physical' },
                { id: 'F52', label: 'F52 Psychogenic' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedFamilyFilter(filter.id)}
                  className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer ${
                    selectedFamilyFilter === filter.id
                      ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                      : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {filteredCodes.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setSelectedCode(item.code)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer tabular-nums ${
                  selectedCode === item.code
                    ? 'bg-[#c5a059] text-black border-[#dfc58b] shadow-md'
                    : 'bg-[#0e1018] text-[#dfc58b] border-white/10 hover:border-[#c5a059]/50'
                }`}
              >
                {item.code}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-6 rounded-xl bg-[#0e1018] border border-white/10 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xl font-extrabold text-[#dfc58b] tabular-nums">
                  {activeCodeDetail.code}
                </span>
                <span className="text-xs font-mono text-[#8e909a] uppercase">
                  Family: {activeCodeDetail.family}
                </span>
              </div>
              <span className="font-serif font-bold text-sm sm:text-base text-[#fbf9f4]">
                {activeCodeDetail.label}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">What It Means</div>
                <p className="text-[#d4d1c9]">{activeCodeDetail.meaning}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">Common Medical Context</div>
                <p className="text-[#cac5be]">{activeCodeDetail.commonContext}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">What To Keep In Mind</div>
                <p className="text-[#cac5be]">{activeCodeDetail.clinicalNote}</p>
              </div>
            </div>
          </div>
        </div>

        {/* FIGURE 2: VASCULAR CODES VISUAL */}
        {post.images?.vascularCodes && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.vascularCodes}
              alt="Anatomical cross-section of arterial inflow and smooth muscle vascular walls illustrating N52.01 arterial insufficiency and N52.02 veno-occlusive dynamics"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Arterial Inflow vs. Veno-Occlusion (N52.01 – N52.03).</strong> Firm erections rely on both adequate arterial delivery and smooth-muscle compression of draining veins.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Vascular Physiology</span>
            </figcaption>
          </figure>
        )}

        {/* COMPLETE REFERENCE TABLE */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12141e]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#181b2a] border-b border-white/10 text-[#dfc58b]">
                <th className="py-3 px-4 font-bold">ICD-10-CM Code</th>
                <th className="py-3 px-4 font-bold">Official Classification</th>
                <th className="py-3 px-4 font-bold">Clinical Focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[#cac5be]">
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.01</td>
                <td className="py-2.5 px-4">Arterial insufficiency</td>
                <td className="py-2.5 px-4">Reduced arterial blood inflow (hypertension, lipids, diabetes, smoking)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.02</td>
                <td className="py-2.5 px-4">Corporovenous occlusive dysfunction</td>
                <td className="py-2.5 px-4">Veno-occlusive blood-trapping difficulty (sometimes called venous leakage)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.03</td>
                <td className="py-2.5 px-4">Combined arterial &amp; venous</td>
                <td className="py-2.5 px-4">Overlap of both reduced inflow and impaired blood retention</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.1</td>
                <td className="py-2.5 px-4">Due to diseases classified elsewhere</td>
                <td className="py-2.5 px-4">Secondary to diabetes mellitus, neurological disorders, or chronic illness</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.2</td>
                <td className="py-2.5 px-4">Drug-induced erectile dysfunction</td>
                <td className="py-2.5 px-4">Linked to SSRIs, certain blood pressure drugs, or 5-alpha-reductase inhibitors</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.31</td>
                <td className="py-2.5 px-4">Post-radical prostatectomy</td>
                <td className="py-2.5 px-4">Following prostate cancer removal even when nerve-sparing is performed</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.32</td>
                <td className="py-2.5 px-4">Other radical pelvic surgery</td>
                <td className="py-2.5 px-4">Following major colorectal, bladder, or pelvic surgical procedures</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.8</td>
                <td className="py-2.5 px-4">Other male erectile dysfunction</td>
                <td className="py-2.5 px-4">Defined physical or mixed causes outside other subcodes</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4] tabular-nums">N52.9</td>
                <td className="py-2.5 px-4">Male ED, unspecified</td>
                <td className="py-2.5 px-4">Most frequent starting code before specialized diagnostic narrowing</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* INTERLINK: ED MEDICATION GUIDE (DRUG-INDUCED & SAFETY) */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Medications &amp; N52.2 Context</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Erectile Dysfunction Medication: How Treatments Work, Risks &amp; Weaning Safely
            </div>
            <div className="text-xs text-[#8e909a]">
              Explore how PDE5 therapies work alongside cardiovascular safety checks and why prescribers review interacting drugs carefully.
            </div>
          </div>
          <Link
            to="/blog/erectile-dysfunction-medication-how-it-works-types-risks-wean-off"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read ED Medication Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 4: F52.21 PSYCHOGENIC */}
      <section id="icd-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding F52.21 — Psychogenic Erectile Dysfunction
        </h2>

        <p>
          In the United States ICD-10-CM system, <strong className="text-[#fbf9f4]">F52.21</strong> stands for <em>Male erectile disorder</em> and typically points toward psychological or emotional contributors rather than primarily structural vascular damage.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-lg">
              <Brain className="w-5 h-5 text-[#c5a059]" />
              <span>Common Psychogenic Drivers</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#cac5be] list-disc pl-5">
              <li>Performance anxiety and fear of losing an erection mid-intimacy</li>
              <li>Relationship friction or unspoken communication strain</li>
              <li>Depression, chronic work pressure, or severe life stress</li>
              <li>Negative past sexual experiences creating hyper-vigilance</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-[#c5a059]/30 space-y-2.5">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-lg">
              <Activity className="w-5 h-5 text-[#c5a059]" />
              <span>Why It Still Feels Completely Physical</span>
            </div>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Men with <strong className="text-[#fbf9f4]">F52.21</strong> often still wake with morning erections or respond normally during relaxed solo time, yet struggle with a partner. When anxiety surges, fight-or-flight stress hormones such as <strong className="text-[#fbf9f4]">adrenaline</strong> constrict pelvic blood vessels—meaning the body&apos;s shutdown is real and physiological, even when blood vessels themselves are healthy.
            </p>
          </div>
        </div>

        <p>
          Effective support often combines psychosexual counselling, cognitive behavioral therapy (CBT), honest partner communication, and—in some clinician-guided cases—temporary medication to break a frustrating anxiety cycle.
        </p>

        {/* INTERLINK: PSYCHOLOGY OF STAMINA */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Unwinding F52.21 Performance Loops</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Psychology of Stamina: Ending Spectatoring &amp; Bedroom Anxiety
            </div>
            <div className="text-xs text-[#8e909a]">
              Practical cognitive reframes and sensory grounding habits that calm fight-or-flight interference during intimacy.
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
          description="Whether your doctor charted N52.9, N52.01, or F52.21, your daily habits determine how strongly your body responds. Discover Michael Manning's structured all-natural blueprint inside E.D. Elixir for stronger circulation and lasting confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />
      </section>

      {/* CHAPTER 5: INSURANCE COVERAGE */}
      <section id="icd-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Does Your Erectile Dysfunction ICD-10 Code Mean Insurance Will Pay?
        </h2>

        <p>
          Having a formal diagnosis code does not automatically guarantee your insurer will pay for every prescription or procedure. Coverage depends on your country, specific policy rules, medical-necessity criteria, in-network providers, and annual deductibles. Here is how five common care categories are typically handled:
        </p>

        {/* FIGURE 3: CLINICAL CONSULTATION & COVERAGE */}
        {post.images?.clinicalReview && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.clinicalReview}
              alt="Physician blood pressure monitor, brass stethoscope, and medical evaluation desk for documented cardiovascular and erectile care"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Documented Medical Necessity.</strong> Physician consultations and metabolic lab screenings are far more consistently covered than experimental clinics or branded luxury tablets.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Coverage &amp; Claims</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Doctor &amp; Urologist Consultations</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Standard medical evaluations with a primary care physician or urologist are commonly eligible under health plans, subject to normal copays, deductibles, and referral rules.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Diagnostic Blood Tests</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Labs evaluating fasting glucose or HbA1c, cholesterol/lipid panels, morning testosterone, and thyroid function are frequently covered as core preventive or diagnostic workups.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Prescription ED Pills</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Coverage for sildenafil, tadalafil, vardenafil, or avanafil varies sharply—some plans cover generic tablets with monthly quantity caps, while others exclude ED drugs or limit coverage to conditions such as BPH.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">4. Injections, Vacuum Devices &amp; Implants</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Plans may cover injectable therapies, vacuum devices, or penile prostheses when documented medical necessity (such as post-prostatectomy <span className="font-mono">N52.31</span>) and prior authorization criteria are satisfied.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#251518] border border-rose-500/35 space-y-2">
          <div className="text-xs font-mono text-rose-300 uppercase flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>5. Shockwave Therapy &amp; PRP Injections</span>
          </div>
          <p className="text-xs sm:text-sm text-[#f3d1d4]">
            Cash-pay clinic procedures such as low-intensity shockwave therapy or platelet-rich plasma (PRP) are frequently excluded by insurers as investigational—always verify written benefits before paying large upfront clinic fees.
          </p>
        </div>

        {/* INTERACTIVE 6-QUESTION INSURANCE CHECKLIST */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
                <span>Practical Billing Prep</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-[#fbf9f4]">
                6-Question Insurance Verification Checklist
              </h3>
            </div>
            <span className="text-xs font-mono text-[#c5a059] tabular-nums">
              {checkedInsuranceCount}/6 Checked
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              {
                key: 'prescriptionCoverage',
                q: '1. Does my plan cover generic sildenafil or tadalafil on its formulary?'
              },
              {
                key: 'quantityLimits',
                q: '2. Are monthly tablet quantity limits applied (e.g., 4–8 pills per month)?'
              },
              {
                key: 'priorAuth',
                q: '3. Does my medication, pump, or specialist test require prior authorization?'
              },
              {
                key: 'specialistReferral',
                q: '4. Do I need a primary-care referral before seeing an in-network urologist?'
              },
              {
                key: 'diagnosticLabs',
                q: '5. Are morning hormone, HbA1c, and lipid labs processed at an in-network lab?'
              },
              {
                key: 'outOfPocketGeneric',
                q: '6. Is a licensed pharmacy cash discount cheaper than my copay for generics?'
              }
            ].map((item) => {
              const checked = insuranceChecklist[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleInsuranceItem(item.key)}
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
                  <span className="text-xs sm:text-sm leading-snug">{item.q}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* INTERLINK: COMPLETE GUIDE TO ED PILLS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Generics, Dosages &amp; Out-of-Pocket Value</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Pills: Brand vs. Generic &amp; Dosing
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare bioequivalent generic sildenafil and tadalafil against brand-name Viagra and Cialis—plus side effects and alternatives.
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

      {/* CHAPTER 6: WHAT YOUR CODE TELLS YOU ABOUT NEXT STEPS */}
      <section id="icd-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          What Your Diagnosis Code Can Tell You About Your Next Steps
        </h2>

        <p>
          An ICD-10 code is only a starting label, yet pairing it with your symptoms helps focus your next conversation with a healthcare professional. Select a diagnosis pattern below:
        </p>

        {/* INTERACTIVE NEXT-STEP TABS */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { id: 'N52.01', label: 'N52.01 · Vascular' },
              { id: 'N52.02', label: 'N52.02 · Venous Leak' },
              { id: 'F52.21', label: 'F52.21 · Anxiety' },
              { id: 'N52.2', label: 'N52.2 · Drug-Induced' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveNextStep(tab.id)}
                className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer whitespace-nowrap truncate ${
                  activeNextStep === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-3">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#dfc58b]">{activeNextPlan.title}</h3>
              <p className="text-xs sm:text-sm text-[#8e909a] mt-0.5">{activeNextPlan.subtitle}</p>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#cac5be]">
              {activeNextPlan.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <HeartPulse className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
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
                The Breath of Stamina: Slow Down-Regulation Breathing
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
              <div className="text-xs text-[#dfc58b] font-semibold">Pelvic Muscle Coordination</div>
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
              <div className="text-xs text-[#dfc58b] font-semibold">Cardiovascular Habits</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Stamina Lifestyle: Sleep &amp; Daily Routine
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

      {/* CHAPTER 7: FAQ */}
      <section id="icd-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Frequently Asked Questions About Erectile Dysfunction ICD-10 Codes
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
      <section id="icd-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase flex items-center gap-1.5">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Conclusion</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            You Are More Than a Billing Code
          </h2>
          <p className="text-[#cac5be]">
            Seeing an erectile dysfunction ICD-10 code on your medical summary or insurance statement can feel unsettling at first. Labels such as N52.9, N52.01, or F52.21 look sterile and intimidating—yet they exist purely to help clinicians communicate, track care, and process claims.
          </p>
          <p className="text-[#cac5be]">
            A code does not define your future or guarantee your symptoms are permanent. Use it as a conversation starter: ask your doctor why that code was selected, what underlying physical, medication, or stress drivers might be present, and what steps make the most sense for restoring healthy function.
          </p>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            Because real recovery is not about changing a number on a medical form—it is about rebuilding your health, calming performance pressure, and reclaiming confidence in your intimate life.
          </p>
        </div>

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Ready to take practical action beyond a chart code? Unlock Michael Manning's complete step-by-step all-natural protocol inside E.D. Elixir designed to support stronger circulation, dependable firmness, and lasting bedroom confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This guide is for informational purposes only and does not replace professional medical advice, diagnosis, or insurance benefit counseling. Always consult your physician and health plan administrator for personalized clinical or billing guidance.
        </p>
      </section>
    </div>
  );
}
