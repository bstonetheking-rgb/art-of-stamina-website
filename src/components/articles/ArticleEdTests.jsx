import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Compass,
  Droplets,
  FlaskConical,
  HeartPulse,
  HelpCircle,
  Moon,
  Pill,
  ShieldCheck,
  Stethoscope,
  Wind,
  Zap
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleEdTests({ post }) {
  // Interactive FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(null);

  // Interactive IIEF-5 (SHIM) Self-Assessment Questionnaire state
  const [iiefScores, setIiefScores] = useState({
    q1: 4,
    q2: 4,
    q3: 4,
    q4: 4,
    q5: 4
  });

  // Interactive Post-Test Action Roadmap selector
  const [activeRoadmap, setActiveRoadmap] = useState('vascular');

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const iiefQuestions = [
    {
      key: 'q1',
      prompt: 'Question 1: How do you rate your confidence that you can get and keep an erection?',
      options: [
        { score: 1, label: 'Very low' },
        { score: 2, label: 'Low' },
        { score: 3, label: 'Moderate' },
        { score: 4, label: 'High' },
        { score: 5, label: 'Very high' }
      ]
    },
    {
      key: 'q2',
      prompt: 'Question 2: When you had erections with sexual stimulation, how often were they hard enough for penetration?',
      options: [
        { score: 1, label: 'Almost never / never' },
        { score: 2, label: 'A few times' },
        { score: 3, label: 'Sometimes' },
        { score: 4, label: 'Most of the time' },
        { score: 5, label: 'Almost always / always' }
      ]
    },
    {
      key: 'q3',
      prompt: 'Question 3: During sexual intercourse, how often were you able to maintain your erection after penetration?',
      options: [
        { score: 1, label: 'Almost never / never' },
        { score: 2, label: 'A few times' },
        { score: 3, label: 'Sometimes' },
        { score: 4, label: 'Most of the time' },
        { score: 5, label: 'Almost always / always' }
      ]
    },
    {
      key: 'q4',
      prompt: 'Question 4: During sexual intercourse, how difficult was it to maintain your erection until completion?',
      options: [
        { score: 1, label: 'Extremely difficult' },
        { score: 2, label: 'Very difficult' },
        { score: 3, label: 'Difficult' },
        { score: 4, label: 'Slightly difficult' },
        { score: 5, label: 'Not difficult' }
      ]
    },
    {
      key: 'q5',
      prompt: 'Question 5: When you attempted sexual intercourse, how often was it satisfactory for you?',
      options: [
        { score: 1, label: 'Almost never / never' },
        { score: 2, label: 'A few times' },
        { score: 3, label: 'Sometimes' },
        { score: 4, label: 'Most of the time' },
        { score: 5, label: 'Almost always / always' }
      ]
    }
  ];

  const totalIief =
    iiefScores.q1 + iiefScores.q2 + iiefScores.q3 + iiefScores.q4 + iiefScores.q5;

  const getIiefBand = (score) => {
    if (score >= 22) {
      return {
        band: '22–25: No ED Indicated by Screening Score',
        badge: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15',
        note: 'This screening range does not indicate significant reported erectile dysfunction, though isolated off nights or situational worry still benefit from protecting sleep, stress recovery, and cardiovascular habits.'
      };
    }
    if (score >= 17) {
      return {
        band: '17–21: Mild ED Screening Range',
        badge: 'text-[#dfc58b] border-[#c5a059]/40 bg-[#c5a059]/15',
        note: 'Suggests mild reported difficulty. Worth tracking morning erections for 7 days, reviewing sleep and performance pressure, and mentioning at a routine medical check-up.'
      };
    }
    if (score >= 12) {
      return {
        band: '12–16: Mild-to-Moderate ED Screening Range',
        badge: 'text-amber-300 border-amber-500/40 bg-amber-500/15',
        note: 'Suggests mild-to-moderate recurring difficulty. Bring this summary to a clinician to evaluate blood sugar, lipids, blood pressure, hormones, and medication side effects.'
      };
    }
    if (score >= 8) {
      return {
        band: '8–11: Moderate ED Screening Range',
        badge: 'text-orange-300 border-orange-500/40 bg-orange-500/15',
        note: 'Indicates moderate reported erection difficulty. A structured medical assessment (cardiovascular check, HbA1c, morning testosterone) is strongly recommended.'
      };
    }
    return {
      band: '5–7: Severe ED Screening Range',
      badge: 'text-rose-300 border-rose-500/40 bg-rose-500/15',
      note: 'Indicates significant reported erection difficulty. Schedule a physician or urologist evaluation rather than relying on trial-and-error supplements.'
    };
  };

  const iiefResult = getIiefBand(totalIief);

  const roadmapOptions = {
    vascular: {
      title: 'If Blood Flow or Cardiovascular Health Is a Concern',
      steps: [
        'Walk regularly and gradually build consistent aerobic conditioning.',
        'Eat a balanced diet rich in vegetables, fruits, whole grains, and legumes.',
        'Actively manage high blood pressure, cholesterol, and blood sugar with medical care.',
        'Avoid smoking and limit excessive alcohol consumption.',
        'Include dietary nitrates (such as beetroot and leafy greens) as part of balanced meals—recognizing they do not cure blocked arteries.'
      ]
    },
    pelvic: {
      title: 'If Pelvic Floor Problems Are Suspected',
      steps: [
        'Arrange an assessment with a qualified pelvic health physiotherapist.',
        'Treatment depends on whether muscles are weak, overactive, or poorly coordinated.',
        'Do not blindly perform hundreds of Kegels—overactive pelvic floors often require relaxation first.',
        'Practice gentle diaphragmatic breathing without forcing painful contractions.'
      ]
    },
    hormones: {
      title: 'If Hormone Levels Are Abnormal',
      steps: [
        'Discuss morning lab findings directly with your doctor.',
        'If total testosterone is low, clinicians generally repeat testing on a second morning before diagnosing deficiency.',
        'Support baseline wellness with 7–9 hours of sleep, resistance exercise, balanced food, and healthy weight.',
        'Avoid high-dose zinc or magnesium unless an actual deficiency is confirmed—megadoses carry risks.'
      ]
    },
    anxiety: {
      title: 'If Anxiety or Stress Is Contributing',
      steps: [
        'Communicate honestly with your partner to dissolve silent pressure.',
        'Stop treating every intimate encounter like a pass-or-fail exam.',
        'Make room for affection, touch, and closeness without demanding penetration every time.',
        'Practice slow abdominal breathing and consider counseling or sex therapy if anxiety persists.'
      ]
    },
    unclear: {
      title: 'If Your Initial Results Are Unclear',
      steps: [
        'Do not panic—multiple factors often overlap and more than one appointment may be needed.',
        'A normal blood test does not rule out all causes, and a single abnormal marker does not explain everything.',
        'Keep a calm written log of symptoms, sleep quality, medications, and test numbers for productive follow-ups.'
      ]
    }
  };

  const activeRoadmapData = roadmapOptions[activeRoadmap];

  const faqs = [
    {
      q: 'Can an online ED questionnaire diagnose erectile dysfunction?',
      a: 'No. The IIEF-5 is a validated screening questionnaire used by healthcare professionals, but it does not independently establish a diagnosis or identify the root cause. It helps measure the severity of reported erection difficulties.'
    },
    {
      q: 'What if I have morning wood every day but struggle with my partner?',
      a: 'Situational anxiety or relationship factors may be contributing, particularly if erections are easier when you are alone. However, morning erections do not prove that your physical health is perfect. A proper clinical assessment helps distinguish the possible causes.'
    },
    {
      q: 'Can I fail an ED test because I am nervous?',
      a: 'Yes. Anxiety can influence sexual response, including during clinical procedures such as a penile Doppler ultrasound examination. Experienced clinicians factor this in when interpreting test results and recommend further evaluation if needed.'
    },
    {
      q: 'Does a low IIEF-5 score mean I will need medication forever?',
      a: 'No. A low score indicates that you are experiencing erection difficulties, not that you require lifelong pills. Depending on the cause, some men improve through lifestyle repair, counseling, or treating an underlying health condition, while others benefit from ongoing medication.'
    },
    {
      q: 'Which blood test is most important for erectile dysfunction?',
      a: 'There is no single test that explains every case. Fasting glucose or HbA1c, lipid/cardiovascular risk panels, and morning testosterone assessment are commonly considered based on your medical history and symptoms.'
    },
    {
      q: 'Can I test for erectile dysfunction at home without equipment?',
      a: 'You can track morning erections, note patterns when alone versus with a partner, and complete the IIEF-5 screening questionnaire. These observations provide useful context to share with a doctor, though they cannot replace medical testing.'
    },
    {
      q: 'When should I see a doctor?',
      a: 'Arrange an appointment if erection difficulties keep happening, worsen over time, or affect your confidence and relationship. Seek urgent medical attention immediately if you experience chest pain, sudden vision loss, or other severe symptoms.'
    }
  ];

  return (
    <div className="space-y-12 text-[#cac5be] leading-relaxed font-sans text-base sm:text-lg">
      {/* INTRODUCTION */}
      <section id="test-intro" className="scroll-mt-24 space-y-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#12141e] border border-[#c5a059]/25 space-y-4">
          <div className="text-[#c5a059] font-semibold text-xs uppercase tracking-wider flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-[#c5a059]" />
            <span>Clinical Diagnostics &amp; Self-Assessment Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] leading-tight text-balance">
            Introduction: The Fear of Not Knowing
          </h2>
          <p className="text-[#a4a7b5] text-base sm:text-lg leading-relaxed">
            There is nothing more frustrating than having an off night in the bedroom and spending the next morning wondering what went wrong. Maybe you were tired, stressed from work, or had too much to drink—yet instead of moving on, uncertainty turns one disappointing night into nagging worry about your blood vessels, hormones, and confidence.
          </p>
        </div>

        <p>
          The uncertainty is often more stressful than the erection problem itself. When you don&apos;t understand what&apos;s happening, every intimate encounter can begin to feel like a high-stakes test you&apos;re afraid to fail.
        </p>

        <p>
          This is where structured <strong className="text-[#fbf9f4]">erectile dysfunction testing</strong> helps. Testing doesn&apos;t mean something is permanently broken—it replaces guesswork with clear information so you can take the right next step.
        </p>

        <p>
          In this guide, we&apos;ll cover how to distinguish physical vs. psychological patterns, walk through three simple at-home checks (including the morning wood tracking scale), provide an interactive <strong className="text-[#dfc58b]">IIEF-5 questionnaire</strong>, explain essential <strong className="text-[#dfc58b]">clinical blood tests</strong>, and review specialized urology evaluations like penile Doppler ultrasound.
        </p>

        {/* FIGURE 1: HERO IMAGE */}
        {post.images?.hero && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.hero}
              alt={post.heroImageAlt || 'Men’s erectile dysfunction diagnostic testing, laboratory vials, and clinical evaluation'}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover object-center"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Replacing Guesswork With Data.</strong> Combining quiet home observations, validated IIEF-5 screening, and targeted medical lab work reveals true root causes.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Diagnostic Blueprint</span>
            </figcaption>
          </figure>
        )}
      </section>

      {/* CHAPTER 1: PHYSICAL VS PSYCHOLOGICAL */}
      <section id="test-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Core Question — Is It Physical or Psychological?
        </h2>

        <p>
          To find a useful starting point, clinicians typically look at whether <strong className="text-[#fbf9f4]">physical (organic)</strong> factors, <strong className="text-[#fbf9f4]">psychological (psychogenic)</strong> factors, or an overlap of both are contributing.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#dfc58b] flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-[#c5a059]" />
              <span>Possible Physical Contributors</span>
            </h3>
            <ul className="space-y-1.5 text-sm text-[#cac5be] list-disc pl-5 marker:text-[#c5a059]">
              <li>High blood pressure, high cholesterol, or cardiovascular disease</li>
              <li>Diabetes affecting small blood vessels or peripheral nerves</li>
              <li>Hormonal disorders or side effects from prescription medicines</li>
              <li>Difficulties occur across situations, including solo masturbation</li>
              <li>Gradual decline in firmness and less frequent morning erections</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#dfc58b] flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#c5a059]" />
              <span>Possible Psychological Contributors</span>
            </h3>
            <ul className="space-y-1.5 text-sm text-[#cac5be] list-disc pl-5 marker:text-[#c5a059]">
              <li>Sudden onset after a stressful life event or disappointing night</li>
              <li>Erections are noticeably easier and firmer when alone</li>
              <li>Difficulties happen mainly with a specific partner or pressured scenario</li>
              <li>Worrying about losing the erection accelerates loss of firmness</li>
            </ul>
          </div>
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Remember: these are pattern clues, not strict diagnostic rules. Having morning erections does not prove blood vessels and nerves are completely healthy, just as missing morning erections does not automatically mean a serious disease.
        </p>

        {/* INTERLINKS: EARLY WARNING SIGNS & PSYCHOLOGY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Pattern Recognition</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Early Warning Signs of Erectile Dysfunction &amp; The Hardness Scale
              </div>
              <div className="text-xs text-[#8e909a]">
                Explore the 5 subtle symptoms men ignore and the Erection Hardness Score (EHS).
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
              <div className="text-xs text-[#dfc58b] font-semibold">Psychogenic Pressure</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Psychology of Stamina: Ending Spectatoring &amp; Anxiety
              </div>
              <div className="text-xs text-[#8e909a]">
                Understand how fight-or-flight worry suppresses arousal and how to restore calm presence.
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
        </div>
      </section>

      {/* CHAPTER 2: THREE SIMPLE AT-HOME CHECKS */}
      <section id="test-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Three Simple At-Home Checks You Can Start With
        </h2>

        <p>
          Before purchasing expensive home kits, three simple observations help organize what is happening in your body. Remember: these are <strong className="text-[#fbf9f4]">self-checks, not medical diagnostic tests</strong>.
        </p>

        {/* FIGURE 2: MORNING WOOD / REM SLEEP VISUAL */}
        {post.images?.nptSleep && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.nptSleep}
              alt="Serene luxury bedroom at dawn symbolizing nocturnal penile tumescence and REM sleep quality"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Nocturnal Penile Tumescence (NPT).</strong> Natural sleep-related erections occur during REM cycles; sleep quality, waking timing, stress, and medications all affect what you notice at dawn.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">7-Day Sleep Check</span>
            </figcaption>
          </figure>
        )}

        <div className="space-y-5">
          <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#dfc58b]">
              1. The Morning Wood Tracking Test (7-Day Observation)
            </h3>
            <p className="text-sm text-[#cac5be]">
              Morning erections are commonly the final noticeable phase of <strong className="text-[#fbf9f4]">nocturnal penile tumescence</strong> during REM sleep. For seven mornings, log sleep quality, stress, and waking firmness on a simple 0–4 scale:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
              {[
                { num: '0', label: 'No erection noticed' },
                { num: '1', label: 'Slight enlargement, mostly soft' },
                { num: '2', label: 'Partially firm' },
                { num: '3', label: 'Firm enough for sex' },
                { num: '4', label: 'Fully rigid' }
              ].map((lvl) => (
                <div key={lvl.num} className="p-3 rounded-xl bg-[#0e1018] border border-white/10 space-y-1">
                  <div className="font-mono font-bold text-[#c5a059] tabular-nums">Level {lvl.num}</div>
                  <div className="text-[#b8b5ab]">{lvl.label}</div>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Consistent morning erections are reassuring, though they don&apos;t rule out physical ED—and missing them for a few days isn&apos;t a diagnosis on its own. If morning erections disappear consistently alongside daytime difficulties, share your 7-day log with a physician.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">2. The Solo Baseline Check</h3>
              <p className="text-xs sm:text-sm text-[#a4a7b5]">
                In a calm, unrushed setting without turning intimacy into an exam, notice whether arousal and firmness respond normally alone. Stronger solo erections than partnered ones often point toward situational or performance pressure; difficulties across all settings suggest investigating physical health.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">3. Positional Firmness Observation</h3>
              <p className="text-xs sm:text-sm text-[#a4a7b5]">
                If erections consistently soften when standing or switching positions, mention that pattern to a doctor. Note: <strong className="text-[#fbf9f4]">no home standing test can diagnose a venous leak</strong> or prove pelvic muscles are clamping arteries; firmness naturally fluctuates with stimulation and anxiety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: INTERACTIVE IIEF-5 / SHIM QUESTIONNAIRE */}
      <section id="test-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Official Clinical Questionnaire — The IIEF-5 Self-Assessment
        </h2>

        <p>
          The <strong className="text-[#fbf9f4]">IIEF-5</strong> (also called the Sexual Health Inventory for Men, or SHIM) is a validated five-question screening tool used by doctors worldwide to quantify reported erection difficulties over the previous six months. It is a screening aid—not a diagnosis.
        </p>

        {/* INTERACTIVE IIEF-5 CALCULATOR */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4 text-[#c5a059]" />
                <span>Interactive IIEF-5 / SHIM Screening Calculator</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fbf9f4]">
                Rate Your Last 6 Months (Points 1–5)
              </h3>
            </div>
            <div className="text-right">
              <div className="text-xs text-[#8e909a]">Total Screening Score</div>
              <div className="font-mono text-2xl font-extrabold text-[#dfc58b] tabular-nums">
                {totalIief} <span className="text-sm text-[#8e909a] font-normal">/ 25</span>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {iiefQuestions.map((item) => (
              <div key={item.key} className="p-4 rounded-xl bg-[#0e1018] border border-white/10 space-y-3">
                <div className="text-sm font-semibold text-[#fbf9f4]">{item.prompt}</div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {item.options.map((opt) => {
                    const isSelected = iiefScores[item.key] === opt.score;
                    return (
                      <button
                        key={opt.score}
                        type="button"
                        onClick={() =>
                          setIiefScores((prev) => ({ ...prev, [item.key]: opt.score }))
                        }
                        className={`p-2.5 rounded-lg text-left sm:text-center border text-xs transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#c5a059] text-black border-[#dfc58b] font-bold'
                            : 'bg-[#161926] text-[#b8b5ab] border-white/10 hover:text-white'
                        }`}
                      >
                        <div className="font-mono text-[11px] opacity-80 tabular-nums">
                          {opt.score} pt{opt.score > 1 ? 's' : ''}
                        </div>
                        <div className="leading-snug">{opt.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-[#c5a059]/35 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${iiefResult.badge}`}>
                {iiefResult.band}
              </span>
              <span className="text-xs text-[#8e909a]">Educational Screening Only</span>
            </div>
            <p className="text-xs sm:text-sm text-[#cac5be] leading-relaxed">{iiefResult.note}</p>
          </div>
        </div>

        {/* SCORING REFERENCE TABLE */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12141e]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#181b2a] border-b border-white/10 text-[#dfc58b]">
                <th className="py-3 px-4 font-bold">Total IIEF-5 Score</th>
                <th className="py-3 px-4 font-bold">Screening Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[#cac5be] tabular-nums">
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4]">22–25</td>
                <td className="py-2.5 px-4">No ED indicated by this screening score</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4]">17–21</td>
                <td className="py-2.5 px-4">Mild ED</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4]">12–16</td>
                <td className="py-2.5 px-4">Mild-to-moderate ED</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4]">8–11</td>
                <td className="py-2.5 px-4">Moderate ED</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono font-bold text-[#fbf9f4]">5–7</td>
                <td className="py-2.5 px-4">Severe ED</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* MID-ARTICLE BOOK PROMO: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Once you know your baseline pattern, take practical daily action. Discover Michael Manning's structured all-natural approach inside E.D. Elixir designed to support circulation, firmer erections, and lasting bedroom assurance."
          ctaLabel="GET E.D. ELIXIR NOW"
        />
      </section>

      {/* CHAPTER 4: ESSENTIAL BLOOD TESTS */}
      <section id="test-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Essential Blood Tests for Erectile Dysfunction
        </h2>

        <p>
          There is no single universal blood panel required for every man—your doctor chooses tests based on your symptoms, age, and medical risk profile. Here are the key biomarkers commonly reviewed:
        </p>

        {/* FIGURE 3: CLINICAL BLOOD PANEL */}
        {post.images?.bloodPanel && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.bloodPanel}
              alt="Laboratory blood test tubes for testosterone, HbA1c glucose, lipid profile, thyroid, and prolactin evaluation"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Targeted Metabolic &amp; Hormone Labs.</strong> Morning testosterone, HbA1c/fasting glucose, lipid panels, thyroid TSH, and prolactin help uncover treatable physical drivers.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Laboratory Diagnostics</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Total &amp; Free Testosterone (Morning Draw)</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Drawn in the morning when levels peak; if low, repeated on a second morning alongside SHBG or free testosterone before confirming deficiency. One low number alone does not automatically mean TRT.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Fasting Glucose &amp; HbA1c</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              HbA1c estimates average blood sugar over 2–3 months while fasting glucose gives a spot reading—crucial for spotting prediabetes or diabetes that can quietly harm blood vessels and nerves.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Lipid Profile (Cholesterol &amp; Triglycerides)</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Evaluates Total, LDL, HDL, and triglycerides (plus ApoB selectively if your risk profile warrants it) to detect arterial plaque risk affecting penile and heart circulation.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">4. Thyroid Function (TSH) &amp; Prolactin</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              TSH screens underactive or overactive thyroid patterns (especially with weight shifts or fatigue). Prolactin is checked when symptoms or hormone results suggest pituitary disruption.
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#8e909a]">
          <strong className="text-[#dfc58b]">Note on Estradiol &amp; hs-CRP:</strong> Neither is routinely required in every ED workup; physicians add estradiol selectively for hormone findings or hs-CRP selectively for broader cardiovascular risk profiling.
        </p>

        {/* INTERLINK: ENDOCRINE ARCHITECTURE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Interpreting Hormone Panels</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              [The Endocrine Architecture] Total vs. Free Testosterone, SHBG &amp; Estradiol Balance
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn how doctors interpret SHBG binding, thyroid markers, and repeat morning hormone draws.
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

      {/* CHAPTER 5: ADVANCED CLINICAL TESTS */}
      <section id="test-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Advanced Clinical Tests — What Urologists May Recommend
        </h2>

        <p>
          When initial medical history, physical exams, and blood labs need deeper vascular clarification, a urologist may selectively recommend specialized procedures:
        </p>

        {/* FIGURE 4: PENILE DOPPLER CLINICAL VISUAL */}
        {post.images?.dopplerVisual && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.dopplerVisual}
              alt="Penile duplex Doppler ultrasound vascular flow illustration on dark obsidian background"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 4: Penile Duplex Doppler Evaluation.</strong> High-resolution ultrasound measures arterial inflow and venous retention patterns when specialist vascular diagnosis is required.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Urology Assessment</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">1. Penile Duplex Doppler Ultrasound</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Ultrasound imaging—often paired with an in-office vasodilator micro-injection—assesses arterial inflow and veno-occlusive function. Used selectively when vascular ED is suspected or oral therapy fails; nervous tension during the clinic visit must be factored into interpretation.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">2. Nocturnal Erection Monitoring</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Nocturnal penile tumescence and rigidity (NPTR) devices record sleep-related erections overnight. Not needed for most men, as history, exam, and blood work usually guide care directly.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">3. Focused Physical Examination</h3>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Blood pressure, peripheral circulation, genital anatomy, testicular volume, and sensory/neurological checks catch physical clues questionnaires and labs alone cannot see.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 6: PELVIC FLOOR CONTRIBUTION */}
      <section id="test-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Could Your Pelvic Floor Be Contributing?
        </h2>

        <p>
          Pelvic floor muscles support the bladder, bowel, and sexual function. Problems arise when muscles are weak, poorly coordinated, or chronically tense—with signs such as pelvic discomfort, pain during or after ejaculation, urinary hesitancy/urgency, or discomfort after long sitting.
        </p>

        <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-4">
          <div className="font-serif font-bold text-lg text-[#dfc58b] flex items-center gap-2">
            <Wind className="w-4 h-4 text-[#c5a059]" />
            <span>Gentle Diaphragmatic Breathing (Relaxation Exercise, Not a Diagnostic Test)</span>
          </div>
          <ol className="space-y-1.5 text-sm text-[#dedad2] list-decimal pl-5 tabular-nums">
            <li>Sit or lie somewhere comfortable with one hand resting on your abdomen.</li>
            <li>Inhale slowly through your nose, letting your belly expand naturally.</li>
            <li>Exhale gently without forcing pelvic muscles to clench.</li>
            <li>Repeat calmly for several minutes to notice baseline tension.</li>
          </ol>
          <p className="text-xs text-[#a4a7b5]">
            <strong className="text-[#fbf9f4]">Important caution:</strong> Avoid repeatedly stopping your urine stream to test pelvic strength—it is unreliable and can disrupt healthy bladder emptying. See a pelvic physiotherapist if pelvic pain or urinary symptoms persist.
          </p>
        </div>

        {/* INTERLINK: PELVIC FLOOR CONTROL */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Pelvic Muscle Assessment &amp; Release</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Pelvic Floor Control &amp; Reverse Kegels: Relaxation vs. Overtraining
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn when pelvic muscles need down-training rather than endless Kegel clenching.
            </div>
          </div>
          <Link
            to="/blog/pelvic-floor-reverse-kegel-stamina"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Pelvic Control Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 7: POST-TEST ACTION ROADMAP */}
      <section id="test-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Your Post-Test Action Roadmap
        </h2>

        <p>
          Testing creates value when it guides sensible next steps with your clinician. Select the outcome profile that best matches your results to view practical priorities:
        </p>

        {/* INTERACTIVE ROADMAP TABS */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {[
              { id: 'vascular', label: 'Blood Flow' },
              { id: 'pelvic', label: 'Pelvic Floor' },
              { id: 'hormones', label: 'Hormones' },
              { id: 'anxiety', label: 'Stress / Anxiety' },
              { id: 'unclear', label: 'Unclear Labs' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveRoadmap(tab.id)}
                className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer whitespace-nowrap truncate ${
                  activeRoadmap === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#dfc58b]">{activeRoadmapData.title}</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#cac5be]">
              {activeRoadmapData.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* INTERLINKS: MEDICATIONS, SUPPLEMENTS, LIFESTYLE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Prescription Options</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                ED Medication: Viagra, Cialis &amp; Exit Strategy
              </div>
              <div className="text-xs text-[#8e909a]">
                Compare PDE5 options, nitrate rules, and weaning off safely.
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

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Evidence Check</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Best Natural Supplements for ED
              </div>
              <div className="text-xs text-[#8e909a]">
                L-Citrulline, Ginseng, Zinc, Vitamin D3 &amp; hype warnings.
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
              <div className="text-xs text-[#dfc58b] font-semibold">Daily Foundation</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Stamina Lifestyle Blueprint
              </div>
              <div className="text-xs text-[#8e909a]">
                Circadian sleep, walking, nutrition, and stress boundaries.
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

        {/* INTERLINK: COMPLETE GUIDE TO ED PILLS */}
        <div className="my-4 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Dosages, Side Effects &amp; Alternatives</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Pills: Types, Dosages &amp; Natural Options
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare 25mg–100mg Sildenafil, daily vs. on-demand Tadalafil, generic bioequivalence, and why pills sometimes fail.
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

        {/* INTERLINK: ICD-10 CODES GUIDE */}
        <div className="my-4 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <ClipboardCheck className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Medical Summaries &amp; Insurance Coding</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction ICD-10 Codes: N52.9, N52.01 &amp; F52.21
            </div>
            <div className="text-xs text-[#8e909a]">
              Decode what your lab and consultation diagnosis code means—and how insurance reviews treatments and testing.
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
        <div className="my-4 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Matching Results to Therapy</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Best Erectile Dysfunction Treatments Ranked: From Natural Fixes to Modern Medicine
            </div>
            <div className="text-xs text-[#8e909a]">
              Once your screening points to vascular, pelvic, hormonal, or anxiety causes, see which treatment tier fits best.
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

        {/* INTERLINK: HOME ED TEST STEP-BY-STEP GUIDE */}
        <div className="my-4 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <ClipboardCheck className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Calm At-Home Observation</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              How Can I Test for Erectile Dysfunction at Home? A Step-by-Step Guide
            </div>
            <div className="text-xs text-[#8e909a]">
              Includes a printable symptom tracking checklist, stamp test limits, pelvic floor &amp; nerve red flags, and home hormone test caveats.
            </div>
          </div>
          <Link
            to="/blog/how-to-test-for-erectile-dysfunction-at-home-step-by-step-guide"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>Read Home Test Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 8: FAQ */}
      <section id="test-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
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

      {/* CONCLUSION + BOOK BRIDGE */}
      <section id="test-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: From Diagnosis to Understanding
          </h2>
          <p className="text-[#cac5be]">
            An erectile dysfunction test is not a judgment on your character, worth, or masculinity—it is simply a way to hear what your body is telling you. One off night does not mean ED, while recurring changes deserve thoughtful medical attention because of links with diabetes, high blood pressure, and heart health.
          </p>
          <p className="text-[#cac5be]">
            Start with calm home tracking, note morning erections, complete the IIEF-5 screening summary, and speak with a healthcare professional before wasting money on random supplements or unproven home kits.
          </p>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            Your goal isn&apos;t chasing a perfect test score—it&apos;s protecting your vascular health, restoring confidence, and enjoying intimacy without fear.
          </p>
        </div>

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Testing clarifies where your baseline sits—now build healthier circulation from the inside out. Discover Michael Manning's step-by-step all-natural protocol inside E.D. Elixir for stronger blood flow, reliable firmness, and lasting confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This article and the interactive IIEF-5 calculator are for educational purposes only and do not constitute medical diagnosis or treatment. Always consult a qualified physician or urologist for clinical evaluation, blood testing, or persistent erectile difficulties.
        </p>
      </section>
    </div>
  );
}
