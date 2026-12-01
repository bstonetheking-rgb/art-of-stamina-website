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
  Flame,
  HeartPulse,
  HelpCircle,
  Moon,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wind
} from 'lucide-react';
import FeaturedBookPromo from '../FeaturedBookPromo';

export default function ArticleWeedEd({ post }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [deliveryMethod, setDeliveryMethod] = useState('smoking');
  const [patternFlags, setPatternFlags] = useState({
    onlyWhenHigh: true,
    soberIssuesToo: false,
    morningWoodDrop: false,
    dailyHeavyUse: false,
    cardioRiskFactors: false
  });
  const [recoveryStepsChecked, setRecoveryStepsChecked] = useState({
    breakFromCannabis: false,
    withdrawalPrep: false,
    cardioSupport: false,
    sleepRoutine: false,
    anxietyBreath: false,
    noSelfPrescribe: false
  });

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const togglePatternFlag = (key) => {
    setPatternFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleRecoveryStep = (key) => {
    setRecoveryStepsChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checkedRecoveryCount = Object.values(recoveryStepsChecked).filter(Boolean).length;

  const deliveryProfiles = {
    smoking: {
      title: 'Smoking (Joints, Blunts, Bowls)',
      summary: 'Fast THC onset alongside inhaled combustion products.',
      onset: 'Minutes',
      vascularImpact:
        'Burning plant material produces carbon monoxide and combustion byproducts. Carbon monoxide binds to haemoglobin, lowering oxygen-carrying efficiency and raising concerns for vascular endothelium over time—especially if mixed with tobacco.',
      caution:
        'One smoking session does not automatically cause permanent arterial injury, yet frequent smoking adds needless cardiovascular stress on top of acute THC effects.'
    },
    vaping: {
      title: 'Vaping & High-Potency Concentrates',
      summary: 'Lower combustion smoke, but frequently much higher THC dosing.',
      onset: 'Minutes',
      vascularImpact:
        'Vaping avoids burning raw plant matter, reducing some smoke byproducts. However, concentrated cartridges often deliver rapid, high THC doses capable of triggering elevated heart rate, blood pressure fluctuations, dizziness, or sharp anxiety.',
      caution:
        'Safety also hinges heavily on source and manufacturing quality; unregulated cartridges carry avoidable health risks.'
    },
    edibles: {
      title: 'Edibles (11-Hydroxy-THC)',
      summary: 'No smoke inhalation, yet delayed onset makes accidental over-dosing common.',
      onset: '45–120+ minutes',
      vascularImpact:
        'Swallowed THC passes through digestion and liver metabolism, producing psychoactive 11-hydroxy-THC. Effects take far longer to peak and stay active much longer.',
      caution:
        'Taking a second gummy before the first peaks frequently triggers an overwhelming high marked by paranoia, sedation, racing thoughts, and disrupted sexual response.'
    }
  };

  const activeDelivery = deliveryProfiles[deliveryMethod];

  const evaluatePattern = () => {
    if (patternFlags.soberIssuesToo || patternFlags.cardioRiskFactors || patternFlags.morningWoodDrop) {
      return {
        label: 'Medical Evaluation Recommended',
        summary:
          'Because difficulties also appear when sober, or alongside cardiovascular risk factors or reduced morning erections, cannabis alone may not explain everything. Schedule a physician visit for blood pressure, fasting glucose, lipids, and morning hormone screening.'
      };
    }
    if (patternFlags.onlyWhenHigh && patternFlags.dailyHeavyUse) {
      return {
        label: 'Likely THC & Habit-Linked Pattern',
        summary:
          'Frequent cannabis exposure combined with acute bedroom symptoms points strongly toward a cannabis-and-arousal interaction. Consider taking a structured break, monitoring sleep recovery, and seeing how your sober baseline responds.'
      };
    }
    if (patternFlags.onlyWhenHigh) {
      return {
        label: 'Situational / Dose-Related THC Interference',
        summary:
          'Erections occurring reliably when sober suggest your core blood vessels are likely responding well, while acute THC dose, anxiety, or spectatoring may be interrupting arousal in the moment.'
      };
    }
    return {
      label: 'Baseline Monitoring Mode',
      summary:
        'Track when difficulties happen (sober vs. high, solo vs. partnered, rested vs. exhausted) for two to three weeks before drawing conclusions or reaching for supplements.'
    };
  };

  const patternSummary = evaluatePattern();

  const faqs = [
    {
      q: 'Does CBD cause erectile dysfunction like THC?',
      a: 'CBD and THC are distinct cannabinoids with different actions. CBD does not produce THC intoxication, yet it is neither proven to improve erections nor entirely free of side effects. CBD products can interact with prescription medications and vary widely in purity—there is currently insufficient evidence to recommend CBD as a treatment for erectile dysfunction.'
    },
    {
      q: 'Can I take Viagra or Cialis while smoking weed?',
      a: 'Clinical research on combining cannabis with PDE5 inhibitors is limited. Cannabis can alter heart rate and blood pressure, while sildenafil and tadalafil also lower blood pressure—meaning combining them may increase the risk of dizziness or unwanted cardiovascular side effects in some men. Always speak with a healthcare professional before combining them, and never mix ED pills with nitrate medicines or recreational poppers.'
    },
    {
      q: 'If I smoke only on Saturday nights, will I develop permanent ED?',
      a: 'Occasional cannabis use does not automatically cause permanent erectile dysfunction. However, even occasional use can lead to temporary bedroom struggles—especially at higher doses or if anxiety sets in. If erection difficulties continue when you are sober, do not assume cannabis is the sole explanation.'
    },
    {
      q: 'Why do I get morning erections after smoking but struggle with my partner?',
      a: 'Morning erections are driven by sleep architecture and autonomic cycling. Having them can feel reassuring, yet it does not single-handedly prove blood vessels are completely unaffected or rule out physical ED. Still, succeeding in relaxed solo or sleep states while struggling with a partner often suggests psychological pressure or situational factors warranting proper clinical review.'
    },
    {
      q: 'How long does "weed dick" last?',
      a: 'There is no universal recovery timeline. Temporary intoxication effects typically fade as THC wears off, whereas patterns involving bedroom anxiety, poor sleep, heavy frequent use, or an underlying medical condition may persist longer and deserve medical assessment.'
    },
    {
      q: 'Does weed reduce testosterone permanently?',
      a: 'There is no convincing evidence that cannabis inevitably causes permanent testosterone deficiency. Studies on cannabis and male hormones remain mixed. If you notice persistent low desire, fatigue, or fewer erections, ask a doctor about morning testosterone testing rather than guessing.'
    }
  ];

  return (
    <div className="space-y-12 text-[#d4d1c9] leading-relaxed text-base sm:text-lg">
      {/* INTRO SECTION */}
      <section id="weed-intro" className="scroll-mt-24 space-y-6">
        <p className="text-lg sm:text-xl text-[#fbf9f4] font-serif italic border-b border-white/10 pb-4">
          Introduction: The Great Bedroom Paradox
        </p>

        <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#dfc58b] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
          Ask five different men how smoking weed affects their sex lives, and you might get five completely different answers. One man says cannabis slows his mind down, heightens touch, and makes intimacy effortless. Another smokes a joint, climbs into bed, and watches his erection stay weak, unreliable, or absent even though his desire is intact.
        </p>

        <p>
          Others notice unpredictable shifts in ejaculation—taking far longer to climax or feeling strangely disconnected from stimulation. In casual locker-room shorthand, this frustrating setback is often labeled <strong className="text-[#fbf9f4]">&ldquo;weed dick.&rdquo;</strong>
        </p>

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3">
          <div className="font-serif font-bold text-base text-[#dfc58b]">
            What Men Want to Know About Cannabis &amp; Erections:
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#cac5be]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Does smoking weed actually cause erectile dysfunction?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Does marijuana lower testosterone or damage blood vessels?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Do joints, vapes, concentrates, and edibles carry different risks?</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <span>Is it vascular, hormonal, or anxiety-driven—and what helps?</span>
            </li>
          </ul>
        </div>

        <p>
          The science is more nuanced than a simple yes or no. Cannabis interacts with the brain, nervous system, and cardiovascular pathways involved in arousal. At the same time, research has not established that every cannabis user develops erectile dysfunction or suffers permanent damage. This guide breaks down what science currently shows, what remains uncertain, and practical steps if marijuana affects your bedroom reliability.
        </p>
      </section>

      {/* CHAPTER 1: THE SHORT ANSWER & DOSE PARADOX */}
      <section id="weed-ch1" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 1
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Does Smoking Weed Cause Erectile Dysfunction? The Short Answer
        </h2>

        <p>
          Cannabis can contribute to erectile difficulties in some men, especially at higher doses or with frequent use—yet the exact relationship between marijuana and erectile dysfunction is still being studied.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Lower Exposure</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Relaxation vs. Sensitivity</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Some men feel slightly less inhibited and more comfortable—though there is no universal &ldquo;sweet-spot&rdquo; dose, and sensitive individuals can still experience sudden side effects.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Higher Exposure</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Anxiety &amp; Racing Thoughts</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Larger THC amounts frequently trigger a faster heart rate, dizziness, heavy sedation, or mental distraction that disrupts sexual responsiveness.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <div className="text-xs font-mono text-[#c5a059] uppercase">Frequent Heavy Use</div>
            <h3 className="font-serif text-lg font-bold text-[#fbf9f4]">Mixed Observational Risk</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Regular heavy cannabis intake has been linked with sexual difficulties in some cohorts, though confounding factors like tobacco, alcohol, sleep, and mood complicate every study.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#141624] border border-white/10 space-y-2 text-sm">
          <div className="font-serif font-bold text-[#dfc58b]">What Does Clinical Research Actually Say?</div>
          <p className="text-[#cac5be]">
            Studies on cannabis and erectile dysfunction show mixed findings. A widely cited meta-analysis noted higher ED prevalence among cannabis users, yet individual studies differed in how cannabis frequency, tobacco co-use, alcohol, cardiovascular health, and anxiety were measured. The clearest takeaway is that cannabis may impair sexual performance, while actual risk differs markedly from person to person.
          </p>
        </div>
      </section>

      {/* CHAPTER 2: HOW THC INTERACTS WITH SEXUAL RESPONSE */}
      <section id="weed-ch2" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 2
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          How THC Interacts With Your Body&apos;s Sexual Response
        </h2>

        <p>
          Cannabis does more than shift mood. Your body runs an <strong className="text-[#fbf9f4]">endocannabinoid system</strong> made up of <strong className="text-[#fbf9f4]">CB1 and CB2 receptors</strong> and natural chemical messengers scattered through the brain, spinal nerves, blood vessels, and reproductive tissues. Plant cannabinoids like THC bind directly to this network.
        </p>

        {/* FIGURE 1: ENDOCANNABINOID & NITRIC OXIDE PATHWAY */}
        {post.images?.pathway && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.pathway}
              alt="Biomedical illustration showing neural cannabinoid receptor signaling, nitric oxide release, smooth muscle wall relaxation, and arterial blood flow"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 1: Neural Signaling to Smooth-Muscle Filling.</strong> Firm erections rely on coordinated nerve signals releasing nitric oxide (NO) and cyclic GMP so vascular smooth muscle relaxes and traps blood.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Neuro-Vascular Physiology</span>
            </figcaption>
          </figure>
        )}

        <div className="p-6 rounded-2xl bg-[#131520] border border-white/10 space-y-3 text-sm">
          <div className="font-serif font-bold text-lg text-[#dfc58b]">Why THC Does Not Act Like a Simple On/Off Switch</div>
          <p className="text-[#cac5be]">
            During arousal, nerves release <strong className="text-[#fbf9f4]">nitric oxide (NO)</strong>, activating <strong className="text-[#fbf9f4]">cyclic GMP</strong> so smooth muscle relaxes, blood fills the erectile chambers, and pressure slows venous outflow. While laboratory studies have explored cannabinoid signaling around smooth muscle and nitric oxide pathways, THC does not simply &ldquo;shut off&rdquo; NO production or permanently lock penile arteries. For some men, acute THC blurs arousal signals; for others, lower tension makes intimacy smoother.
          </p>
        </div>

        {/* INTERLINK: NITRIC OXIDE BLUEPRINT */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <HeartPulse className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Vascular Mechanics Explained</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Nitric Oxide Blueprint: How Endothelial Blood Flow Powers Erections
            </div>
            <div className="text-xs text-[#8e909a]">
              See how NO, cyclic GMP, whole-food nitrates, and endothelial health control firmness.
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

      {/* CHAPTER 3: SMOKING, VAPING & EDIBLES + INTERACTIVE EXPLORER */}
      <section id="weed-ch3" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Smoking Weed and Blood Flow — Does the Smoke Matter?
        </h2>

        <p>
          Consuming cannabis and burning cannabis are not identical. Inhaling smoke from a joint, blunt, or bowl exposes blood vessels to <strong className="text-[#fbf9f4]">carbon monoxide</strong> (which lowers haemoglobin&apos;s oxygen-carrying capacity) and combustion substances that raise cardiovascular questions—even though long-term evidence for cannabis smoke harming penile arteries is less clear-cut than tobacco&apos;s well-documented link to endothelial dysfunction.
        </p>

        {/* FIGURE 2: SMOKE COMBUSTION VS OXYGENATION */}
        {post.images?.vascular && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.vascular}
              alt="Brass clinical stethoscope beside dark smoky glass and clear oxygenated crystal carafe illustrating combustion vs circulation health"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 2: Combustion Byproducts &amp; Vascular Oxygenation.</strong> Smoke exposes the bloodstream to carbon monoxide, whereas vaping shifts toward high-dose THC potency and edibles carry slow 11-hydroxy-THC onset.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">Delivery Chemistry</span>
            </figcaption>
          </figure>
        )}

        {/* INTERACTIVE DELIVERY METHOD EXPLORER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#c5a059]" />
                <span>Interactive Method Comparison</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fbf9f4]">
                Compare Smoking, Vaping &amp; Edibles
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { id: 'smoking', label: 'Smoking Flower' },
                { id: 'vaping', label: 'Vaping / Concentrates' },
                { id: 'edibles', label: 'Edibles' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDeliveryMethod(tab.id)}
                  className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer whitespace-nowrap ${
                    deliveryMethod === tab.id
                      ? 'bg-[#c5a059] text-black border-[#dfc58b]'
                      : 'bg-[#0e1018] text-[#b8b5ab] border-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h4 className="font-serif font-bold text-lg text-[#dfc58b]">{activeDelivery.title}</h4>
                <p className="text-xs text-[#8e909a]">{activeDelivery.summary}</p>
              </div>
              <div className="text-xs font-mono text-[#fbf9f4] tabular-nums">
                Typical Onset: <span className="text-[#dfc58b] font-bold">{activeDelivery.onset}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">Physiological Factor</div>
                <p className="text-[#cac5be]">{activeDelivery.vascularImpact}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#141724] border border-white/5 space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#c5a059]">Practical Caution</div>
                <p className="text-[#cac5be]">{activeDelivery.caution}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 4: HORMONES & DOPAMINE */}
      <section id="weed-ch4" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 4
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Weed, Testosterone, Prolactin, and Dopamine Motivation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">Does THC Lower Testosterone?</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Human hormone studies are inconsistent—some observe mild shifts, while others find little difference. Neither occasional smoking nor cannabis alone is established as an inevitable cause of testosterone deficiency; clinical diagnosis requires matching symptoms plus consistently low morning blood levels.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">The Prolactin Myth</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Although prolactin rises briefly after orgasm, current research is not consistent enough to support internet claims that smoking weed reliably spikes prolactin to mimic the post-orgasm refractory shutdown.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-base text-[#dfc58b]">Dopamine &amp; Motivation</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Daily cannabis does not literally &ldquo;fry dopamine receptors&rdquo; or leave permanent brain damage, and there is no fixed reset clock. Yet heavy use can blunt reward sensitivity—taking a clear break lets you test whether sober intimacy feels sharper.
            </p>
          </div>
        </div>

        {/* INTERLINKS: ENDOCRINE & DOPAMINE RESET */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Morning Labs &amp; Hormone Science</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Endocrine Architecture: Testosterone, Sleep &amp; Stamina Axis
              </div>
              <div className="text-xs text-[#8e909a]">
                Understand how sleep quality, cortisol, and morning blood draws clarify real hormone status.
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

          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold">Reward Circuit Recalibration</div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Dopamine Fasting &amp; Neurological Desensitization Guide
              </div>
              <div className="text-xs text-[#8e909a]">
                Explore practical ways to restore natural sensory responsiveness without hyper-stimulation.
              </div>
            </div>
            <Link
              to="/blog/dopamine-fasting-neurological-desensitization-stamina"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read Dopamine Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 5: ANXIETY, PARANOIA & SPECTATORING */}
      <section id="weed-ch5" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 5
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          The Mental Side — Anxiety, Paranoia, and Performance Pressure
        </h2>

        <p>
          For many men, weed dick is not primarily a vascular defect—it is what happens mentally minutes after THC hits. Instead of unwinding, a higher dose speeds up the heartbeat and heightens self-awareness. That triggers silent self-monitoring—<strong className="text-[#fbf9f4]">&ldquo;Am I hard enough? Can my partner tell I&apos;m nervous?&rdquo;</strong>—known clinically as <strong className="text-[#fbf9f4]">spectatoring</strong>.
        </p>

        <div className="p-5 rounded-2xl bg-[#131520] border border-[#c5a059]/30 space-y-2">
          <div className="flex items-center gap-2 text-[#dfc58b] font-serif font-bold text-base">
            <Brain className="w-4 h-4 text-[#c5a059]" />
            <span>Why Anxiety Interrupts a Healthy Body</span>
          </div>
          <p className="text-xs sm:text-sm text-[#cac5be]">
            Step outside the physical moment to grade your erection, and the sympathetic stress response fires. Even if your penile blood vessels are completely healthy when sober, stress hormones override the calm parasympathetic signaling erections require.
          </p>
        </div>

        {/* INTERLINK: PSYCHOLOGY OF STAMINA */}
        <div className="my-5 p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Stop Spectatoring Loops</span>
            </div>
            <div className="text-sm font-serif font-bold text-[#fbf9f4]">
              The Psychology of Stamina: Rewiring Performance Anxiety &amp; Mental Control
            </div>
            <div className="text-xs text-[#8e909a]">
              Learn sensory grounding and cognitive reframes that replace bedroom self-monitoring with calm presence.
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
          description="Don't rely on weed, pills, or guesswork to feel confident in the bedroom. Discover Michael Manning's structured all-natural approach inside E.D. Elixir designed to nourish circulation, firmness, and effortless assurance."
          ctaLabel="GET E.D. ELIXIR NOW"
        />
      </section>

      {/* CHAPTER 6: WEED AND STAMINA */}
      <section id="weed-ch6" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 6
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          Weed and Stamina — Why Ejaculation Timing Shifts Both Ways
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-lg text-[#dfc58b]">Delayed Ejaculation</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Some men feel blunted physical focus or mental drift when high, making orgasm noticeably harder to reach. While occasional extra stamina does not bother everyone, recurring inability to finish warrants checking cannabis, medications, anxiety, or sensitivity factors.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#131520] border border-white/10 space-y-2">
            <h3 className="font-serif font-bold text-lg text-[#dfc58b]">Heightened Sensitivity</h3>
            <p className="text-xs sm:text-sm text-[#cac5be]">
              Other users find tactile sensations sharper after smoking, altering climax timing. Contrary to forum myths, no specific strain reliably causes premature ejaculation or a predictable pelvic floor lock—persistent timing distress merits professional review.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 7: RECOVERY STEPS + INTERACTIVE TRACKER */}
      <section id="weed-ch7" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 7
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          How to Recover From Weed-Related Erectile Difficulties
        </h2>

        {/* FIGURE 3: RECOVERY & CLARITY */}
        {post.images?.recovery && (
          <figure className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-[#12141e]">
            <img
              src={post.images.recovery}
              alt="Fresh glass carafe of water, natural herbs, and wellness journal by sunlit window symbolizing restorative sleep and cardiovascular clarity"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-cover"
            />
            <figcaption className="p-4 bg-[#0d0f17] border-t border-white/10 text-xs text-[#8e909a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong className="text-[#dfc58b]">Figure 3: Restorative Habits Over Quick Fixes.</strong> Stepping back from THC, stabilizing sleep architecture, and supporting cardiovascular health clarify whether cannabis was truly the driver.
              </span>
              <span className="text-[#c5a059] font-mono text-[11px] shrink-0">6-Step Action Plan</span>
            </figcaption>
          </figure>
        )}

        {/* INTERACTIVE 6-STEP RECOVERY TRACKER */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#c5a059]" />
                <span>Practical Reset Roadmap</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-[#fbf9f4]">
                6-Step Clarity &amp; Function Recovery Checklist
              </h3>
            </div>
            <span className="text-xs font-mono text-[#c5a059] tabular-nums">
              {checkedRecoveryCount}/6 Steps Reviewed
            </span>
          </div>

          <div className="space-y-3">
            {[
              {
                key: 'breakFromCannabis',
                title: 'Step 1: Take a Structured Break From Cannabis',
                body: 'Pause cannabis (a 30-day break is a helpful personal experiment, though not a medically guaranteed cure) and note whether sober desire and firmness shift.'
              },
              {
                key: 'withdrawalPrep',
                title: 'Step 2: Anticipate Possible Short-Term Withdrawal',
                body: 'Regular users may experience irritability, restlessness, anxiety, vivid dreams, night sweats, reduced appetite, or sleep disruption—usually peaking in week one and easing over subsequent weeks.'
              },
              {
                key: 'cardioSupport',
                title: 'Step 3: Support Cardiovascular Health',
                body: 'Walk or exercise consistently, eat balanced whole meals, avoid tobacco, moderate alcohol, and verify blood pressure, cholesterol, and blood sugar when appropriate.'
              },
              {
                key: 'sleepRoutine',
                title: 'Step 4: Protect Your Sleep Routine',
                body: 'Both heavy cannabis use and sudden cessation can disturb sleep cycles. Keep a steady bedtime, trim late screens, and cool your bedroom.'
              },
              {
                key: 'anxietyBreath',
                title: 'Step 5: Calm Bedroom Pressure & Breathe Slowly',
                body: 'Shift focus toward touch and connection instead of erection monitoring. Gently inhale for 4 seconds and exhale for 6–8 seconds to relax physical tension—a calming aid, not a guaranteed adrenaline cure.'
              },
              {
                key: 'noSelfPrescribe',
                title: 'Step 6: Do Not Self-Prescribe Supplements or ED Pills',
                body: 'No supplement such as L-citrulline or ginseng is proven to cure weed dick, and prescription PDE5 inhibitors have blood-pressure interactions requiring clinical guidance.'
              }
            ].map((step) => {
              const checked = recoveryStepsChecked[step.key];
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => toggleRecoveryStep(step.key)}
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

        {/* INTERLINKS: LIFESTYLE, BREATHWORK, MEDICATION SAFETY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Moon className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Sleep &amp; Daily Rhythm</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Stamina Lifestyle: Sleep, Cardio &amp; Habits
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
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Down-Regulation Breathing</span>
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
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <Pill className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Medication Interactions</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                ED Medication: Viagra, Cialis &amp; Safety Rules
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
      </section>

      {/* CHAPTER 8: WHEN TO SEE A DOCTOR + INTERACTIVE PATTERN CHECK */}
      <section id="weed-ch8" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase">
          Chapter 8
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
          When Should You See a Doctor?
        </h2>

        <p>
          An occasional off night after cannabis does not automatically signify chronic erectile dysfunction. Still, persistent difficulties should never be blamed solely on marijuana, because ED can be an early marker of metabolic or cardiovascular disease.
        </p>

        {/* INTERACTIVE PATTERN SELF-CHECK */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141624] border border-[#c5a059]/40 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#dfc58b] flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-[#c5a059]" />
                <span>Self-Observation Guide (Non-Diagnostic)</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-[#fbf9f4]">
                Select Any Patterns You Have Noticed
              </h3>
            </div>
            <span className="text-xs font-mono text-[#dfc58b]">{patternSummary.label}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { key: 'onlyWhenHigh', label: 'Symptoms happen mainly when high; sober response feels normal' },
              { key: 'soberIssuesToo', label: 'Repeated erection difficulties even when completely sober' },
              { key: 'morningWoodDrop', label: 'Noticeably fewer morning erections or persistently lower libido' },
              { key: 'dailyHeavyUse', label: 'Daily or near-daily cannabis intake (smoking, vapes, or edibles)' },
              { key: 'cardioRiskFactors', label: 'Diabetes, high blood pressure, high cholesterol, or fatigue' }
            ].map((item) => {
              const active = patternFlags[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => togglePatternFlag(item.key)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    active
                      ? 'bg-[#c5a059]/15 border-[#c5a059]/60 text-[#fbf9f4]'
                      : 'bg-[#0e1018] border-white/10 text-[#b8b5ab] hover:border-white/25'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                      active ? 'text-[#c5a059]' : 'text-[#5b5e6d]'
                    }`}
                  />
                  <span className="text-xs sm:text-sm leading-snug">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-[#0e1018] border border-[#c5a059]/30 space-y-1.5">
            <div className="text-xs font-bold text-[#dfc58b] uppercase tracking-wider">
              {patternSummary.label}
            </div>
            <p className="text-xs sm:text-sm text-[#cac5be]">{patternSummary.summary}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#251518] border border-rose-500/35 flex items-start gap-3 text-xs sm:text-sm text-[#f3d1d4]">
          <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Urgent Care Warning:</strong> Seek emergency medical attention immediately if you experience chest pain, severe breathing difficulties, fainting, or any acute cardiovascular symptoms after consuming cannabis.
          </p>
        </div>

        {/* INTERLINKS: ED TESTS & ICD-10 CODES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141624] border border-[#c5a059]/30 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-[#dfc58b] font-semibold flex items-center gap-1">
                <ClipboardCheck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Home Checks &amp; Lab Workups</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                The Complete Guide to Erectile Dysfunction Tests: IIEF-5 &amp; Blood Panels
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
                <Activity className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Diagnosis Records &amp; Coverage</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#fbf9f4]">
                Erectile Dysfunction ICD-10 Codes: N52.9, F52.21 &amp; Insurance
              </div>
            </div>
            <Link
              to="/blog/complete-guide-erectile-dysfunction-icd-10-codes-diagnosis-insurance"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#dfc58b] hover:underline no-underline"
            >
              <span>Read ICD-10 Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 9: FAQ */}
      <section id="weed-faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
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
      <section id="weed-conclusion" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#171926] to-[#10121b] border border-[#c5a059]/35 space-y-4">
          <div className="text-xs font-serif font-bold text-[#c5a059] tracking-widest uppercase flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Conclusion</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#fbf9f4] text-balance">
            Reclaiming Your Natural, Unclouded Confidence
          </h2>
          <p className="text-[#cac5be]">
            Cannabis affects every man differently. For some, small amounts feel relaxing; for others, THC sets off performance anxiety, blunts sensation, or makes erections less predictable. While science does not show that smoking weed inevitably guarantees permanent ED, ignoring persistent bedroom setbacks or assuming cannabis is completely neutral for vascular health leaves root causes unaddressed.
          </p>
          <p className="text-[#cac5be]">
            Pay close attention to patterns—consider pausing cannabis, tightening up sleep and aerobic movement, and seeking medical assessment whenever difficulties continue sober.
          </p>
          <div className="p-5 rounded-xl bg-[#0e1018] border border-white/10 space-y-2.5">
            <div className="font-serif font-bold text-sm text-[#dfc58b]">
              Core Natural Restoration Foundations Beyond Stopping Any Single Substance:
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#cac5be]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Daily circulation habits supporting healthy endothelial blood flow</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Pelvic floor awareness and tension-release balance</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Slow down-regulation breathing for performance anxiety</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <span>Consistent sleep and unhurried sexual habit retraining</span>
              </li>
            </ul>
          </div>
          <p className="text-[#dfc58b] font-serif italic text-lg">
            Your goal should never be relying on cannabis, supplements, or pills just to feel confident—it is understanding your physiology and restoring natural, unclouded performance.
          </p>
        </div>

        {/* FEATURED BOOK LINK: E.D. ELIXIR BY MICHAEL MANNING */}
        <FeaturedBookPromo
          variant="full"
          kicker="FEATURED BOOK · BY MICHAEL MANNING"
          headline="E.D. Elixir: The Fast, Proven & All-Natural Fix for Erectile Dysfunction"
          description="Ready to move beyond substance guesswork and strengthen natural blood flow? Explore Michael Manning's complete step-by-step all-natural protocol inside E.D. Elixir for firmer erections, healthy circulation, and lasting bedroom confidence."
          ctaLabel="GET E.D. ELIXIR NOW"
        />

        <p className="text-[11px] text-[#71737e] text-center italic pt-2">
          Educational disclaimer: This guide is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always speak with a qualified healthcare professional regarding persistent erectile difficulties or substance-related concerns.
        </p>
      </section>
    </div>
  );
}
