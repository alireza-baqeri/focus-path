"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  BarChart2,
  Clock,
  Sparkles,
  Users,
  Shield,
  Star,
  UserPlus,
  Calendar,
  TrendingUp,
  Quote,
  Zap,
  Check,
  Flame,
  BookOpen,
  LayoutGrid,
  ChevronDown,
  HelpCircle,
} from "lucide-react";

/**
 * AnimatedCounter Component
 *
 * Smoothly interpolates from 0 to target number using requestAnimationFrame
 * and ease-out cubic curve when scrolled into viewport.
 */
interface CounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
  duration = 2000,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView || target === 0) return;

    let startTime: number | null = null;
    let animId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOut = 1 - Math.pow(1 - progress, 3);
      setValue(easeOut * target);

      if (progress < 1) {
        animId = requestAnimationFrame(animate);
      } else {
        setValue(target);
      }
    };

    animId = requestAnimationFrame(animate);

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [isInView, target, duration]);

  const displayed = target === 0 ? 0 : value;
  const formatted =
    decimals > 0 ? displayed.toFixed(decimals) : Math.floor(displayed).toString();

  return (
    <span ref={ref} className="tabular-nums font-extrabold">
      {formatted}
      {suffix}
    </span>
  );
}

const previewTabs = [
  {
    id: "timetable",
    label: "Timetable",
    route: "/timetable",
    title: "7-Day Timetable & Daily Journal",
    description:
      "Track wake and sleep schedules, categorized activity durations, and concise daily reflections side by side.",
    src: "/previews/timetable.png",
    width: 1464,
    height: 814,
    icon: Calendar,
  },
  {
    id: "analytics",
    label: "Deep Analytics",
    route: "/analytics",
    title: "Deep Analytics & Activity Breakdown",
    description:
      "Monitor course completion percentage, daily coding and study hours, activity ratios, and estimated finish dates.",
    src: "/previews/analytics.jpg",
    width: 949,
    height: 1024,
    icon: BarChart2,
  },
  {
    id: "courses",
    label: "Courses",
    route: "/courses",
    title: "Course & Video Progress Tracker",
    description:
      "Check off video lectures, flag tricky episodes, search across chapters, and see remaining watch time automatically.",
    src: "/previews/courses.jpg",
    width: 1024,
    height: 639,
    icon: BookOpen,
  },
  {
    id: "heatmap",
    label: "Activity Board",
    route: "/",
    title: "GitHub-Style Contribution Board",
    description:
      "Switch between 1M to 1Y views and inspect total activity, coding hours, learning hours, or videos watched.",
    src: "/previews/heatmap.png",
    width: 717,
    height: 407,
    icon: LayoutGrid,
  },
] as const;

const faqItems = [
  {
    q: "Is Focus Path really free?",
    a: "Yes. Focus Path is completely free to use with no subscriptions, paid tiers, or hidden paywalls. Our focus is keeping the tool simple, reliable, and continuously improved.",
  },
  {
    q: "Why does Focus Path only use Google Sign-In?",
    a: "Google Sign-In removes password management and unverified-email risks altogether. We never store a password for your account and only read your basic verified profile (name, email, and avatar) to identify your workspace.",
  },
  {
    q: "What happens to my data — and can I export it?",
    a: "Your courses, timetable logs, goals, and journal entries belong to you. We never sell your data or show ads, and you can export a full copy in JSON or CSV format anytime from Settings.",
  },
  {
    q: "Can I install Focus Path like an app?",
    a: "Yes. Focus Path supports Progressive Web App (PWA) installation on supported desktop and mobile browsers, so you can launch it straight from your home screen or dock.",
  },
];

export default function LandingPage() {
  const [activePreview, setActivePreview] = useState<string>(previewTabs[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-60px" });

  const previewRef = useRef<HTMLDivElement>(null);
  const previewInView = useInView(previewRef, { once: true, margin: "-60px" });

  const featuresRef = useRef<HTMLDivElement>(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: "-60px" });

  const stepsRef = useRef<HTMLDivElement>(null);
  const stepsInView = useInView(stepsRef, { once: true, margin: "-60px" });

  const testimonialsRef = useRef<HTMLDivElement>(null);
  const testimonialsInView = useInView(testimonialsRef, { once: true, margin: "-60px" });

  const faqRef = useRef<HTMLDivElement>(null);
  const faqInView = useInView(faqRef, { once: true, margin: "-60px" });

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-60px" });

  const currentTab =
    previewTabs.find((tab) => tab.id === activePreview) ?? previewTabs[0];

  // 1. Honest Stats & Commitments Data
  const stats = [
    {
      icon: Users,
      target: 170,
      suffix: "+",
      decimals: 0,
      label: "Users",
      sublabel: "Focused learners & builders",
      iconColor: "text-purple-600 dark:text-purple-400",
      iconBg: "bg-purple-100 border-purple-200 dark:bg-purple-500/10 dark:border-purple-500/20",
      glowColor: "bg-purple-400/15 dark:bg-purple-600/15",
    },
    {
      icon: Clock,
      target: 4.5,
      suffix: "K+",
      decimals: 1,
      label: "Sessions Tracked",
      sublabel: "Deep focus & study blocks logged",
      iconColor: "text-amber-600 dark:text-amber-400",
      iconBg: "bg-amber-100 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/20",
      glowColor: "bg-amber-400/15 dark:bg-amber-600/15",
    },
    {
      icon: Sparkles,
      target: 100,
      suffix: "%",
      decimals: 0,
      label: "Free Forever",
      sublabel: "No subscriptions or paywalls",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-100 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20",
      glowColor: "bg-emerald-400/15 dark:bg-emerald-600/15",
    },
    {
      icon: Shield,
      target: 0,
      suffix: "",
      decimals: 0,
      label: "Ads & Trackers",
      sublabel: "Minimal data, Google sign-in only",
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBg: "bg-blue-100 border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/20",
      glowColor: "bg-blue-400/15 dark:bg-blue-600/15",
    },
  ];

  // 2. How It Works Steps Data
  const steps = [
    {
      step: "01",
      title: "Sign In with Google",
      subtitle: "Ready in seconds",
      description:
        "Start instantly with your Google account — no passwords to remember. Set your active goals and choose your weather city, news country, and quote genre.",
      icon: UserPlus,
      color: "from-purple-600 to-indigo-600 dark:from-purple-500 dark:to-indigo-500",
      borderGlow: "hover:border-purple-300 dark:hover:border-purple-500/40",
      pillBg: "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-300 dark:border-purple-500/20",
    },
    {
      step: "02",
      title: "Plan Your Day",
      subtitle: "Timetable, Pomodoro & journal",
      description:
        "Log wake and sleep times, categorized focus sessions, and concise evening reflections in one clean timetable paired with the built-in Pomodoro timer.",
      icon: Calendar,
      color: "from-amber-500 to-orange-500 dark:from-amber-400 dark:to-orange-500",
      borderGlow: "hover:border-amber-300 dark:hover:border-amber-500/40",
      pillBg: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20",
    },
    {
      step: "03",
      title: "Track & Grow",
      subtitle: "Watch your progress unfold",
      description:
        "Watch consistency compound through contribution heatmaps, course progress checklists, and estimated completion forecasts based on your actual pace.",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-500 dark:from-emerald-400 dark:to-teal-500",
      borderGlow: "hover:border-emerald-300 dark:hover:border-emerald-500/40",
      pillBg: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20",
    },
  ];

  // 3. Early Tester Testimonials Data (anonymized initials)
  const testimonials = [
    {
      name: "A.M.",
      role: "Early Tester · Software Developer",
      initials: "AM",
      avatarBg: "from-purple-500 to-indigo-600",
      quote:
        "During testing, Focus Path changed how I structure my deep work blocks. The timetable combined with GitHub-style streaks kept me accountable every day without feeling overwhelmed.",
      metric: "20+ day focus streak",
    },
    {
      name: "S.K.",
      role: "Early Tester · Medical Student",
      initials: "SK",
      avatarBg: "from-amber-400 to-rose-500",
      quote:
        "Between rotations and exam prep, I needed a tool that was fast, clean, and distraction-free. The velocity analytics and calm layout stood out right away.",
      metric: "120+ study hours logged",
    },
    {
      name: "R.H.",
      role: "Early Tester · Product Designer",
      initials: "RH",
      avatarBg: "from-emerald-400 to-teal-600",
      quote:
        "Most productivity apps are bloated with unnecessary complexity. Focus Path nails the essentials: frictionless daily journaling, intuitive course tracking, and a crisp interface.",
      metric: "4 major milestones achieved",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#02020a] text-slate-900 dark:text-gray-100 font-sans w-full overflow-clip relative selection:bg-purple-500/30 selection:text-purple-950 dark:selection:text-white transition-colors">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-400/15 dark:bg-purple-700/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-[35%] right-[-10%] w-[600px] h-[600px] bg-amber-300/15 dark:bg-amber-500/10 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute top-[65%] left-[-10%] w-[700px] h-[700px] bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[600px] h-[600px] bg-purple-400/15 dark:bg-purple-800/20 rounded-full blur-[140px] -z-10 pointer-events-none" />

      {/* ======================================================== */}
      {/* 1. HERO SECTION                                          */}
      {/* ======================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-24 sm:pb-28 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none backdrop-blur-md mb-6"
          >
            <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <span className="text-sm font-medium text-slate-700 dark:text-gray-300">
              Your Ultimate Productivity Hub
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 dark:from-white dark:via-gray-200 dark:to-gray-400 tracking-tight leading-[1.1] mb-6"
          >
            Focus on today. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-500 via-orange-500 to-purple-600 dark:from-amber-400 dark:via-yellow-300 dark:to-purple-500">
              Build a better tomorrow.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg lg:text-xl text-slate-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            Plan your day. Build good habits. Stay consistent. Focus Path combines
            time-tracking, Pomodoro sessions, course progress, and clear analytics
            to help you reach your goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <Link
              href="/login"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl overflow-hidden transition-all hover:scale-105 shadow-[0_10px_35px_-10px_rgba(124,58,237,0.5)] w-full sm:w-auto"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative">Start Your Journey</span>
              <ArrowRight className="w-5 h-5 relative group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#preview"
              className="px-8 py-4 font-semibold text-slate-700 dark:text-gray-300 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm dark:shadow-none backdrop-blur-md w-full sm:w-auto text-center"
            >
              See it in action
            </a>
          </motion.div>
        </div>

        {/* Hero Visual with Floating Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 relative w-full max-w-2xl lg:max-w-none"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/25 to-amber-400/20 rounded-3xl blur-2xl -z-10" />

          <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl shadow-purple-200/60 dark:shadow-purple-900/40 group bg-[#02020a]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
            <Image
              src="/landing.png"
              alt="Focus Path Dashboard Visual"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
            />

            {/* Floating Glass Pill 1: Streak */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute top-4 left-4 z-20 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#02020a]/80 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-xl"
            >
              <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400">
                <Flame className="w-4 h-4 fill-current" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  14-Day Streak
                </div>
                <div className="text-[10px] text-slate-500 dark:text-gray-400">
                  Consistent focus logged
                </div>
              </div>
            </motion.div>

            {/* Floating Glass Pill 2: Pomodoro */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute bottom-6 right-4 z-20 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#02020a]/80 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-xl"
            >
              <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <Zap className="w-4 h-4 fill-current" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  25m Deep Work Active
                </div>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400">
                  Target: 4 sessions today
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ======================================================== */}
      {/* 2. STATS COUNTER SECTION                                 */}
      {/* ======================================================== */}
      <section
        ref={statsRef}
        className="relative z-10 py-12 border-y border-slate-200/80 dark:border-white/5 bg-white/80 dark:bg-white/[0.015] backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={
                    statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                  }
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group p-6 rounded-3xl bg-white dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-sm dark:shadow-none backdrop-blur-xl transition-all duration-300 hover:shadow-md dark:hover:bg-white/[0.04] overflow-hidden"
                >
                  <div
                    className={`absolute -right-6 -bottom-6 w-28 h-28 ${stat.glowColor} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}
                  />

                  <div className="relative z-10 flex items-start gap-4">
                    <div
                      className={`p-3.5 rounded-2xl ${stat.iconBg} ${stat.iconColor} border shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-baseline">
                        <AnimatedCounter
                          target={stat.target}
                          suffix={stat.suffix}
                          decimals={stat.decimals}
                        />
                      </div>
                      <div className="text-base font-bold text-slate-800 dark:text-gray-200 mt-1">
                        {stat.label}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-gray-400 mt-1 leading-relaxed">
                        {stat.sublabel}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. INTERACTIVE PRODUCT PREVIEW                           */}
      {/* ======================================================== */}
      <section
        id="preview"
        ref={previewRef}
        className="py-24 relative z-10 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={previewInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none backdrop-blur-md mb-3">
              <LayoutGrid className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                Real App Preview
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
              See Focus Path in action
            </h2>
            <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
              Explore real views from inside the workspace before you sign in.
            </p>
          </motion.div>

          {/* Preview Tabs */}
          <div
            role="tablist"
            aria-label="Product preview tabs"
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {previewTabs.map((tab, tabIdx) => {
              const Icon = tab.icon;
              const isActive = tab.id === activePreview;
              return (
                <button
                  key={tab.id}
                  id={`preview-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`preview-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActivePreview(tab.id)}
                  onKeyDown={(e) => {
                    let nextIdx: number | null = null;
                    if (e.key === "ArrowRight") nextIdx = (tabIdx + 1) % previewTabs.length;
                    else if (e.key === "ArrowLeft")
                      nextIdx = (tabIdx - 1 + previewTabs.length) % previewTabs.length;
                    else if (e.key === "Home") nextIdx = 0;
                    else if (e.key === "End") nextIdx = previewTabs.length - 1;
                    if (nextIdx !== null) {
                      e.preventDefault();
                      const nextTab = previewTabs[nextIdx];
                      setActivePreview(nextTab.id);
                      document.getElementById(`preview-tab-${nextTab.id}`)?.focus();
                    }
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent shadow-lg shadow-purple-500/25"
                      : "bg-white dark:bg-white/[0.03] text-slate-600 dark:text-gray-400 border-slate-200 dark:border-white/10 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.07]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Browser-style Preview Frame (dark frame fits dark app screenshots cleanly in both themes) */}
          <motion.div
            id={`preview-panel-${currentTab.id}`}
            role="tabpanel"
            aria-labelledby={`preview-tab-${currentTab.id}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 24 }}
            animate={previewInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 bg-[#070b14] shadow-2xl shadow-slate-300/60 dark:shadow-purple-950/30"
          >
            {/* Window Top Bar */}
            <div className="h-11 px-4 bg-[#0d1220] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-gray-400">
                Focus Path · {currentTab.route}
              </div>
              <div className="w-12" aria-hidden="true" />
            </div>

            {/* Screenshot Area */}
            <div className="p-3 sm:p-6 bg-gradient-to-b from-[#070b14] to-[#02040a]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-[#02020a]">
                    <Image
                      src={currentTab.src}
                      alt={currentTab.title}
                      width={currentTab.width}
                      height={currentTab.height}
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="w-auto max-w-full max-h-[560px] h-auto mx-auto object-contain"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {currentTab.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-2xl mx-auto">
                      {currentTab.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. FEATURE HIGHLIGHTS                                    */}
      {/* ======================================================== */}
      <section
        id="features"
        ref={featuresRef}
        className="border-t border-slate-200/80 dark:border-white/5 bg-white/70 dark:bg-white/[0.02] backdrop-blur-3xl py-24 relative z-10 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none backdrop-blur-md mb-3">
              <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                Feature Highlights
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Everything you need to stay on track
            </h2>
            <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
              Designed for students, developers, and professionals who demand the
              absolute best from their time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <EnhancedFeatureCard
              icon={<Clock className="w-7 h-7 text-amber-500 dark:text-amber-400" />}
              tag="Time Architecture"
              title="Smart Timetable"
              description="Log your daily activities, sleep schedule, and journal entries all in one unified daily timeline."
              bullets={[
                "Week, month, and long-term timeline views",
                "Built-in Pomodoro focus timer integration",
                "Daily journal reflections & activity logs",
              ]}
              delay={0.1}
              inView={featuresInView}
            />
            <EnhancedFeatureCard
              icon={<BarChart2 className="w-7 h-7 text-purple-600 dark:text-purple-400" />}
              tag="Deep Insights"
              title="Deep Analytics"
              description="Visualize your habits with contribution boards, velocity calculations, and estimated completion tracking."
              bullets={[
                "GitHub-style contribution heatmap (1M to 1Y)",
                "Daily coding & study activity charts",
                "Category time breakdown & focus metrics",
              ]}
              delay={0.2}
              inView={featuresInView}
            />
            <EnhancedFeatureCard
              icon={<CheckCircle className="w-7 h-7 text-blue-600 dark:text-blue-400" />}
              tag="Progress Systems"
              title="Goal & Course Tracking"
              description="Import courses, track video completions, and manage long-term goals with our intuitive progress systems."
              bullets={[
                "Video course episode checklist & search",
                "Target completion date estimations",
                "Daily streak tracking & flagged lecture notes",
              ]}
              delay={0.3}
              inView={featuresInView}
            />
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. HOW IT WORKS SECTION                                  */}
      {/* ======================================================== */}
      <section
        id="how-it-works"
        ref={stepsRef}
        className="py-28 relative z-10 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none backdrop-blur-md mb-3">
              <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                Simple 3-Step Flow
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              How Focus Path Works
            </h2>
            <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
              Transform everyday intentions into disciplined, measurable momentum
              in three straightforward steps.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute top-[34px] left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-purple-400/40 via-amber-400/50 to-emerald-400/40 dark:from-purple-500/30 dark:via-amber-500/40 dark:to-emerald-500/30 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 relative z-10">
              {steps.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 30 }}
                    animate={
                      stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                    }
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="relative mb-6">
                      <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white dark:bg-[#02020a] border-2 border-slate-200 dark:border-white/20 flex items-center justify-center font-extrabold text-xl shadow-lg dark:shadow-purple-900/30 group-hover:scale-110 group-hover:border-slate-300 dark:group-hover:border-white/50 transition-all duration-300 relative z-10">
                        <span
                          className={`bg-clip-text text-transparent bg-gradient-to-r ${item.color}`}
                        >
                          {item.step}
                        </span>
                      </div>
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-amber-500/20 blur-md -z-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <div
                      className={`w-full p-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 ${item.borderGlow} hover:shadow-md dark:hover:bg-white/[0.05] transition-all duration-300 backdrop-blur-xl flex flex-col items-center flex-1 shadow-sm`}
                    >
                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-4 border ${item.pillBg}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.subtitle}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. EARLY TESTER FEEDBACK                                 */}
      {/* ======================================================== */}
      <section
        ref={testimonialsRef}
        className="py-24 border-t border-slate-200/80 dark:border-white/5 bg-white/70 dark:bg-white/[0.015] backdrop-blur-xl relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={
              testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none backdrop-blur-md mb-3">
              <Star className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 fill-current" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                Early Tester Feedback
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Loved by Focused High-Achievers
            </h2>
            <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
              Feedback from early testers — developers, students, and designers —
              who tried Focus Path and shared their experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative p-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-purple-300 dark:hover:border-purple-500/30 hover:shadow-md dark:hover:bg-white/[0.05] transition-all duration-300 backdrop-blur-xl shadow-sm flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-amber-500 dark:text-amber-400 fill-current"
                        />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-slate-200 dark:text-white/10 group-hover:text-purple-400/40 transition-colors" />
                  </div>

                  <p className="text-slate-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-8 italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-full bg-gradient-to-tr ${item.avatarBg} text-white font-bold flex items-center justify-center text-sm shadow-md shrink-0 border border-white/20`}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-gray-400">
                        {item.role}
                      </div>
                    </div>
                  </div>

                  <span className="inline-block self-start sm:self-center text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 shrink-0">
                    {item.metric}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. FAQ SECTION                                           */}
      {/* ======================================================== */}
      <section
        id="faq"
        ref={faqRef}
        className="py-24 border-t border-slate-200/80 dark:border-white/5 relative z-10 scroll-mt-16"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none backdrop-blur-md mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                FAQ
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 dark:text-gray-400 text-base">
              Quick answers about pricing, privacy, and how Focus Path works.
            </p>
          </motion.div>

          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 overflow-hidden shadow-sm dark:shadow-none transition-colors"
                >
                  <button
                    id={`faq-trigger-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-purple-600 dark:text-purple-400" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${idx}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 dark:text-gray-400 leading-relaxed border-t border-slate-100 dark:border-white/5">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. FULL-WIDTH GRADIENT CTA SECTION                       */}
      {/* ======================================================== */}
      <section ref={ctaRef} className="pb-24 pt-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={
              ctaInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }
            }
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden border border-purple-200 dark:border-purple-500/30 bg-gradient-to-b from-purple-50 via-indigo-50/70 to-amber-50/60 dark:from-purple-900/30 dark:via-indigo-950/20 dark:to-[#02020a] p-10 sm:p-16 lg:p-20 text-center shadow-xl shadow-purple-100/80 dark:shadow-[0_0_100px_-20px_rgba(147,51,234,0.3)] backdrop-blur-2xl"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-10 w-72 h-72 bg-amber-300/25 dark:bg-amber-500/10 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-purple-200/80 dark:border-white/10 backdrop-blur-md mb-6 shadow-sm dark:shadow-none">
                <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-gray-300">
                  Unlock Your Maximum Potential
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-purple-900 to-indigo-800 dark:from-white dark:via-gray-100 dark:to-gray-400 tracking-tight leading-tight mb-6">
                Ready to take control of your time?
              </h2>

              <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join focused students, developers, and creators building disciplined,
                rewarding daily habits with Focus Path.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <Link
                  href="/login"
                  className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_12px_45px_-10px_rgba(124,58,237,0.55)] w-full sm:w-auto"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative">Start Your Journey Today</span>
                  <ArrowRight className="w-5 h-5 relative group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-medium text-slate-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Free forever. No credit card required.
                </span>
                <span className="hidden sm:inline text-slate-300 dark:text-gray-600">
                  •
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  Fast Google sign-in
                </span>
                <span className="hidden sm:inline text-slate-300 dark:text-gray-600">
                  •
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Export anytime (JSON/CSV)
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/**
 * EnhancedFeatureCard Component
 */
function EnhancedFeatureCard({
  icon,
  tag,
  title,
  description,
  bullets,
  delay,
  inView,
}: {
  icon: React.ReactNode;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  delay: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay }}
      className="p-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 hover:border-purple-300 dark:hover:border-purple-500/30 hover:shadow-md dark:hover:bg-white/[0.05] transition-all duration-300 group shadow-sm flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
            {icon}
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
            {tag}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors">
          {title}
        </h3>
        <p className="text-slate-600 dark:text-gray-400 leading-relaxed mb-6 text-sm sm:text-base">
          {description}
        </p>
      </div>

      <div className="pt-5 border-t border-slate-100 dark:border-white/5 space-y-2.5">
        {bullets.map((bullet, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-gray-400 group-hover:text-slate-800 dark:group-hover:text-gray-300 transition-colors"
          >
            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{bullet}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
