/**
 * Art of Stamina - Configuration & Centralized Content
 */

import edElixirCoverImg from "./assets/images/ed_elixir_cover_dark_1796045312219.jpg";

export const GUIDE_URL = import.meta.env.VITE_GUIDE_URL || "";

export const BRAND = {
  name: "Art of Stamina",
  tagline: "Natural Approaches to Sexual Endurance, Intimacy & Control",
  bookTitle: "The Art of Stamina",
  bookSubtitle: "Natural Techniques for Better Sexual Confidence, Control & Endurance",
  guideBadge: "FREE DIGITAL BOOK",
  format: "PDF Book • Instant Download",
  pagesCount: "68 Pages",
  readTime: "45 Min Read",
};

export const FEATURED_BOOK = {
  title: "E.D. Elixir",
  subtitle: "The Fast, Proven & All-Natural Fix for Erectile Dysfunction",
  author: "Michael Manning",
  imageUrl: edElixirCoverImg,
  offerUrl: "https://www.digistore24.com/redir/323364/meetgeorgewooten9754/",
};

export const PAIN_POINTS = [
  {
    id: "quick-finish",
    title: "Finishing Too Quickly",
    description: "Feeling like excitement builds faster than you can manage, leading to premature climaxes and frustrating bedroom moments.",
    icon: "Clock",
    highlight: "Autonomic Nervous System Tuning",
  },
  {
    id: "nervous-tense",
    title: "Feeling Nervous or Tense",
    description: "Performance pressure and anxious overthinking triggering adrenaline spikes that tighten the body and disrupt natural pleasure cycles.",
    icon: "ZapOff",
    highlight: "Stress Response Regulation",
  },
  {
    id: "stamina-control",
    title: "Struggling With Sexual Stamina",
    description: "Finding it difficult to pace yourself and sustain meaningful intimacy without sudden drops in control or energy.",
    icon: "Activity",
    highlight: "Pacing & Stamina Foundations",
  },
  {
    id: "partner-care",
    title: "Wanting to Be Better for Your Partner",
    description: "A genuine desire to understand partner satisfaction deeper, feel present together, and bring relaxed confidence to intimate moments.",
    icon: "HeartHandshake",
    highlight: "Harmonic Intimate Dynamics",
  },
];

export const CHAPTERS = [
  {
    num: "01",
    title: "Understanding Sexual Stamina",
    subtitle: "The Physiology of Arousal & Timing",
    description: "How the sympathetic and parasympathetic nervous systems govern arousal thresholds, and why relaxation is the true driver of endurance.",
    icon: "Compass",
    keyInsight: "Discover the 4-phase arousal curve and identify your involuntary plateau signals before reaching the point of no return.",
  },
  {
    num: "02",
    title: "Breathing & Relaxation",
    subtitle: "The Diaphragmatic Breath Anchor",
    description: "Mastering deep, rhythmic pelvic respiration to quiet autonomic excitement surges and maintain composure in heightened moments.",
    icon: "Wind",
    keyInsight: "Step-by-step breath protocols that down-regulate sudden adrenaline spikes within seconds without breaking romantic flow.",
  },
  {
    num: "03",
    title: "Body Awareness & Control",
    subtitle: "Pelvic Floor Tension vs. Freedom",
    description: "Unlearning subconscious clenching. Differentiating between contraction and mindful relaxation of deep pelvic musculature.",
    icon: "ShieldCheck",
    keyInsight: "Reverse Kegel fundamentals and sensory body-scan practices to unlock true muscular equilibrium and prolonged pacing.",
  },
  {
    num: "04",
    title: "Building Sexual Confidence",
    subtitle: "Eliminating Performance Anxiety",
    description: "Rewiring the psychological loop of anticipation dread. Shifting focus from performance anxiety to genuine sensory immersion.",
    icon: "Sparkles",
    keyInsight: "Mindset frameworks that decouple masculinity from arbitrary clocks, replacing fear of failure with grounded presence.",
  },
  {
    num: "05",
    title: "Better Communication & Intimacy",
    subtitle: "Synchronizing With Your Partner",
    description: "Comfortable, dignified ways to establish pacing, communicate transitions, and deepen romantic trust without awkwardness.",
    icon: "MessageSquareHeart",
    keyInsight: "Verbal and non-verbal cues that turn rhythm adjustments into mutually pleasurable foreplay and emotional connection.",
  },
  {
    num: "06",
    title: "Natural Wellness Habits",
    subtitle: "Daily Lifestyle, Nutrition & Movement",
    description: "Everyday physical routines, circulation support, restorative sleep patterns, and stress-reduction habits that reinforce stamina.",
    icon: "Leaf",
    keyInsight: "Simple daily micro-habits and gentle physical postures that support natural nitric oxide levels and steady vitality.",
  },
];

export const CORE_PILLARS = [
  {
    title: "Practical",
    tagline: "Actionable & Clear",
    description: "No vague metaphors or impractical rituals. Every concept is broken down into clear, physical steps you can understand and implement immediately.",
    icon: "Target",
  },
  {
    title: "Natural",
    tagline: "Body-Led & Sustainable",
    description: "Focusing on breath mechanics, neurological calming, and muscular control rather than reliance on quick-fix chemicals or numbing agents.",
    icon: "Feather",
  },
  {
    title: "Discreet",
    tagline: "Private & Respectful",
    description: "A dignified digital guide packaged cleanly for your private study. Completely respectful, ad-free, and designed with mature aesthetics.",
    icon: "Lock",
  },
];

export const FAQS = [
  {
    question: "What is The Art of Stamina?",
    answer: "The Art of Stamina is a comprehensive, discreet digital PDF guide. It details natural physiological principles, breathing techniques, pelvic awareness methods, and psychological reframing to help men cultivate sustainable sexual stamina, calm confidence, and deeper intimacy.",
  },
  {
    question: "Is the guide really free?",
    answer: "Yes, 100% free. There are no hidden fees, credit card requirements, or subscription traps. You can download and read the complete digital guide immediately upon clicking the download button.",
  },
  {
    question: "Who is this guide for?",
    answer: "This guide is written for adult men of any age who want to develop better control, eliminate nervous bedroom anxiety, extend intimate endurance naturally, and become more present, confident partners.",
  },
  {
    question: "Is this medical advice?",
    answer: "No. The Art of Stamina is an educational and wellness resource exploring natural physiology, relaxation techniques, and communication frameworks. It is not a substitute for professional medical advice, diagnosis, or treatment. If you experience persistent physiological concerns, we encourage consulting a healthcare provider.",
  },
  {
    question: "Can I read it on my phone?",
    answer: "Yes! The guide is formatted as a responsive, high-resolution digital PDF that looks crisp on iPhones, Android devices, iPads, e-readers, and desktop computers.",
  },
  {
    question: "How do I get the guide?",
    answer: "Simply click any 'GET THE FREE GUIDE' button on this page. You will receive immediate digital access to download and start reading right away.",
  },
];

export const SAMPLE_PAGES = [
  {
    chapter: "CHAPTER 01",
    pageNumber: "Page 14",
    title: "The Autonomic Brake System",
    excerpt: "Most men believe stamina is purely a battle of willpower or physical resistance. In reality, the moment your breathing becomes shallow and your pelvic floor involuntarily tightens, your sympathetic nervous system perceives a fight-or-flight crisis...",
    takeaway: "Mastering the shift from sympathetic tension to parasympathetic calm is the master key to control.",
  },
  {
    chapter: "CHAPTER 02",
    pageNumber: "Page 27",
    title: "The 4-Second Diaphragmatic Anchor",
    excerpt: "When arousal spikes toward the 7-out-of-10 threshold, standard instincts tell you to hold your breath or pull away abruptly. Instead, engaging a continuous, relaxed belly expansion down-regulates heart rate within 3 breath cycles...",
    takeaway: "Physical calmness transmits directly to sexual control without breaking intimacy.",
  },
  {
    chapter: "CHAPTER 03",
    pageNumber: "Page 42",
    title: "De-Linking Clenching from Sensation",
    excerpt: "Observe the subtle contraction of the pubococcygeus muscle during intense touch. When you train your body to keep this zone soft and relaxed during peak sensation, the urgency to climax diminishes significantly...",
    takeaway: "Relaxed muscles allow pleasure to circulate rather than concentrating into an involuntary release.",
  },
];
