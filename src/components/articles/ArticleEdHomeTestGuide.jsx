import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  FlaskConical,
  HeartPulse,
  HelpCircle,
  Moon,
  ShieldCheck,
  Stethoscope,
  TestTube2,
  Wind,
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';
import { FEATURED_BOOK } from '../../config';

const SYMPTOM_CHECKLIST = [
  { id: 'freq', label: 'Frequency', detail: 'How often erection difficulties occur (occasional vs. recurring)' },
  { id: 'morning', label: 'Morning erections', detail: 'Whether nighttime or morning erections have changed' },
  { id: 'sleep', label: 'Sleep', detail: 'Typical sleep duration, quality, and any heavy snoring' },
  { id: 'stress', label: 'Stress', detail: 'Whether symptoms line up with stressful weeks or anxiety' },
  { id: 'meds', label: 'Medication', detail: 'Any recently started or changed prescription medications' },
  { id: 'health', label: 'General health', detail: 'Shifts in daily energy, mood, or sexual desire' },
  { id: 'history', label: 'Medical history', detail: 'Existing diabetes, high blood pressure, or heart conditions' },
];

export default function ArticleEdHomeTestGuide({ post }) {
  const [factorTab, setFactorTab] = useState('physical');
  const [checkedItems, setCheckedItems] = useState(['freq', 'morning']);
  const [diaryCopied, setDiaryCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const toggleCheckItem = (id) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyChecklist = () => {
    const lines = SYMPTOM_CHECKLIST.map(
      (item) => `[${checkedItems.includes(item.id) ? 'x' : ' '}] ${item.label}: ${item.detail}`
    );
    const text = `ED Symptom Tracking Notes (For Doctor Visit)\n${lines.join('\n')}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setDiaryCopied(true);
      setTimeout(() => setDiaryCopied(false), 2500);
    }
  };

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? -1 : idx));
  };

  const faqs = [
    {
      q: 'Can I accurately test for erectile dysfunction at home?',
      a: 'You can monitor symptoms, morning erections, sleep patterns, and other changes, but no simple home test can reliably diagnose ED or determine its exact cause. A medical assessment is necessary when difficulties are persistent.',
    },
    {
      q: 'Does having morning erections mean I do not have erectile dysfunction?',
      a: 'No. Morning erections may provide useful information about nighttime erectile activity, but their presence does not rule out ED. A person can experience morning erections and still have difficulties during sexual activity.',
    },
    {
      q: 'Does the stamp test really work?',
      a: 'The traditional stamp test was historically used to look for evidence of nighttime erections. However, it is not sufficiently reliable for diagnosing erectile dysfunction. Modern clinical assessment uses more appropriate testing methods when necessary.',
    },
    {
      q: 'Can anxiety cause erectile dysfunction?',
      a: 'Yes. Anxiety and stress can interfere with the nervous system responses involved in erections. However, physical and psychological causes frequently overlap, so recurring symptoms should not automatically be attributed to anxiety.',
    },
    {
      q: 'Can low testosterone cause erectile dysfunction?',
      a: 'Low testosterone can contribute to reduced sexual desire and sometimes erectile difficulties. However, many cases of ED are associated with vascular, neurological, medication-related, or psychological factors instead.',
    },
    {
      q: 'Should I buy a home testosterone test?',
      a: 'A reputable laboratory-based test may provide preliminary information, but abnormal results should be confirmed through appropriate medical testing. Testosterone treatment should never be started based solely on an unconfirmed home result.',
    },
    {
      q: 'When should I stop relying on home observations and see a doctor?',
      a: 'If erection difficulties are recurring, affecting your quality of life, or developing alongside other health symptoms, arrange a medical appointment. Sudden genital numbness with bladder or bowel changes or leg weakness requires emergency assessment.',
    },
  ];

  return (
    <div className="space-y-12 text-[#dedad2] leading-relaxed text-base sm:text-[17px]">
      {/* INTRODUCTION */}
      <section id="ht-intro" className="scroll-mt-24 space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#dfc58b]">
          <BookOpen className="w-4 h-4 text-[#c5a059]" />
          <span>Introduction · Calm, Informed Self-Monitoring</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance leading-tight">
          Understanding Your Body Without the Embarrassment
        </h2>

        <p>
          Erectile dysfunction is one of those health concerns that many men find difficult to discuss openly. Even when the problem becomes frequent, some would rather search for answers online than arrange a medical appointment.
        </p>

        <p>
          For many, the hesitation comes from embarrassment. Talking about erection difficulties can feel uncomfortable, particularly when you are unsure what is causing the problem. You might wonder whether it has something to do with blood circulation, hormones, stress, anxiety, or an underlying health condition.
        </p>

        <p>
          Naturally, you want answers before making decisions about treatment. This is why searches such as <em>&ldquo;how can I test for erectile dysfunction at home?&rdquo;</em> have become increasingly common. Men want practical ways to understand their symptoms, recognize possible warning signs, and determine whether they should seek medical attention.
        </p>

        <p className="text-[#fbf9f4] font-serif text-lg sm:text-xl italic">
          However, there is an important distinction between monitoring your symptoms and diagnosing erectile dysfunction.
        </p>

        <p>
          No simple bedroom experiment can confirm whether your arteries, nerves, pelvic muscles, or hormones are functioning normally. In this guide, we explore nighttime erections, the traditional stamp test, erection patterns, pelvic floor symptoms, hormone testing options, and other useful observations—plus what these checks can and cannot tell you.
        </p>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#dfc58b]">
            <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
            <span>Companion Clinical Reference</span>
          </div>
          <p className="text-sm text-[#cac5be]">
            Want to go further into scored questionnaires like the IIEF-5 and clinical Doppler or blood panels? Pair this step-by-step home guide with our{' '}
            <Link
              to="/blog/complete-guide-erectile-dysfunction-tests-home-lab-root-cause"
              className="text-[#dfc58b] hover:underline font-medium"
            >
              Complete Guide to Erectile Dysfunction Tests
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CHAPTER 1 */}
      <section id="ht-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          What Should You Look for When Checking for Erectile Dysfunction?
        </h2>

        <p>
          Before attempting any home test for ED, it helps to understand what erectile dysfunction actually means: <strong className="text-[#fbf9f4]">the persistent or recurring difficulty of achieving or maintaining an erection suitable for sexual activity</strong>.
        </p>

        <p>
          An occasional erection problem does not automatically mean you have ED. Physical exhaustion, stress, relationship difficulties, poor sleep, alcohol, and temporary illness can all affect erectile performance. When the problem happens repeatedly, however, it deserves attention because erections depend on five systems working together:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: HeartPulse,
              title: 'Blood Circulation',
              desc: 'Healthy arteries must deliver sufficient blood to the erectile tissue.',
            },
            {
              icon: Activity,
              title: 'Nervous System',
              desc: 'Nerve signals help coordinate the physical processes involved in an erection.',
            },
            {
              icon: FlaskConical,
              title: 'Hormones',
              desc: 'Testosterone and other hormones contribute to sexual health and desire.',
            },
            {
              icon: Wind,
              title: 'Pelvic Floor Muscles',
              desc: 'These muscles contribute to normal pelvic function and help support erectile mechanics.',
            },
            {
              icon: Brain,
              title: 'Psychological Wellbeing',
              desc: 'Stress, anxiety, depression, and relationship concerns can influence sexual responses.',
            },
          ].map((sys) => {
            const Icon = sys.icon;
            return (
              <div
                key={sys.title}
                className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2"
              >
                <div className="flex items-center gap-2 font-serif font-bold text-base text-[#dfc58b]">
                  <Icon className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                  <span>{sys.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#b8b5ab]">{sys.desc}</p>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Because all these systems interact, some men experience problems mainly during stressful situations, while others notice difficulties regardless of their circumstances. Understanding the pattern is a useful starting point, even though it cannot identify the exact cause on its own.
        </p>
      </section>

      {/* CHAPTER 2 */}
      <section id="ht-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding Nighttime Erections and the Stamp Test
        </h2>

        <p>
          One of the most frequently discussed ways of checking erectile function at home involves observing nighttime erections—known medically as <strong className="text-[#fbf9f4]">Nocturnal Penile Tumescence (NPT)</strong>. These are a normal physiological occurrence associated with sleep stages, particularly REM sleep, and happen without sexual dreams or conscious stimulation.
        </p>

        {/* FIGURE 1: REM SLEEP & NPT */}
        {post.images?.nptSleep && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.nptSleep}
              alt="Tranquil charcoal linen bed illuminated by pale amber morning sunlight filtering through sheer curtains"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Nighttime Erections &amp; Sleep.</strong> Spontaneous erections during REM sleep are influenced by sleep quality, stress, medications, and cardiovascular health.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">NPT Observation</span>
            </figcaption>
          </figure>
        )}

        <div className="space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
            <h3 className="font-serif text-xl font-bold text-[#fbf9f4] flex items-center gap-2">
              <Moon className="w-5 h-5 text-[#c5a059]" />
              <span>Why Do Nighttime Erections Matter?</span>
            </h3>
            <p className="text-sm text-[#cac5be]">
              Healthcare professionals sometimes ask about nighttime erections because they show how the body responds outside conscious sexual situations. Someone who struggles during partnered intimacy yet notices regular nighttime erections may have a different pattern from someone who rarely experiences them—but that alone does <strong className="text-white">not</strong> prove the cause is purely psychological.
            </p>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Sleep quality, age, medications, alcohol, stress, and medical conditions all affect nighttime erections. Their presence or absence alone cannot confirm whether ED is physical or psychological.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#dfc58b]">
                What Is the Traditional Stamp Test?
              </h3>
              <p className="text-sm text-[#cac5be]">
                Historically, men wrapped a strip of connected postage stamps around the penis before sleep—reasoning that separated stamps indicated overnight expansion. While inexpensive, it has major limitations: a broken strip does not prove a full erection occurred, and an intact strip does not prove nighttime erections were absent.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-[#c5a059]/30 space-y-2.5">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#dfc58b]">
                Is There a Reliable Home Version?
              </h3>
              <p className="text-sm text-[#cac5be]">
                There is no validated DIY tape or stamp test that can accurately diagnose erectile dysfunction. A far more useful approach is simply observing your general sleep quality and morning erection patterns over several weeks—and sharing consistent changes with a healthcare professional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3 */}
      <section id="ht-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding Your Erection Patterns
        </h2>

        <p>
          Rather than repeatedly testing yourself, step back and examine the broader pattern across different circumstances. Consider these seven questions:
        </p>

        <div className="p-6 rounded-2xl bg-[#141624] border border-white/10 space-y-3">
          <ul className="space-y-2.5 text-sm text-[#dedad2]">
            {[
              'Do erection difficulties happen occasionally or regularly?',
              'Did the problem begin suddenly or develop gradually?',
              'Do you experience changes in morning erections?',
              'Have you noticed a reduction in sexual desire?',
              'Are the difficulties associated with periods of stress or poor sleep?',
              'Have you recently started taking medication?',
              'Do you have a history of diabetes, high blood pressure, or cardiovascular problems?',
            ].map((q) => (
              <li key={q} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
            Why Morning Erections Are Worth Noting
          </h3>
          <p className="text-sm text-[#cac5be]">
            Morning erections naturally fluctuate with age, sleep quality, overall health, and medications. A noticeable drop in morning erections alongside recurring erection difficulties is worth sharing with your doctor—yet missing a morning erection does not automatically signal a physical defect, and having morning erections does not rule out ED. The overall trend matters far more than any single morning.
          </p>
        </div>

        <p className="text-sm text-[#a4a7b5]">
          For a deeper breakdown of gradual changes like reduced firmness or positional fade, explore our guides on{' '}
          <Link
            to="/blog/early-warning-signs-erectile-dysfunction-natural-fixes"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            early warning signs of erectile dysfunction
          </Link>{' '}
          and{' '}
          <Link
            to="/blog/early-signs-and-symptoms-of-erectile-dysfunction-subtle-clues"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            subtle early ED symptoms and heart health
          </Link>
          .
        </p>
      </section>

      {/* CHAPTER 4 */}
      <section id="ht-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding Physical and Psychological Factors
        </h2>

        <p>
          Erectile dysfunction is often framed as strictly physical or strictly psychological, yet many men experience a blend of both. An initial physical hiccup can trigger performance anxiety, which then compounds the physical response.
        </p>

        {/* Interactive Factor Comparison Tabs */}
        <div className="p-6 sm:p-7 rounded-2xl bg-[#141624] border border-[#c5a059]/30 space-y-5">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'physical', label: 'Physical Contributors' },
              { id: 'psychological', label: 'Psychological Contributors' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFactorTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  factorTab === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {factorTab === 'physical' ? (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#dedad2]">
                {[
                  'Diabetes and blood sugar problems',
                  'High blood pressure',
                  'Cardiovascular disease',
                  'High cholesterol',
                  'Hormonal disorders',
                  'Certain prescription medications',
                  'Nerve damage',
                  'Smoking and excessive alcohol consumption',
                ].map((item) => (
                  <div
                    key={item}
                    className="p-3 rounded-lg bg-[#0e1018] border border-white/5 flex items-center gap-2"
                  >
                    <HeartPulse className="w-3.5 h-3.5 text-[#c5a059] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-[#a4a7b5]">
                Diabetes and cardiovascular conditions can impair blood vessels and nerves across the entire body—including the narrow arteries supplying the penis.
              </p>
            </div>
          ) : (
            <div className="space-y-3 text-sm text-[#cac5be]">
              <p>
                Stress, anxiety, depression, relationship tension, and fear of sexual failure can all interfere with erection quality. A common pattern is responding well in relaxed solo settings while struggling under pressure.
              </p>
              <p className="text-[#dedad2]">
                These symptoms are <strong className="text-white">not imaginary</strong>—psychological stress releases adrenaline and activates real physical responses that constrict blood flow and interrupt arousal. Learn practical calming tools in our{' '}
                <Link
                  to="/blog/the-psychology-of-stamina-rewiring-brain-performance"
                  className="text-[#dfc58b] hover:underline font-medium"
                >
                  psychology of stamina guide
                </Link>
                .
              </p>
            </div>
          )}
        </div>

        {/* MID-ARTICLE FEATURED BOOK PROMO: E.D. ELIXIR */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline={`${FEATURED_BOOK.title}: Practical Support Beyond Guesswork`}
          description={`Once you understand what influences your erectile health, take informed daily action. Explore ${FEATURED_BOOK.author}'s natural approach to healthy circulation and lasting confidence inside ${FEATURED_BOOK.title}.`}
          ctaLabel="EXPLORE E.D. ELIXIR"
        />
      </section>

      {/* CHAPTER 5 */}
      <section id="ht-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Pelvic Floor Health and Erectile Function
        </h2>

        <p>
          The pelvic floor supports bladder control, bowel function, and sexual function, helping stabilize blood flow during an erection. Symptoms worth discussing with a healthcare professional include:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#dedad2]">
          {[
            'Persistent pelvic discomfort',
            'Pain around the perineum (between scrotum and anus)',
            'Difficulty relaxing the pelvic muscles',
            'Urinary urgency or difficulty controlling urine',
            'Discomfort during ejaculation',
            'Persistent lower pelvic tension',
          ].map((sign) => (
            <div
              key={sign}
              className="p-3.5 rounded-xl bg-[#131520] border border-white/10 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>{sign}</span>
            </div>
          ))}
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fbf9f4]">
            Can You Check Your Pelvic Floor at Home?
          </h3>
          <p className="text-sm text-[#cac5be]">
            You can notice whether you carry persistent discomfort, tension, or difficulty releasing pelvic muscles—but pressing the perineum to judge firmness is <strong className="text-white">not</strong> a medically validated test. Avoid assuming more Kegels are always better: some men need gentle strengthening, while others carry overly tight muscles that require relaxation training guided by a pelvic health physiotherapist.
          </p>
          <p className="text-xs sm:text-sm text-[#a4a7b5]">
            Read more about muscle balance in our guides to{' '}
            <Link
              to="/blog/pelvic-floor-reverse-kegel-stamina"
              className="text-[#dfc58b] hover:underline font-medium"
            >
              reverse Kegels &amp; pelvic floor release
            </Link>{' '}
            and{' '}
            <Link
              to="/blog/pelvic-floor-synergy-functional-kinetic-chain-stamina"
              className="text-[#dfc58b] hover:underline font-medium"
            >
              pelvic floor kinetic chain synergy
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CHAPTER 6 */}
      <section id="ht-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Can You Test Your Nerve Function at Home?
        </h2>

        <p>
          Nerves carry signals between the brain, spinal cord, and reproductive organs. Clinicians sometimes examine the <strong className="text-[#fbf9f4]">bulbocavernosus reflex</strong> during a neurological exam, which evaluates a pathway linked to the sacral spinal cord and pelvic floor muscles.
        </p>

        <p className="text-sm sm:text-base text-[#cac5be]">
          However, this is <strong className="text-white">not a reliable DIY test</strong>. Trying to trigger the reflex yourself—and guessing what a visible or absent response means—can easily mislead you. Instead, watch for symptoms that genuinely merit professional evaluation:
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#dedad2]">
          {[
            'Persistent numbness around the groin',
            'Unexplained changes in genital sensation',
            'Ongoing pelvic discomfort',
            'New urinary problems',
            'Changes in bowel control',
            'Sexual function changes after injury or surgery',
          ].map((symptom) => (
            <li
              key={symptom}
              className="p-3.5 rounded-xl bg-[#131520] border border-white/10 flex items-start gap-2"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{symptom}</span>
            </li>
          ))}
        </ul>

        <div className="p-4 rounded-xl bg-[#2a1717] border border-rose-500/40 text-xs sm:text-sm text-rose-200 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Emergency Warning:</strong> Sudden genital numbness accompanied by new bladder or bowel control problems, leg weakness, or severe back pain requires immediate emergency medical attention.
          </span>
        </div>
      </section>

      {/* CHAPTER 7 */}
      <section id="ht-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          At-Home Testosterone Tests: Are They Worth It?
        </h2>

        <p>
          Low testosterone can contribute to reduced libido and sometimes erectile difficulties, though it is not the driver behind every case of ED. Some companies sell home saliva or finger-prick blood kits to give a preliminary snapshot of hormone levels—but accuracy depends heavily on collection method, timing, and laboratory quality.
        </p>

        {/* FIGURE 2: HORMONE & LAB PANEL */}
        {post.images?.hormonePanel && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.hormonePanel}
              alt="Three unlabelled frosted and amber glass laboratory vials arranged on a brushed brass tray resting on dark charcoal slate"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Clinical Confirmation Matters.</strong> Because testosterone peaks in the morning and fluctuates daily, abnormal home kit results should be confirmed with repeat morning clinical blood tests.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Endocrine Screening</span>
            </figcaption>
          </figure>
        )}

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-lg text-[#fbf9f4] flex items-center gap-2">
            <TestTube2 className="w-5 h-5 text-[#c5a059]" />
            <span>Lab Tests a Doctor May Order</span>
          </div>
          <p className="text-sm text-[#a4a7b5]">
            Depending on your symptoms and initial morning reading, clinical guidelines recommend confirming a low level with a repeat morning test and, where appropriate, checking:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs sm:text-sm text-[#dedad2]">
            {[
              'Total testosterone',
              'Free testosterone (when appropriate)',
              'Luteinizing hormone (LH)',
              'Prolactin',
              'Blood glucose or HbA1c',
              'Thyroid function',
            ].map((lab) => (
              <div
                key={lab}
                className="px-3.5 py-2.5 rounded-lg bg-[#0e1018] border border-white/5 font-medium"
              >
                {lab}
              </div>
            ))}
          </div>
          <p className="text-xs text-amber-200/90 pt-1">
            Never start testosterone therapy based solely on an unconfirmed online test result. Unnecessary hormone therapy carries meaningful health risks and can suppress fertility.
          </p>
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Explore how hormones interact with energy, sleep, and training in our{' '}
          <Link
            to="/blog/the-endocrine-architecture-testosterone-stamina-axis"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            endocrine architecture &amp; testosterone guide
          </Link>
          .
        </p>
      </section>

      {/* CHAPTER 8 */}
      <section id="ht-ch8" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          How to Record Your Symptoms Before Seeing a Doctor
        </h2>

        <p>
          One of the most valuable steps you can take at home requires zero gadgets: a calm, simple record of patterns so you don&apos;t have to rely on guesswork during an appointment. Avoid deliberately creating stressful scenarios or repeatedly testing yourself—observe what naturally happens.
        </p>

        {/* FIGURE 3: SYMPTOM DIARY & DOCTOR PREP */}
        {post.images?.diaryDoctor && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.diaryDoctor}
              alt="Overhead view of a blank open cream-paper notebook, brushed brass pen, eyeglasses, and antique brass stethoscope on dark walnut wood"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Preparing for Your Appointment.</strong> Brief notes on onset, morning erections, sleep, stress, and medications give your clinician immediate clarity.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Symptom Diary</span>
            </figcaption>
          </figure>
        )}

        {/* Interactive Tracking Checklist + Copy Button */}
        <div className="rounded-2xl bg-[#141624] border border-[#c5a059]/30 overflow-hidden">
          <div className="p-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#fbf9f4]">
              <ClipboardCheck className="w-5 h-5 text-[#c5a059]" />
              <span>At-Home Symptom Tracking Table</span>
            </div>
            <button
              type="button"
              onClick={handleCopyChecklist}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-colors cursor-pointer"
            >
              {diaryCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{diaryCopied ? 'Copied Checklist' : 'Copy Notes Template'}</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0e1018] text-[#dfc58b] text-xs uppercase tracking-wider border-b border-white/10">
                  <th className="py-3 px-4 w-12">Track</th>
                  <th className="py-3 px-4">What to Monitor</th>
                  <th className="py-3 px-4">What to Record</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {SYMPTOM_CHECKLIST.map((row) => (
                  <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <input
                        type="checkbox"
                        checked={checkedItems.includes(row.id)}
                        onChange={() => toggleCheckItem(row.id)}
                        aria-label={`Track ${row.label}`}
                        className="w-4 h-4 accent-[#c5a059] cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#fbf9f4] whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-4 text-[#b8b5ab]">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CHAPTER 9 */}
      <section id="ht-ch9" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 9
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          When Home Tests Are Not Enough
        </h2>

        <p>
          Home observations provide helpful background, but they cannot replace a proper medical evaluation—especially because persistent erectile dysfunction can sometimes be an early indicator of cardiovascular or metabolic disease. Getting checked protects both your sexual health and your long-term wellbeing.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-lg text-[#fbf9f4] flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-[#c5a059]" />
            <span>What a Medical Assessment May Include</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#dedad2]">
            {[
              'Blood pressure measurement',
              'Blood glucose testing',
              'Cholesterol testing',
              'Hormone evaluation',
              'Review of current medications',
              'Assessment of cardiovascular risk',
              'Specialized penile blood flow testing when clinically indicated',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interlink cards to ICD-10, Treatments, OTC */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/blog/complete-guide-erectile-dysfunction-icd-10-codes-diagnosis-insurance"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                After the Visit
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                Understanding ED ICD-10 Diagnosis Codes &amp; Insurance
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read ICD-10 Guide <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/blog/best-erectile-dysfunction-treatments-ranked-natural-to-medical"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                Comparing Options
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                Best ED Treatments Ranked: Natural to Medical
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read Treatments <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/blog/what-helps-with-erectile-dysfunction-over-the-counter-practical-guide"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                Non-Prescription Review
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                What Helps With ED Over the Counter?
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read OTC Guide <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* CHAPTER 10: FAQ */}
      <section id="ht-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 10
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Frequently Asked Questions About Testing for ED at Home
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
      </section>

      {/* CONCLUSION */}
      <section id="ht-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: Understand the Signs, but Do Not Diagnose Yourself
          </h2>
          <p className="text-[#cac5be]">
            Observing morning erections, keeping track of symptoms, noting sleep quality, and reviewing medication changes can all prepare you for a clearer, calmer conversation with a doctor. Just remember not to treat homemade checks as definitive medical diagnoses: a broken stamp strip cannot prove healthy arteries, a missed morning erection does not prove physical ED, self-checking a reflex cannot confirm nerve injury, and pressing the perineum cannot diagnose pelvic floor dysfunction.
          </p>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            You do not need to feel embarrassed about asking for help. Understanding what is happening is the first step toward making informed decisions about your health.
          </p>
        </div>

        {/* UNLOCK THE COMPLETE NATURAL STAMINA AND WELLNESS GUIDE */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#131520] border border-white/15 space-y-5">
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#dfc58b]">
              Continue Learning
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#fbf9f4]">
              Unlock the Complete Natural Stamina and Wellness Guide
            </h3>
            <p className="text-sm text-[#a4a7b5]">
              Understanding your symptoms is only the beginning. Inside our Complete Stamina and Wellness Guide on the homepage, you can explore:
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#dedad2]">
            {[
              'A practical at-home symptom tracking checklist',
              'An educational guide to male reproductive and pelvic health',
              'The relationship between cardiovascular health and erectile function',
              'Everyday habits that support healthy circulation and wellbeing',
              'Common male enhancement claims and how to spot misleading marketing',
              'Important questions to discuss with a healthcare professional',
            ].map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Or go directly to{' '}
              <a
                href={FEATURED_BOOK.offerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#dfc58b] hover:underline font-semibold"
              >
                {FEATURED_BOOK.title} by {FEATURED_BOOK.author}
              </a>{' '}
              for a structured all-natural approach.
            </p>
            <Link
              to="/"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#c5a059] hover:bg-[#dfc58b] text-black text-xs sm:text-sm font-bold tracking-wide transition-colors no-underline"
            >
              <span>Visit Homepage Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* BOTTOM FEATURED BOOK PROMO */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline={`${FEATURED_BOOK.title}: ${FEATURED_BOOK.subtitle}`}
          description={`Turn careful symptom tracking into informed daily progress. Access ${FEATURED_BOOK.author}'s natural protocol inside ${FEATURED_BOOK.title} to support healthier circulation, firmer erections, and lasting confidence.`}
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This article is for general informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for persistent erectile difficulties, lab testing, or urgent neurological symptoms.
        </p>
      </section>
    </div>
  );
}
