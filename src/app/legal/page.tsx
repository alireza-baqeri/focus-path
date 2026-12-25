import type { Metadata } from "next";
import Link from "next/link";
import { Shield, FileText, Cookie, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Legal",
  description:
    "Focus Path Privacy Policy, Terms of Service, and Cookie Policy.",
};

const lastUpdated = "December 2026";

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20 mb-4">
            Legal &amp; Trust
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            Legal Information
          </h1>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">
            Clear, plain-language policies describing how Focus Path handles your data, governs use of the service, and uses browser storage.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">
            Last updated: {lastUpdated}
          </p>

          {/* Section jump links */}
          <nav
            aria-label="Legal sections"
            className="flex flex-wrap gap-2.5 mt-8"
          >
            <a
              href="#privacy"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:border-purple-400/50 dark:hover:border-purple-500/40 transition-colors"
            >
              <Shield className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:border-purple-400/50 dark:hover:border-purple-500/40 transition-colors"
            >
              <FileText className="w-4 h-4 text-purple-500 dark:text-purple-400" />
              Terms of Service
            </a>
            <a
              href="#cookies"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:border-purple-400/50 dark:hover:border-purple-500/40 transition-colors"
            >
              <Cookie className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              Cookie Policy
            </a>
          </nav>
        </div>

        <div className="space-y-10">
          {/* ===================================================== */}
          {/* 1. PRIVACY POLICY                                     */}
          {/* ===================================================== */}
          <section
            id="privacy"
            className="scroll-mt-24 p-6 sm:p-10 rounded-3xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
              <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Privacy Policy
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Data minimization &amp; free-software principles
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  1. Our Commitment to Open &amp; Free Software
                </h3>
                <p>
                  Focus Path is guided by the principles of free and transparent software. Our goal is to continuously improve the reliability and usefulness of the platform while keeping it completely free to use. Your privacy and autonomy are foundational—we collect only the minimum information required for the service to function.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  2. Information We Collect
                </h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong className="text-gray-900 dark:text-white">Basic Account Identity:</strong> When you sign in with Google, we receive your basic profile information—specifically your name, verified email address, and profile picture—solely to create and identify your account. We do not receive or store your Google password.
                  </li>
                  <li>
                    <strong className="text-gray-900 dark:text-white">Workspace Data You Provide:</strong> Courses, sections, video progress, timetable logs, activity categories, goals, journal notes, and widget preferences (such as city, country, or quote category) that you choose to save inside Focus Path.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  3. How We Use Information &amp; Limited Visibility
                </h3>
                <p>
                  Your workspace data exists solely to deliver Focus Path&apos;s features back to you. From an operational standpoint, visibility is intentionally limited to high-level, aggregate metrics—such as the total number of registered users and overall platform usage hours—used strictly to understand performance, plan capacity, and improve the software. We do not access, read, or monitor your private entries as part of routine operations, and we never sell, rent, or trade your data or use it for targeted advertising.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  4. Account Security &amp; Official Communications
                </h3>
                <p>
                  Authentication is handled exclusively through Google Sign-In.{" "}
                  <strong className="text-gray-900 dark:text-white">
                    Focus Path will never contact you to ask for your password, sign-in verification codes, or sensitive account credentials.
                  </strong>{" "}
                  If you ever receive a message requesting such information on our behalf, disregard it immediately.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  5. Your Data Rights &amp; Control
                </h3>
                <p>
                  You remain in control of your information. You can export your workspace data at any time in JSON or CSV format from the Settings page. To request deletion of your account and associated data, or if you have privacy questions, you may reach out via the maintainer&apos;s public{" "}
                  <a
                    href="https://github.com/alireza-baqeri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 dark:text-purple-400 underline underline-offset-4 hover:opacity-80"
                  >
                    GitHub profile
                  </a>
                  .
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  6. Third-Party Services
                </h3>
                <p>
                  Focus Path integrates with Google for authentication and retrieves optional public information for dashboard widgets (such as weather forecasts, inspirational quotes, news headlines, and market summaries). Any information processed directly by those third-party providers is governed by their respective privacy policies.
                </p>
              </div>
            </div>
          </section>

          {/* ===================================================== */}
          {/* 2. TERMS OF SERVICE                                   */}
          {/* ===================================================== */}
          <section
            id="terms"
            className="scroll-mt-24 p-6 sm:p-10 rounded-3xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
              <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-600 dark:text-purple-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Terms of Service
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Fair, clear rules for using Focus Path
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  1. Acceptance of Terms
                </h3>
                <p>
                  By accessing or using Focus Path, you agree to be bound by these Terms of Service. If you do not agree to these terms, please refrain from using the service.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  2. Description of the Service
                </h3>
                <p>
                  Focus Path is a free personal productivity workspace offering daily timetable planning, activity logging, Pomodoro focus sessions, course and video progress tracking, goal tracking, analytics visualizations, customizable dashboard widgets, and data export tools.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  3. Accounts &amp; Responsibility
                </h3>
                <p>
                  Access to personalized workspace features requires signing in with a valid Google account. You are responsible for maintaining the security of your Google account and for all activity conducted under your session in Focus Path.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  4. Acceptable Use
                </h3>
                <p className="mb-1.5">
                  You agree to use Focus Path lawfully and respectfully. You may not:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Attempt to interfere with, disrupt, overload, or impair the availability of the service.</li>
                  <li>Attempt to gain unauthorized access to other users&apos; accounts or workspaces.</li>
                  <li>Use automated scraping, abuse, or unlawful activity through the platform.</li>
                  <li>Store or transmit unlawful, abusive, or harmful content through the service.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  5. Your Content &amp; Ownership
                </h3>
                <p>
                  You retain full ownership of all content and productivity records you create in Focus Path—including course structures, logs, goals, and journal reflections. You grant Focus Path only the limited permission necessary to store, process, and display that content back to you so the application can operate. You may export your records at any time from your account settings.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  6. Free Service, Updates &amp; Continuity
                </h3>
                <p>
                  Focus Path is provided free of charge on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We are committed to maintaining, refining, and evolving the platform over the long term. Features may be updated, improved, or occasionally retired as the product grows, and we aim to preserve data continuity and provide reasonable notice prior to major changes whenever practical.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  7. Informational Widgets &amp; External Content
                </h3>
                <p>
                  Dashboard widgets displaying news, weather, quotes, or market information are provided for convenience and general informational purposes only. They do not constitute financial, medical, legal, or professional advice.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  8. Limitation of Liability
                </h3>
                <p>
                  To the maximum extent permitted by applicable law, Focus Path and its maintainer shall not be liable for any indirect, incidental, special, or consequential damages, or for any loss of data, productivity, or profits arising out of your use of—or inability to use—the service. We recommend periodically using the built-in export tool to keep personal backups of important records.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  9. Changes to These Terms &amp; Contact
                </h3>
                <p>
                  We may revise these terms from time to time to reflect improvements or legal requirements. Updates will be posted on this page with a revised &ldquo;Last updated&rdquo; date. Continued use of Focus Path after updates take effect constitutes acceptance of the revised terms. Questions may be directed through the maintainer&apos;s public{" "}
                  <a
                    href="https://github.com/alireza-baqeri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 dark:text-purple-400 underline underline-offset-4 hover:opacity-80"
                  >
                    GitHub profile
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* ===================================================== */}
          {/* 3. COOKIE POLICY                                      */}
          {/* ===================================================== */}
          <section
            id="cookies"
            className="scroll-mt-24 p-6 sm:p-10 rounded-3xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
              <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-600 dark:text-amber-400">
                <Cookie className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Cookie Policy
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  No advertising cookies, no cross-site tracking
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                Focus Path does <strong className="text-gray-900 dark:text-white">not</strong> use advertising cookies, marketing pixels, or third-party tracking cookies. We do not track your browsing across other websites and do not profile you for ads.
              </p>
              <p>
                The only browser storage used by Focus Path is strictly necessary for the application to work:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-gray-900 dark:text-white">Essential Session Storage:</strong> Temporary authentication cookies used strictly to complete Google Sign-In and keep you securely signed in between page visits.
                </li>
                <li>
                  <strong className="text-gray-900 dark:text-white">Local Interface Preferences:</strong> Basic browser preferences (such as your chosen light or dark theme) stored locally on your device so the interface behaves the way you expect.
                </li>
              </ul>
              <p>
                Because no optional tracking or advertising cookies are placed, Focus Path does not display an intrusive cookie consent banner. You can clear cookies and local browser storage at any time from your browser settings (doing so will simply sign you out and reset local theme preferences).
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
