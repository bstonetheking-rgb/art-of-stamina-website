import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HeartPulse,
  HelpCircle,
  Moon,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  Wind,
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';
import { FEATURED_BOOK } from '../../config';

const PATTERN_STEPS = [
  {
    id: 'occasional',
    label: '1. Occasional Changes',
    headline: 'Varying from One Occasion to Another',
    detail:
      'An isolated difficult evening is extremely common. Tiredness, work pressure, alcohol, poor sleep, or temporary illness can shift erectile responsiveness without indicating a long-term condition.',
    action: 'Notice context without over-analyzing a single night.',
  },
  {
    id: 'inconsistent',
    label: '2. Increasing Inconsistency',
    headline: 'Difficulties Happen More Frequently',
    detail:
      'Responses take longer to develop, firmness fluctuates more noticeably, or erections fade earlier than they once did. Patterns begin standing out over weeks rather than a single day.',
    action: 'Start keeping brief notes on sleep, stress, morning erections, and medications.',
  },
  {
    id: 'persistent',
    label: '3. Persistent Difficulty',
    headline: 'Regularly Challenging to Achieve or Maintain',
    detail:
      'Achieving or keeping firmness becomes an ongoing concern across multiple settings. Underlying vascular, hormonal, neurological, medication-related, or psychological factors deserve a closer look.',
    action: 'Schedule a calm medical checkup to review blood pressure, labs, and medications.',
  },
  {
    id: 'significant',
    label: '4. Ongoing Impact',
    headline: 'Affecting Confidence or Quality of Life',
    detail:
      'When recurring difficulties begin creating worry, avoidance, or relationship strain, proactive clinical support offers clear answers and structured treatment choices.',
    action: 'Work with a qualified clinician to address root causes safely.',
  },
];

export default function ArticleEdSubtleClues({ post }) {
  const [activePattern, setActivePattern] = useState('occasional');
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? -1 : idx));
  };

  const currentPattern =
    PATTERN_STEPS.find((item) => item.id === activePattern) || PATTERN_STEPS[0];

  const faqs = [
    {
      q: 'What are the earliest signs of erectile dysfunction?',
      a: 'Possible early signs include repeated difficulty achieving an erection, reduced firmness, trouble maintaining an erection and changes in the consistency of erectile responses. These symptoms need to be considered in context because occasional changes are common.',
    },
    {
      q: 'Does not waking up with an erection mean I have ED?',
      a: 'No. Morning erections can vary depending on sleep patterns, stress, age and other factors. Their absence on an occasional morning does not establish a diagnosis. Persistent changes alongside other symptoms may deserve medical attention.',
    },
    {
      q: 'Can stress cause erectile dysfunction?',
      a: 'Yes. Stress and anxiety can interfere with the nervous system processes involved in erections. Psychological and physical factors can also occur together, so persistent symptoms should not automatically be attributed to stress alone.',
    },
    {
      q: 'Is erectile dysfunction a normal part of ageing?',
      a: 'Erectile difficulties become more common with age, but they are not something everyone must accept as inevitable. Many contributing factors can be assessed and treated. Persistent symptoms deserve attention regardless of age.',
    },
    {
      q: 'Can lifestyle changes improve erectile function?',
      a: 'Healthy habits such as regular exercise, balanced nutrition, adequate sleep, avoiding smoking and managing stress may improve general vascular health and support erectile function. Results vary, and lifestyle changes do not replace medical assessment when symptoms persist.',
    },
    {
      q: 'When should someone see a doctor?',
      a: 'Arrange an appointment if erectile difficulties keep happening, become more frequent or cause concern. Seek medical advice sooner if symptoms occur alongside pain, urinary problems or other unusual changes. Chest pain, severe breathlessness or other possible emergency symptoms require urgent medical attention.',
    },
  ];

  return (
    <div className="space-y-12 text-[#dedad2] leading-relaxed text-base sm:text-[17px]">
      {/* INTRODUCTION */}
      <section id="sc-intro" className="scroll-mt-24 space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#dfc58b]">
          <BookOpen className="w-4 h-4 text-[#c5a059]" />
          <span>Introduction · Recognising the Early Warning Signs</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance leading-tight">
          Recognising the Early Warning Signs
        </h2>

        <p>
          Health problems do not always appear suddenly. Sometimes, the body gives small signals long before a condition becomes serious. You might notice that you feel more tired than usual, that your sleep pattern has changed, or that something about your general health simply does not feel the same.
        </p>

        <p>
          Erectile dysfunction (ED) can develop in a similar way. Many people imagine a sudden change overnight, yet in reality many men experience gradual shifts: a response feels less consistent than it used to, takes longer to develop, or becomes harder to maintain.
        </p>

        <p>
          Recognising the <strong className="text-[#fbf9f4]">early signs and symptoms of erectile dysfunction</strong> gives you an opportunity to understand what may be happening and seek appropriate advice early—without jumping to conclusions. An occasional change does not automatically mean you have ED; stress, tiredness, illness, medication, and temporary factors can all affect your response.
        </p>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#dfc58b]">
            <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
            <span>Companion Guides</span>
          </div>
          <p className="text-sm text-[#cac5be]">
            For an interactive pattern tracker and Erection Hardness Score breakdown, visit our companion post on{' '}
            <Link
              to="/blog/early-warning-signs-erectile-dysfunction-natural-fixes"
              className="text-[#dfc58b] hover:underline font-medium"
            >
              early warning signs of ED and natural fixes
            </Link>
            . To organize observations before seeing a doctor, read our{' '}
            <Link
              to="/blog/how-to-test-for-erectile-dysfunction-at-home-step-by-step-guide"
              className="text-[#dfc58b] hover:underline font-medium"
            >
              step-by-step guide to checking ED at home
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CHAPTER 1 */}
      <section id="sc-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding How Erectile Dysfunction Can Develop
        </h2>

        <p>
          Erectile dysfunction refers to a persistent or recurring difficulty achieving or maintaining an erection firm enough for satisfactory sexual activity. There is <strong className="text-[#fbf9f4]">no medically recognised four-stage progression</strong> that every person follows—nevertheless, changes can sometimes unfold along a gradual pattern:
        </p>

        {/* Interactive Pattern Explorer */}
        <div className="p-6 sm:p-7 rounded-2xl bg-[#141624] border border-[#c5a059]/30 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PATTERN_STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setActivePattern(step.id)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-left ${
                  activePattern === step.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-2.5">
            <h3 className="font-serif font-bold text-lg text-[#fbf9f4]">
              {currentPattern.headline}
            </h3>
            <p className="text-sm text-[#cac5be]">{currentPattern.detail}</p>
            <p className="text-xs text-[#dfc58b] font-medium pt-1">
              Practical takeaway: {currentPattern.action}
            </p>
          </div>
        </div>

        <p className="text-sm text-[#a4a7b5]">
          The important distinction is consistency. Erectile function relies on blood circulation, nerves, hormones, the brain, and emotional wellbeing working together—so repeated changes over time deserve more attention than one difficult evening.
        </p>
      </section>

      {/* CHAPTER 2 */}
      <section id="sc-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Early Sign #1 — Changes in Spontaneous Erectile Response
        </h2>

        <p>
          One possible early sign of erectile dysfunction is reduced erectile responsiveness—noticing that erections are less predictable, take longer to develop, or require more time and concentration than before.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-lg text-[#fbf9f4] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#c5a059]" />
            <span>What Might This Look Like?</span>
          </div>
          <ul className="space-y-2 text-sm text-[#dedad2]">
            {[
              'Erectile responses become less consistent than before.',
              'It takes longer for an erection to develop.',
              'The firmness achieved varies from one occasion to another.',
              'The response may disappear more easily when attention is interrupted.',
              'There is a noticeable difference between previous and current experiences.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm sm:text-base text-[#cac5be]">
          Circulation is one possibility, but not the only one. Stress and anxiety influence the autonomic nervous system, and poor sleep, alcohol, certain medications, and underlying health conditions can all interfere with responsiveness. Focus on whether the change repeats over time rather than assuming something is broken after one slow response.
        </p>
      </section>

      {/* CHAPTER 3 */}
      <section id="sc-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Early Sign #2 — Changes in Morning Erections
        </h2>

        <p>
          Morning erections occur naturally during stages of sleep—especially REM sleep—and you may simply notice one when waking during or shortly after a cycle. They offer helpful context, though they are not a complete medical test.
        </p>

        {/* FIGURE 1: SLEEP & MORNING RHYTHMS */}
        {post.images?.sleepPatterns && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.sleepPatterns}
              alt="Peaceful dark linen bedroom at dawn with warm morning sunlight filtering through sheer curtains"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Sleep &amp; Morning Patterns.</strong> Consistent sleep quality, stress load, age, and medications all affect nighttime and morning erections.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">REM Sleep Context</span>
            </figcaption>
          </figure>
        )}

        <div className="p-5 sm:p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-2.5 text-sm text-[#cac5be]">
          <p>
            Noticing fewer or softer morning erections over several weeks—especially alongside recurring difficulties during intimacy—is worth sharing with a clinician. Still, skipping a morning erection on a given day is not proof of ED, nor do morning erections directly measure testosterone levels or guarantee healthy arteries.
          </p>
          <p className="text-[#a4a7b5]">
            Keeping brief notes on sleep quality and recurring symptoms makes it much easier for your doctor to see the whole picture.
          </p>
        </div>
      </section>

      {/* CHAPTER 4 */}
      <section id="sc-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Early Sign #3 — Difficulty Maintaining Firmness
        </h2>

        <p>
          Some men can achieve an erection yet find it loses firmness before intimacy is complete. Holding firmness requires coordinated blood inflow, steady vascular pressure, nerve signalling, hormone balance, and calm focus.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Circulation',
              body: 'High blood pressure, diabetes, and cardiovascular disease can affect the blood vessels involved in erectile function.',
            },
            {
              title: 'Stress & Anxiety',
              body: 'Worry about performance can interrupt normal physiological arousal signals.',
            },
            {
              title: 'Medication',
              body: 'Certain prescription medicines list erectile difficulties as a possible side effect.',
            },
            {
              title: 'Alcohol & Smoking',
              body: 'Both can impair blood vessel function and overall nervous-system responsiveness.',
            },
            {
              title: 'Sleep Problems',
              body: 'Inadequate or disrupted sleep affects energy, hormone rhythms, and sexual function.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2"
            >
              <h3 className="font-serif font-bold text-base text-[#dfc58b]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#b8b5ab]">{item.body}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Difficulty maintaining firmness alone cannot diagnose a specific condition such as venous leakage. A clinician evaluates medical history and, where helpful, orders targeted testing. Explore diagnostic pathways in our{' '}
          <Link
            to="/blog/complete-guide-erectile-dysfunction-tests-home-lab-root-cause"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            complete guide to ED tests
          </Link>
          .
        </p>
      </section>

      {/* CHAPTER 5 */}
      <section id="sc-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Early Sign #4 — Changes in Erection Quality
        </h2>

        <p>
          Changes in firmness, consistency, angle, or appearance can spark worry—so it helps to separate meaningful symptoms from ordinary physical variation:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Firmness Changes</h3>
            <p className="text-xs sm:text-sm text-[#b8b5ab]">
              Relevant when reduced firmness repeats and interferes with achieving or maintaining an erection, though occasional fluctuation from stress or fatigue is normal.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Erection Angle</h3>
            <p className="text-xs sm:text-sm text-[#b8b5ab]">
              Not a reliable standalone measure of health. Angle naturally varies with anatomy and age; a lower angle does not automatically signal weak pelvic muscles or poor blood flow.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Changes in Appearance</h3>
            <p className="text-xs sm:text-sm text-[#b8b5ab]">
              A sudden or noticeable change in appearance—especially alongside pain, curvature, or erection difficulties—should be evaluated by a healthcare professional.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 6 */}
      <section id="sc-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Early Sign #5 — Other Changes in Sexual and Pelvic Health
        </h2>

        <p>
          Additional changes can sometimes accompany erectile difficulties and give a clinician valuable clues about what else may be going on:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm text-[#dedad2]">
          {[
            'Changes in ejaculation',
            'Reduced sexual desire',
            'Pain or discomfort in the pelvic region',
            'Urinary difficulties',
            'Unusual tiredness',
            'Changes in mood or general wellbeing',
          ].map((symptom) => (
            <div
              key={symptom}
              className="p-3.5 rounded-xl bg-[#131520] border border-white/10 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>{symptom}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Each symptom can stem from distinct causes—pelvic discomfort may involve urinary or muscular factors, while reduced libido can reflect stress, hormonal shifts, or medication. Mentioning grouped symptoms during a checkup avoids guesswork.
        </p>

        {/* MID-ARTICLE BOOK PROMO: E.D. ELIXIR */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline={`${FEATURED_BOOK.title}: Supporting Vascular Health Naturally`}
          description={`Spot subtle signals early and support the fundamentals behind strong circulation. Explore ${FEATURED_BOOK.author}'s natural approach inside ${FEATURED_BOOK.title}.`}
          ctaLabel="EXPLORE E.D. ELIXIR"
        />
      </section>

      {/* CHAPTER 7 */}
      <section id="sc-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          What Early ED Symptoms May Reveal About Heart Health
        </h2>

        <p>
          The blood vessels involved in erections are part of the wider circulatory system, so conditions that affect blood vessels throughout the body can show up in erectile function—sometimes before other cardiovascular symptoms appear. That does not mean everyone with ED has heart disease, yet persistent changes offer a worthwhile prompt to check broader health markers:
        </p>

        {/* FIGURE 2: HEART & VASCULAR CONNECTION */}
        {post.images?.heartVascular && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.heartVascular}
              alt="Antique brass stethoscope coiled next to a halved ripe crimson pomegranate on a dark stoneware plate and charcoal slate"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Vascular Health Connection.</strong> Checking blood pressure, blood glucose, and cholesterol protects both erectile reliability and long-term heart health.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Cardiovascular Review</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'High Blood Pressure', text: 'Uncontrolled pressure can gradually damage delicate blood vessel walls.' },
            { title: 'Diabetes', text: 'Elevated blood sugar can impact both blood vessels and nerve pathways.' },
            { title: 'High Cholesterol', text: 'Unhealthy lipid levels contribute to plaque buildup inside arteries.' },
            { title: 'Smoking', text: 'Tobacco damages vascular linings and raises overall cardiovascular risk.' },
            { title: 'Physical Inactivity', text: 'A sedentary routine contributes to metabolic and vascular risks tied to ED.' },
            { title: 'Excessive Alcohol', text: 'Heavy intake interferes with nervous-system signals and erectile response.' },
          ].map((factor) => (
            <div
              key={factor.title}
              className="p-4 rounded-xl bg-[#131520] border border-white/10 space-y-1.5"
            >
              <div className="font-serif font-bold text-sm sm:text-base text-[#dfc58b] flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                <span>{factor.title}</span>
              </div>
              <p className="text-xs text-[#b8b5ab]">{factor.text}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#a4a7b5]">
          Read more about lifelong vascular protection in{' '}
          <Link
            to="/blog/the-longevity-protocol-age-proofing-sexual-stamina"
            className="text-[#dfc58b] hover:underline font-medium"
          >
            The Longevity Protocol
          </Link>
          .
        </p>
      </section>

      {/* CHAPTER 8 */}
      <section id="sc-ch8" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Practical Steps to Support Erectile and General Health
        </h2>

        <p>
          While arranging appropriate medical advice for persistent changes, these foundational steps support overall vascular, hormonal, and nervous-system wellbeing (though they are not guaranteed cures for ED):
        </p>

        {/* FIGURE 3: DAILY VITALITY & NUTRITION */}
        {post.images?.dailyVitality && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.dailyVitality}
              alt="Fresh bowl of leafy greens, whole grains, toasted walnuts, berries, and avocado beside a glass cruet of olive oil and water on walnut wood"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Everyday Foundations.</strong> Whole-food nutrition, regular movement, consistent sleep, and stress balance reinforce long-term vascular vitality.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Daily Habits</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              icon: Activity,
              title: '1. Regular Physical Activity',
              body: 'Aim for the World Health Organization target of at least 150 minutes of moderate-intensity activity weekly (such as brisk walking, cycling, or swimming) plus strength work on two or more days. Consult your clinician if you have existing conditions.',
            },
            {
              icon: Utensils,
              title: '2. Balanced Nutrition',
              body: 'Build meals around vegetables, fruit, whole grains, legumes, nuts, seeds, fish, and healthy fats while trimming heavily processed foods, sugary drinks, and excess salt. Be cautious of products marketed as “natural erection boosters.”',
            },
            {
              icon: Moon,
              title: '3. Prioritise Consistent Sleep',
              body: 'Target 7 to 9 hours nightly with a steady bedtime and fewer late-night screens. Persistent snoring or sleep disruption—including possible sleep apnoea—warrants medical evaluation.',
            },
            {
              icon: Wind,
              title: '4. Manage Stress',
              body: 'Relaxation practices, physical activity, restorative sleep, and talking with someone you trust can help lower chronic pressure. Professional support helps when anxiety persists.',
            },
            {
              icon: HeartPulse,
              title: '5. Avoid Smoking & Limit Alcohol',
              body: 'Tobacco directly damages blood vessels while heavy alcohol consumption disrupts nervous-system signalling and overall erectile health.',
            },
            {
              icon: Sparkles,
              title: '6. Be Careful With Supplements',
              body: 'Evidence and quality vary widely across supplements like L-citrulline or herbal blends, and interactions with medications are real. Discuss supplements and prescription treatments with a pharmacist or clinician first.',
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-2"
              >
                <h3 className="font-serif text-lg font-bold text-[#dfc58b] flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                  <span>{step.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#cac5be]">{step.body}</p>
              </div>
            );
          })}
        </div>

        {/* Interlinks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <Link
            to="/blog/stamina-lifestyle-daily-habits"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                Daily Routine
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                The Stamina Lifestyle: Sleep &amp; Recovery Habits
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read Guide <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/blog/what-helps-with-erectile-dysfunction-over-the-counter-practical-guide"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                OTC Guide
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                What Helps With ED Over the Counter?
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read OTC Guide <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/blog/best-erectile-dysfunction-treatments-ranked-natural-to-medical"
            className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 hover:border-[#dfc58b] transition-colors flex flex-col justify-between gap-2 no-underline group"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#dfc58b]">
                Compare Options
              </div>
              <div className="font-serif font-bold text-sm text-[#fbf9f4] group-hover:text-[#dfc58b] transition-colors">
                Best ED Treatments Ranked: Natural to Medical
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c5a059]">
              Read Treatments <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* CHAPTER 9: FAQ */}
      <section id="sc-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 9
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Frequently Asked Questions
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

        <div className="p-4 rounded-xl bg-[#2a1717] border border-rose-500/40 text-xs sm:text-sm text-rose-200 flex items-start gap-3">
          <Stethoscope className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>When to Seek Urgent Care:</strong> Chest pain, severe breathlessness, or other possible emergency symptoms require immediate urgent medical attention.
          </span>
        </div>
      </section>

      {/* CONCLUSION */}
      <section id="sc-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: Pay Attention to Changes Without Panicking
          </h2>
          <p className="text-[#cac5be]">
            The early signs of erectile dysfunction can be subtle—reduced firmness, inconsistent responses, shifts in morning erections, or difficulty maintaining an erection. Because circulation, nerves, hormones, sleep, and emotional wellbeing all interact, persistent changes deserve a thoughtful conversation with a healthcare professional rather than online self-diagnosis or unverified fixes.
          </p>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            Your health deserves attention before a small concern becomes a bigger source of worry.
          </p>
        </div>

        {/* LEARN MORE ABOUT SUPPORTING YOUR HEALTH */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#131520] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#dfc58b]">
              Learn More About Supporting Your Health
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#fbf9f4]">
              Explore the Complete Natural Stamina and Wellness Guide
            </h3>
            <p className="text-sm text-[#a4a7b5]">
              Discover general information on healthy routines, nutrition, physical activity, sleep, and making informed choices about supplements and treatments. Or read{' '}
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
          description={`Go beyond early warning signs with a structured natural wellness routine. Access ${FEATURED_BOOK.author}'s protocol inside ${FEATURED_BOOK.title} to support circulation, confidence, and long-term vitality.`}
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Remember: No guide or supplement can replace an individual medical assessment, and there is no guaranteed natural method for reversing erectile dysfunction. Always consult a qualified healthcare professional regarding persistent symptoms.
        </p>
      </section>
    </div>
  );
}
