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
  Droplets,
  FlaskConical,
  Heart,
  HeartPulse,
  HelpCircle,
  Leaf,
  Moon,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Zap
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleNaturalSupplementsED({ post }) {
  // Interactive FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(null);

  // Interactive Compound Explorer / Routine Readiness Check state
  const [selectedGoal, setSelectedGoal] = useState('circulation');
  const [hasCardioOrMedUse, setHasCardioOrMedUse] = useState(false);
  const [usesSingleTransparentDose, setUsesSingleTransparentDose] = useState(true);
  const [checkedLabDeficiency, setCheckedLabDeficiency] = useState(true);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const goalGuidance = {
    circulation: {
      title: 'Circulation & Nitric Oxide Focus',
      compound: 'L-Citrulline (or Pycnogenol)',
      reality:
        'Targets the nitric oxide blood-vessel pathway with modest evidence for mild ED (e.g., 1,500 mg/day L-citrulline in a small 1-month Urology trial). Never a replacement for PDE5 medicines in moderate-to-severe ED.',
      caution:
        'Must be cleared by a doctor if you take blood pressure drugs, nitrates, or prescription ED medications.'
    },
    nutrients: {
      title: 'Nutritional & Endocrine Correction',
      compound: 'Vitamin D3, Zinc & Magnesium',
      reality:
        'Supports hormone synthesis, nerve signaling, and vascular wellness mainly when an actual dietary deficiency or low blood level exists. Extra milligrams above sufficiency do not act like an erection pill.',
      caution:
        'Keep total daily zinc under 40 mg (elemental) unless medically supervised; check kidney status for magnesium and check warfarin interactions before taking Vitamin K2.'
    },
    stress: {
      title: 'Stress, Cortisol & Tension Focus',
      compound: 'Ashwagandha (or Panax Ginseng)',
      reality:
        'May indirectly help men whose performance struggles come from chronic stress, poor sleep, or mental fatigue—though it cannot reverse arterial blockage or diabetic neuropathy.',
      caution:
        'Watch for rare liver side effects with ashwagandha and verify safety with thyroid, blood-sugar, sedative, or blood-pressure prescriptions.'
    }
  };

  const activeGuidance = goalGuidance[selectedGoal];

  const getRoutineReadiness = () => {
    if (hasCardioOrMedUse) {
      return {
        label: 'CLINICIAN / PHARMACIST CLEARANCE FIRST',
        badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        note: 'Because you take prescription medications or manage cardiovascular, kidney, thyroid, or blood-sugar conditions, review any herb or amino acid with your doctor or pharmacist before starting.'
      };
    }
    if (!usesSingleTransparentDose || !checkedLabDeficiency) {
      return {
        label: 'SIMPLIFY BEFORE BUYING',
        badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        note: 'Avoid multi-herb proprietary blends where dosages are hidden, and prioritize blood tests (such as Vitamin D or basic metabolic screening) before adding high-dose minerals.'
      };
    }
    return {
      label: 'STRUCTURED EVIDENCE-FIRST APPROACH',
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      note: 'Testing one clearly labeled ingredient at a time—alongside walking, 7–9 hours of sleep, and cardiovascular meals—lets you gauge real effect and tolerance safely.'
    };
  };

  const readiness = getRoutineReadiness();

  const hypeTable = [
    {
      name: 'Tribulus terrestris',
      claim: 'Boosts testosterone and erection firmness',
      evidence:
        'Studies have not consistently shown reliable testosterone increases or dependable improvements in erectile dysfunction.'
    },
    {
      name: 'Horny goat weed',
      claim: '“Natural Viagra”',
      evidence:
        'Contains icariin, which has shown some laboratory activity, but commercial pills lack strong human clinical proof and vary widely in potency.'
    },
    {
      name: 'Maca root',
      claim: 'Fixes erectile dysfunction naturally',
      evidence:
        'May support sexual desire in some studies, yet direct evidence for improving physical erection hardness remains limited.'
    },
    {
      name: 'Yohimbine',
      claim: 'Fast-acting sexual stimulant',
      evidence:
        'Linked with anxiety, rapid heartbeat, elevated blood pressure, and jitteriness; unsuitable for unsupervised self-treatment.'
    }
  ];

  const faqs = [
    {
      q: '1. What is the best natural supplement for erectile dysfunction?',
      a: 'There is no single best natural supplement for erectile dysfunction because erectile problems can stem from circulation, stress, hormone imbalance, medication side effects, or underlying health conditions. Among natural options, L-citrulline, Panax ginseng, and Pycnogenol have received notable scientific interest, while zinc, magnesium, and vitamin D matter primarily if you are deficient.'
    },
    {
      q: '2. Does L-citrulline work as well as Viagra or Cialis?',
      a: 'No. L-citrulline may support nitric oxide production and modestly help men with mild erection difficulties, but prescription PDE5 inhibitors like Viagra and Cialis act more directly and predictably on erectile blood vessels.'
    },
    {
      q: '3. How long do natural ED supplements take to work?',
      a: 'Natural supplements do not usually work immediately like prescription medication. Some studies measure changes after several weeks of consistent daily use, while many men notice little difference if the underlying cause is unaddressed.'
    },
    {
      q: '4. Can taking zinc increase testosterone and fix ED?',
      a: 'Zinc is essential for normal hormone production, so correcting a genuine zinc deficiency may improve overall health. However, taking extra zinc when your body already has enough will not keep raising testosterone or cure erectile dysfunction—and exceeding safe limits can interfere with copper absorption.'
    },
    {
      q: '5. Should I take several ED herbs together for better results?',
      a: 'Not automatically. Combining multiple herbs increases the chance of side effects, makes it harder to identify what helps, and raises interaction risks. Starting with one clearly labeled product under medical guidance is far safer.'
    },
    {
      q: '6. Are natural Viagra alternatives safe with blood pressure or heart medication?',
      a: 'Not necessarily. Natural herbs and amino acids can affect blood pressure, heart rate, blood sugar, and medication metabolism, and unverified sexual enhancement pills sometimes contain hidden prescription drugs. Always speak with your doctor or pharmacist first.'
    }
  ];

  return (
    <div className="space-y-12 text-[#cac5be] leading-relaxed font-sans text-base sm:text-lg">
      {/* INTRODUCTION */}
      <section id="ns-intro" className="scroll-mt-24 space-y-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#12141e] border border-[#c5a059]/25 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-[#c5a059] font-semibold text-xs uppercase tracking-wider">
            <Leaf className="w-4 h-4 text-[#c5a059]" />
            <span>Evidence-Based Botanical &amp; Micronutrient Monograph</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] leading-tight text-balance">
            Introduction: Navigating the Supplement Jungle
          </h2>
          <p className="text-[#a4a7b5] text-base sm:text-lg leading-relaxed">
            Walk into a health store or search online for erectile dysfunction supplements, and you&apos;ll quickly discover that the options seem endless. One bottle promises stronger erections, another claims to increase testosterone, and another advertises a natural formula that supposedly delivers the same results as prescription ED medication.
          </p>
        </div>

        <p>
          The marketing can be convincing. Some products feature impressive-looking ingredient lists, scientific-sounding descriptions, and testimonials from men claiming their bedroom performance has completely changed.
        </p>

        <p>
          But here&apos;s the problem: <strong className="text-[#fbf9f4]">not every supplement that sounds scientific has strong scientific evidence behind it.</strong>
        </p>

        <p>
          Some products contain ingredients that have been studied for their possible effects on circulation, sexual function, and general health. Others rely on exaggerated claims, undisclosed ingredient amounts, or combinations of herbs that have never been properly tested together.
        </p>

        <p>
          This doesn&apos;t mean every natural supplement is useless. It means you need to understand what you&apos;re buying.
        </p>

        <p>
          Erectile dysfunction can have several causes, including reduced blood flow, stress, poor sleep, hormonal changes, diabetes, high blood pressure, nerve issues, and medication side effects. No herb, mineral, or vitamin can address all of those causes on its own. However, certain well-studied nutrients and botanicals may support circulation, energy, stress balance, or nutritional deficiencies that indirectly influence sexual health.
        </p>

        <p>
          In this guide, we&apos;ll look closely at the natural supplements most often discussed for erectile dysfunction—including <strong className="text-[#dfc58b]">L-citrulline, Panax ginseng, Pycnogenol, zinc, magnesium, vitamin D3, and ashwagandha</strong>—along with the overhyped products you should approach with caution.
        </p>

        {/* FIGURE 1: HERO IMAGE */}
        {post.images?.hero && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.hero}
              alt={post.heroImageAlt || 'Natural herbs, amino acids, minerals, and vitamins studied for male sexual health'}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover object-center"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Beyond Supplement Marketing.</strong> Evaluating studied botanicals, amino acids, and foundational micronutrients on actual clinical evidence rather than bottle promises.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Clinical Herbalism</span>
            </figcaption>
          </figure>
        )}
      </section>

      {/* CHAPTER 1: THREE PATHWAYS */}
      <section id="ns-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Understanding What an ED Supplement Is Supposed to Do
        </h2>

        <p>
          Before choosing any natural supplement for erectile dysfunction, it helps to understand how erections actually happen.
        </p>

        <p>
          An erection isn&apos;t simply about testosterone or desire. It&apos;s a coordinated event involving your brain, nerves, blood vessels, hormones, and emotions. When you feel sexually aroused, signals travel from your brain through your nerves to the blood vessels in the penis. Those blood vessels relax and widen, allowing blood to flow in and create firmness.
        </p>

        <p>
          A natural supplement claiming to support erectile function generally aims to help in one of three physiological areas:
        </p>

        {/* FIGURE 2: THREE ERECTION PATHWAYS VISUAL */}
        {post.images?.threePathways && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.threePathways}
              alt="Three biological pathways targeted by natural supplements: nitric oxide blood vessel dilation, endocrine nutrition, and autonomic calm"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: The Three Supplement Pathways.</strong> Natural compounds work—when they work at all—by supporting (1) vascular nitric oxide flow, (2) micronutrient/hormonal foundations, or (3) stress and mood balance.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Mechanism Map</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-base">
              <Droplets className="w-4 h-4 text-[#c5a059]" />
              <span>1. Blood Vessel Function &amp; NO</span>
            </div>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Nitric oxide helps blood vessels relax so circulation can increase. Ingredients such as L-citrulline and Pycnogenol have been studied for their relationship with this pathway.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-base">
              <Sun className="w-4 h-4 text-[#c5a059]" />
              <span>2. Nutritional &amp; Hormonal Health</span>
            </div>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Deficiencies in zinc, magnesium, or vitamin D can interfere with normal physiological and hormonal processes. Correcting a deficiency supports overall male wellness.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-base">
              <Brain className="w-4 h-4 text-[#c5a059]" />
              <span>3. Stress, Mood &amp; Energy</span>
            </div>
            <p className="text-xs sm:text-sm text-[#a4a7b5]">
              Chronic stress, fatigue, and performance anxiety make erections harder to sustain. Herbs such as ashwagandha and Panax ginseng are frequently studied in this area.
            </p>
          </div>
        </div>

        <p className="text-sm text-[#dfc58b] font-medium">
          Keeping these three pathways in mind protects you from unrealistic expectations—a mineral won&apos;t fix performance anxiety, and an herb won&apos;t cure blocked arteries.
        </p>
      </section>

      {/* CHAPTER 2: L-CITRULLINE */}
      <section id="ns-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          L-Citrulline — A Promising Ingredient for Blood Flow
        </h2>

        <p>
          If there is one amino acid that consistently comes up in serious discussions about natural supplements for erectile dysfunction, it is <strong className="text-[#fbf9f4]">L-citrulline</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 sm:p-6 rounded-2xl bg-[#131624] border border-[#c5a059]/25 space-y-3">
            <h3 className="font-serif font-bold text-lg text-[#fbf9f4]">How L-Citrulline Works</h3>
            <p className="text-sm text-[#cac5be] leading-relaxed">
              L-citrulline is naturally found in foods like watermelon. Once inside your body, it is converted into <strong className="text-[#fbf9f4]">L-arginine</strong>, which helps produce nitric oxide—the signaling molecule that relaxes vascular smooth muscle.
            </p>
            <p className="text-sm text-[#a4a7b5] leading-relaxed">
              Taking L-citrulline often raises blood L-arginine levels more effectively than swallowing L-arginine directly, because much of oral L-arginine is broken down in the digestive tract and liver before reaching circulation.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#131624] border border-white/10 space-y-3">
            <h3 className="font-serif font-bold text-lg text-[#fbf9f4]">What the Research Shows</h3>
            <p className="text-sm text-[#cac5be] leading-relaxed">
              In a small clinical study published in the journal <em>Urology</em>, men with mild erectile dysfunction took <strong className="text-[#dfc58b]">1,500 mg of L-citrulline daily for one month</strong>. Half of the men reported improvement in erection hardness scores compared with placebo.
            </p>
            <p className="text-sm text-[#a4a7b5] leading-relaxed">
              The effect was far milder than prescription PDE5 medications, and larger trials are still needed. L-citrulline is not a quick fix, and men taking blood-pressure drugs, nitrates, or prescription ED pills must consult a doctor before using it.
            </p>
          </div>
        </div>

        {/* INTERLINK: NITRIC OXIDE BLUEPRINT */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Food-First Endothelial Guide</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Nitric Oxide Blueprint: L-Citrulline vs. L-Arginine &amp; Nitrate Foods
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare bioavailability, dietary nitrate sources like beets and arugula, and performance meal planning.
            </div>
          </div>
          <Link
            to="/blog/nitric-oxide-blueprint-nutrition"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Nitric Oxide Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 3: PANAX GINSENG */}
      <section id="ns-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Panax Ginseng — The Traditional Herb with Modern Research
        </h2>

        <p>
          <strong className="text-[#fbf9f4]">Panax ginseng</strong>, often called Korean red ginseng, has been used in traditional East Asian medicine for centuries to support energy and vitality.
        </p>

        <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-4">
          <p className="text-sm sm:text-base text-[#cac5be]">
            Panax ginseng contains active plant compounds called <strong className="text-[#dfc58b]">ginsenosides</strong>. Researchers believe these compounds may support nitric oxide activity, help blood vessels relax, reduce oxidative stress, and influence general physical stamina.
          </p>
          <p className="text-sm sm:text-base text-[#a4a7b5]">
            Several small clinical trials have explored Korean red ginseng for mild-to-moderate erectile dysfunction, with some men reporting improvements in firmness and satisfaction. However, a 2021 review of clinical research highlighted important limitations: many studies were small, differed in dosage and preparation, and varied in quality—meaning the overall effect may be modest.
          </p>
          <div className="p-4 rounded-xl bg-[#0e1018] border border-amber-500/25 text-xs sm:text-sm text-[#dedad2]">
            <strong className="text-amber-300">Safety &amp; Quality Check:</strong> Look carefully for standardized root extracts with clear amounts rather than vague herbal blends. Panax ginseng can interact with blood thinners, diabetes medications, blood-pressure drugs, and stimulants—and can occasionally cause headaches, insomnia, or digestive upset.
          </div>
        </div>
      </section>

      {/* CHAPTER 4: PYCNOGENOL */}
      <section id="ns-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Pycnogenol — Pine Bark Extract and Vascular Health
        </h2>

        <p>
          <strong className="text-[#fbf9f4]">Pycnogenol</strong> is a standardized extract made from the bark of French maritime pine trees, rich in plant antioxidants studied for blood vessel health and endothelial function.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-4">
          <p className="text-sm sm:text-base text-[#cac5be]">
            Interest in Pycnogenol for erectile dysfunction grew largely from small clinical studies in which participants took Pycnogenol combined with L-arginine. Some trials reported substantial improvements in erectile function scores over one to three months—numbers often quoted in supplement ads claiming “80% to 90% success.”
          </p>
          <p className="text-sm sm:text-base text-[#a4a7b5]">
            <strong className="text-[#fbf9f4]">What advertisements often leave out:</strong> Those figures come from small, specific study groups—frequently using Pycnogenol paired with L-arginine rather than Pycnogenol alone. Larger, independent trials are needed before treating pine bark extract as a proven standalone ED remedy. While generally tolerated, it can still trigger mild stomach discomfort or interact with immune, blood-sugar, or blood-pressure therapies.
          </p>
        </div>

        {/* MID-ARTICLE BOOK PROMO: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="compact"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Don't gamble on overpriced supplement stacks or exaggerated ad percentages. Discover Michael Manning's structured all-natural approach inside E.D. Elixir for stronger blood flow, firmer erections, and reliable confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />
      </section>

      {/* CHAPTER 5: ZINC & MAGNESIUM */}
      <section id="ns-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Zinc and Magnesium — Essential Minerals for Men&apos;s Health
        </h2>

        <p>
          Minerals rarely sound as exciting as exotic herbs, yet <strong className="text-[#fbf9f4]">zinc and magnesium</strong> quietly govern foundational hormone production, cellular energy, and neuromuscular relaxation.
        </p>

        {/* FIGURE 3: WHOLE FOODS & MINERALS */}
        {post.images?.wholeFoods && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.wholeFoods}
              alt="Whole food sources of zinc, magnesium, vitamin D, and potassium including wild salmon, eggs, avocado, pumpkin seeds, almonds, and leafy greens"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Food-First Micronutrients.</strong> Wild salmon, pasture eggs, pumpkin seeds, almonds, spinach, and avocado provide bioavailable zinc, magnesium, and vitamin D precursors without megadose side effects.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Whole-Food Foundation</span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-lg">
              <ShieldCheck className="w-5 h-5 text-[#c5a059]" />
              <span>Zinc: Hormone &amp; Cellular Support</span>
            </div>
            <p className="text-sm text-[#cac5be]">
              Zinc supports immune function, DNA repair, and normal testosterone production. If a man is genuinely zinc-deficient, restoring healthy levels supports reproductive health. Taking extra zinc when levels are already sufficient, however, does not push testosterone higher or act as an erection booster.
            </p>
            <div className="p-3.5 rounded-xl bg-[#0e1018] border border-amber-500/25 text-xs text-[#b8b5ab]">
              <strong className="text-amber-300">Dosage Caution:</strong> For adult men, the established tolerable upper intake limit from food and supplements combined is <strong className="text-white">40 mg of elemental zinc per day</strong> unless directed otherwise by a clinician. Note the difference between elemental zinc and total compound weight (e.g., zinc gluconate or picolinate). Chronic excess impairs copper absorption, immunity, and digestion.
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-lg">
              <Activity className="w-5 h-5 text-[#c5a059]" />
              <span>Magnesium: Sleep, Vessels &amp; Nerves</span>
            </div>
            <p className="text-sm text-[#cac5be]">
              Magnesium participates in hundreds of biochemical reactions regulating muscle contraction, nerve conduction, blood-pressure tone, glucose metabolism, and sleep quality—all indirect pillars of reliable erectile performance.
            </p>
            <div className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 text-xs text-[#b8b5ab]">
              <strong className="text-[#dfc58b]">Whole Foods &amp; Kidney Safety:</strong> Leafy greens, pumpkin seeds, almonds, beans, and whole grains cover daily needs for most men. If supplementing (e.g., magnesium glycinate or citrate), watch for digestive laxative effects and consult a physician first if you have kidney disease.
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 6: VITAMIN D3 */}
      <section id="ns-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Vitamin D3 — The Nutrient Worth Checking
        </h2>

        <p>
          Vitamin D deficiency is surprisingly widespread, particularly among men who work indoors, live in northern climates, or get limited sunlight. Research has found that men with low vitamin D levels are more likely to experience cardiovascular concerns and erectile dysfunction—though observational correlation does not prove high-dose vitamin D cures ED on its own.
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-1.5">
              <div className="text-xs font-bold text-[#dfc58b] uppercase tracking-wider">Test Before High-Dosing</div>
              <p className="text-xs sm:text-sm text-[#a4a7b5]">
                Rather than guessing with megadoses, ask your doctor for a simple 25-hydroxyvitamin D blood test. Vitamin D is fat-soluble and builds up in tissues over time, so unnecessary high doses carry real risks.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1018] border border-white/5 space-y-1.5">
              <div className="text-xs font-bold text-[#dfc58b] uppercase tracking-wider">The Vitamin D3 + K2 Claim</div>
              <p className="text-xs sm:text-sm text-[#a4a7b5]">
                Many supplements pair Vitamin D3 with K2 for calcium routing and arterial health, though this combination is not proven to cure ED. <strong className="text-white">Important:</strong> Vitamin K can interfere with blood thinners such as warfarin—always check with a pharmacist first.
              </p>
            </div>
          </div>
        </div>

        {/* INTERLINK: ENDOCRINE ARCHITECTURE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Hormones &amp; Lab Testing Guide</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              [The Endocrine Architecture] Testosterone, Vitamin D, Zinc &amp; SHBG Balance
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn how sleep, compound strength training, and micronutrient sufficiency actually govern free testosterone.
            </div>
          </div>
          <Link
            to="/blog/the-endocrine-architecture-testosterone-stamina-axis"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Endocrine Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CHAPTER 7: ASHWAGANDHA */}
      <section id="ns-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Ashwagandha — Can It Help with Stress-Related ED?
        </h2>

        <p>
          Sometimes the issue isn&apos;t physical circulation at all. Stress, work pressure, relationship tension, and performance anxiety all trigger adrenaline and cortisol—chemicals that rapidly pull the body out of the calm, relaxed parasympathetic state needed for a firm erection.
        </p>

        {/* FIGURE 4: ASHWAGANDHA & STRESS RECOVERY */}
        {post.images?.ashwagandhaCalm && (
          <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e] shadow-xl">
            <img
              src={post.images.ashwagandhaCalm}
              alt="Dried ashwagandha root slices, warm herbal tea, and a leather journal for evening stress decompression"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[480px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 4: Stress Down-Regulation.</strong> Ashwagandha is studied as an adaptogen for stress and cortisol resilience—useful only when stress and anxiety are part of the problem, not a direct vascular pill.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Stress &amp; Cortisol Axis</span>
            </figcaption>
          </figure>
        )}

        <div className="p-6 rounded-2xl bg-[#141724] border border-white/10 space-y-4">
          <p className="text-sm sm:text-base text-[#cac5be]">
            <strong className="text-[#fbf9f4]">Ashwagandha</strong> (<em>Withania somnifera</em>) is classified as an adaptogen—an herb studied for helping the body manage stress, lower perceived anxiety, improve sleep quality, and gently support healthy cortisol balance. For men whose erection troubles follow high workplace burnout or performance nerves, calmer baseline stress can indirectly restore confidence.
          </p>
          <div className="p-4 rounded-xl bg-[#1d1518] border border-rose-500/30 space-y-2 text-xs sm:text-sm text-[#e8d5d7]">
            <div className="font-bold text-rose-300 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>Important Safety Warnings for Ashwagandha</span>
            </div>
            <p className="text-[#d1b9bc]">
              “Natural” does not mean risk-free. Rare cases of liver injury have been reported with ashwagandha supplements, and the herb can cause drowsiness or stomach upset. It may also interact with thyroid medications, blood-pressure drugs, blood-sugar prescriptions, immunosuppressants, and sedatives. Discuss it with a healthcare professional if you manage thyroid, autoimmune, or liver conditions.
            </p>
          </div>
        </div>

        {/* INTERLINK: PSYCHOLOGY OF STAMINA */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Brain className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Cognitive Calm &amp; Anxiety Reset</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Psychology of Stamina: Ending Spectatoring &amp; Bedroom Pressure
            </div>
            <div className="text-xs text-[#8e909a]">
              When adrenaline and performance worry cause erections to fade, learn cognitive grounding and tactile anchoring.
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

      {/* CHAPTER 8: THE HYPE LIST */}
      <section id="ns-ch8" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Hype List — Supplements to Approach Carefully
        </h2>

        <p>
          Now let&apos;s look at popular herbs and extracts sold as “natural Viagra alternatives” where the marketing noise far exceeds reliable clinical evidence:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12141e]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#181b2a] border-b border-white/10 text-[#dfc58b] uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-bold">Supplement</th>
                <th className="py-3.5 px-4 font-bold">Common Claim</th>
                <th className="py-3.5 px-4 font-bold">What Evidence Suggests</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {hypeTable.map((row) => (
                <tr key={row.name} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-serif font-bold text-[#fbf9f4] whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="py-3.5 px-4 text-[#b8b5ab]">{row.claim}</td>
                  <td className="py-3.5 px-4 text-[#cac5be]">{row.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#1d1518] border border-rose-500/35 space-y-2.5">
          <div className="flex items-center gap-2 text-rose-400 font-serif font-bold text-lg">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>Hidden Prescription Drug Warning</span>
          </div>
          <p className="text-xs sm:text-sm text-[#e8d5d7] leading-relaxed">
            Health regulators regularly warn consumers about unverified “herbal” male enhancement capsules, gummies, and honey sachets found to contain hidden sildenafil, tadalafil, or similar drug analogs not listed on the label. Taking hidden drugs alongside nitrates or heart medications can trigger a dangerous, potentially life-threatening blood pressure drop. Avoid any product claiming instant multi-day performance or sold through questionable convenience stores and unverified online shops.
          </p>
        </div>

        {/* INTERLINK: OTC ED TREATMENTS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Safety &amp; Non-Prescription Review</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Over-the-Counter ED Treatments: Eroxon Gel, Gas-Station Pills &amp; Mechanical Devices
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare FDA-cleared OTC topical gels, hidden-drug honey sachet warnings, and medical vacuum devices.
            </div>
          </div>
          <Link
            to="/blog/over-the-counter-erectile-dysfunction-treatments-guide"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read OTC ED Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* INTERLINK: PRACTICAL OTC SOLUTIONS GUIDE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Gels, Devices &amp; Circulation Foods</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              What Helps With Erectile Dysfunction Over the Counter? A Practical Guide
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare Eroxon gel, vacuum pumps, single-ingredient supplements, everyday foods, and non-prescription red flags.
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

        {/* INTERLINK: PRESCRIPTION ED MEDICATIONS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Prescription Pharmacology</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Erectile Dysfunction Medication: Viagra vs. Cialis, Side Effects &amp; Safe Weaning
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare PDE5 inhibitors (Sildenafil, Tadalafil, Levitra, Stendra), nitrate interactions, and doctor-guided exit steps.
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

        {/* INTERLINK: ERECTILE DYSFUNCTION TESTS GUIDE */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Test Before Supplementing</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Tests: IIEF-5, Home Checks &amp; Blood Panels
            </div>
            <div className="text-xs text-[#8e909a]">
              Pinpoint whether low hormones, blood sugar, circulation, or anxiety are driving symptoms before buying stacks.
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

      {/* CHAPTER 9: SENSIBLE ROUTINE + INTERACTIVE STACK PLANNER */}
      <section id="ns-ch9" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 9
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Building a Sensible Supplement Routine
        </h2>

        <p>
          If you decide to explore natural supplements alongside healthy habits, a structured step-by-step framework keeps you safe and saves money:
        </p>

        <div className="space-y-4">
          {[
            {
              step: 'Step 1: Look at the Big Picture First',
              body: 'Before buying supplements, ask whether poor sleep, high stress, smoking, heavy alcohol use, weight gain, or lack of exercise may be affecting your erections. No pill outperforms chronic sleep debt.'
            },
            {
              step: 'Step 2: Check Your Medications and Health Conditions',
              body: 'Many men with erectile difficulties also manage blood pressure, diabetes, cholesterol, depression, or prostate symptoms. Confirm with a clinician or pharmacist whether an ingredient interacts with your medications.'
            },
            {
              step: 'Step 3: Choose Clear, Simple Labels',
              body: 'Look for products listing exact ingredient amounts rather than vague “proprietary blends,” preferably tested by independent quality organizations (such as USP, NSF, or ConsumerLab).'
            },
            {
              step: 'Step 4: Avoid Combining Too Many Herbs at Once',
              body: 'Starting five or six herbs simultaneously makes it impossible to tell what actually helped—or which ingredient triggered headaches, stomach upset, or palpitations.'
            },
            {
              step: 'Step 5: Give Your Body Reasonable Expectations',
              body: 'Supplements work subtly over weeks, if they help at all. If difficulties persist, seek a medical check-up to uncover treatable vascular, hormonal, or nerve factors.'
            }
          ].map((item) => (
            <div key={item.step} className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-1.5">
              <h3 className="font-serif text-lg font-bold text-[#dfc58b]">{item.step}</h3>
              <p className="text-sm text-[#cac5be]">{item.body}</p>
            </div>
          ))}
        </div>

        {/* INTERACTIVE SUPPLEMENT PATHWAY & SAFETY CHECKER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 shadow-2xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <div className="text-[11px] font-bold text-[#dfc58b] uppercase tracking-wider flex items-center gap-1.5">
                <FlaskConical className="w-4 h-4 text-[#c5a059]" />
                <span>Interactive Supplement Filter (Educational)</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fbf9f4]">
                Match Pathway &amp; Check Stack Readiness
              </h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${readiness.badge}`}>
              {readiness.label}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            {[
              { id: 'circulation', label: '1. Circulation / NO Flow' },
              { id: 'nutrients', label: '2. Minerals & Vitamin D' },
              { id: 'stress', label: '3. Stress & Cortisol Calm' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedGoal(tab.id)}
                className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer ${
                  selectedGoal === tab.id
                    ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                    : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#0e1018] border border-white/10 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif font-bold text-base text-[#fbf9f4]">{activeGuidance.title}</span>
              <span className="text-xs font-mono text-[#dfc58b]">{activeGuidance.compound}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#cac5be]">{activeGuidance.reality}</p>
            <p className="text-xs text-amber-300/90">
              <strong>Interaction check:</strong> {activeGuidance.caution}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-2 cursor-pointer">
              <span className="text-[#dedad2]">Take heart / BP / thyroid / blood meds?</span>
              <input
                type="checkbox"
                checked={hasCardioOrMedUse}
                onChange={(e) => setHasCardioOrMedUse(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-2 cursor-pointer">
              <span className="text-[#dedad2]">Single ingredient, exact mg label?</span>
              <input
                type="checkbox"
                checked={usesSingleTransparentDose}
                onChange={(e) => setUsesSingleTransparentDose(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
            <label className="p-3.5 rounded-xl bg-[#0e1018] border border-white/10 flex items-center justify-between gap-2 cursor-pointer">
              <span className="text-[#dedad2]">Confirmed deficiency or labs first?</span>
              <input
                type="checkbox"
                checked={checkedLabDeficiency}
                onChange={(e) => setCheckedLabDeficiency(e.target.checked)}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#0e1018] border border-[#c5a059]/30 text-xs sm:text-sm text-[#dedad2]">
            {readiness.note}
          </div>
        </div>

        {/* INTERLINK: EARLY WARNING SIGNS OF ED */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Symptom Baseline Check</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              Early Warning Signs of Erectile Dysfunction: Spotting Symptoms &amp; Natural Fixes
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn what reduced morning erections, positional fade, and the Erection Hardness Score tell you about root causes.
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
      </section>

      {/* CHAPTER 10: FAQ */}
      <section id="ns-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 10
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

      {/* CONCLUSION + INTERLINK + E.D. ELIXIR BOOK PROMO */}
      <section id="ns-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Conclusion: Better Health Before Bigger Supplement Stacks
          </h2>
          <p className="text-[#cac5be]">
            It&apos;s easy to spend hundreds of dollars chasing the “best natural supplement for erectile dysfunction.” While ingredients such as L-citrulline, Panax ginseng, Pycnogenol, zinc, magnesium, vitamin D3, and ashwagandha each offer specific support in the right context, supplements work best as additions to a healthy lifestyle—not substitutes for it.
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-[#dedad2]">
            <li><strong className="text-[#fbf9f4]">Move your body regularly:</strong> Brisk walking, strength work, and cardio keep endothelial vessels responsive.</li>
            <li><strong className="text-[#fbf9f4]">Get enough sleep:</strong> Protect 7–9 hours nightly for nocturnal tissue oxygenation and hormone pulsatility.</li>
            <li><strong className="text-[#fbf9f4]">Eat a balanced, whole-food diet:</strong> Supply dietary nitrates, zinc, magnesium, and antioxidants naturally.</li>
            <li><strong className="text-[#fbf9f4]">Reduce stress &amp; avoid smoking:</strong> Protect nitric oxide signaling and parasympathetic calm.</li>
            <li><strong className="text-[#fbf9f4]">Limit alcohol &amp; stay hydrated:</strong> Prevent circadian disruption and acute nervous-system dulling.</li>
            <li><strong className="text-[#fbf9f4]">Seek medical advice when symptoms persist:</strong> Evaluate cardiovascular, metabolic, or hormonal contributors safely.</li>
          </ol>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            When you combine smart lifestyle choices with realistic expectations and safe, science-informed supplements, you give your body the strongest foundation for long-term confidence and sexual health.
          </p>
        </div>

        {/* INTERLINK: STAMINA LIFESTYLE DAILY HABITS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <HeartPulse className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Daily Lifestyle Architecture</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Stamina Lifestyle: Daily Habits for Circulation, Sleep &amp; Recovery
            </div>
            <div className="text-xs text-[#8e909a]">
              Put the 6 foundational habits into a realistic daily routine covering hydration, exercise, stress transitions, and circadian sleep.
            </div>
          </div>
          <Link
            to="/blog/stamina-lifestyle-daily-habits"
            className="flex-shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/20 hover:bg-[#c5a059] text-[#dfc58b] hover:text-black text-xs font-bold transition-all no-underline"
          >
            <span>Read Stamina Lifestyle</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* INTERLINK: COMPLETE GUIDE TO ED PILLS */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <HeartPulse className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Prescription vs. Supplement Comparison</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Complete Guide to Erectile Dysfunction Pills: Types, Dosages, Side Effects &amp; Natural Alternatives
            </div>
            <div className="text-xs text-[#8e909a]">
              Compare clinical PDE5 tablets, dosage tiers, generic quality, and where natural supplements realistically fit.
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

        {/* INTERLINK: ED TREATMENTS RANKED */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10px] text-[#dfc58b] font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Evidence Hierarchy</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Best Erectile Dysfunction Treatments Ranked: What Actually Works
            </div>
            <div className="text-xs text-[#8e909a]">
              See how supplements compare against lifestyle changes, pelvic floor physiotherapy, shockwave, PDE5 pills, and urology procedures.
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

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Go beyond isolated pills and confusing supplement labels. Inside Michael Manning's E.D. Elixir, discover a practical all-natural blueprint designed to support healthy blood flow, firmer erections, and lasting confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This article is for general informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional or pharmacist before starting any supplement—especially if you take nitrates, blood thinners, blood-pressure drugs, thyroid medication, or diabetes therapy.
        </p>
      </section>
    </div>
  );
}
