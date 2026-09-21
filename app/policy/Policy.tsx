/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiShield, FiLock, FiFileText, FiBookOpen, FiCpu, FiUserCheck } from "react-icons/fi";

type Props = {};

const Policy: React.FC<Props> = () => {
  return (
    <section className="w-full bg-white text-black font-sans pt-[72px] sm:pt-[96px] min-[768px]:pt-24 pb-8 sm:pb-20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* MASSIVE EDITORIAL HEADER */}
        <div className="space-y-1 sm:space-y-2 mb-2.5 sm:mb-7">
          <h1 className="text-lg min-[360px]:text-xl min-[400px]:text-2xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-black tracking-tight uppercase leading-none whitespace-nowrap sm:whitespace-normal">
            PRIVACY <span className="text-brand-sage relative inline-block">POLICY<span className="absolute -bottom-1 left-0 right-0 h-1 sm:h-2 bg-brand-sage/20 rounded-full" /></span>
          </h1>
        </div>

        {/* THIN HORIZONTAL DIVIDER */}
        <div className="w-full border-t border-gray-200/90 mb-3.5 sm:mb-10" />

        {/* 2-COLUMN MAIN EDITORIAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start">
          
          {/* LEFT SIDEBAR (3 cols): Interactive Pill Button & Quick Compliance Badges */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-6">
            <div className="space-y-3">
              <Link
                href="/policy"
                className="bg-brand-sage hover:bg-black text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider px-4 py-2 sm:px-6 sm:py-3 rounded-full inline-flex items-center gap-1.5 sm:gap-2 transition-all duration-300 shadow-2xs hover:shadow-md cursor-pointer active:scale-95"
              >
                <span>TERMS OF USE</span>
                <FiArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </Link>
            </div>

            {/* LMS Portal Compliance Badges */}
            <div className="hidden lg:block space-y-2.5 pt-2">
              <div className="bg-cream/40 border border-black/5 rounded-2xl p-3 flex items-center gap-2.5">
                <FiShield className="w-4 h-4 text-brand-sage shrink-0" />
                <span className="text-xs font-bold text-black">100% Student Data Protection</span>
              </div>
              <div className="bg-cream/40 border border-black/5 rounded-2xl p-3 flex items-center gap-2.5">
                <FiLock className="w-4 h-4 text-brand-sage shrink-0" />
                <span className="text-xs font-bold text-black">256-Bit SSL Encrypted Checkout</span>
              </div>
              <div className="bg-cream/40 border border-black/5 rounded-2xl p-3 flex items-center gap-2.5">
                <FiBookOpen className="w-4 h-4 text-brand-sage shrink-0" />
                <span className="text-xs font-bold text-black">Verified Certificate Security</span>
              </div>
              <div className="bg-cream/40 border border-black/5 rounded-2xl p-3 flex items-center gap-2.5">
                <FiCpu className="w-4 h-4 text-brand-sage shrink-0" />
                <span className="text-xs font-bold text-black">NexGenie AI Privacy Shield</span>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT SECTION (9 cols): Main Statement & Consent Grid */}
          <div className="lg:col-span-9 space-y-5 sm:space-y-10 border-t lg:border-t-0 lg:border-l border-gray-200/90 pt-4 lg:pt-0 lg:pl-8 md:lg:pl-10">
            
            {/* Greeting & Primary Policy Statement */}
            <div id="privacy" className="space-y-1.5 sm:space-y-3.5 max-w-4xl bg-cream/30 border-l-3 sm:border-l-4 border-brand-sage p-3 sm:p-7 rounded-r-xl sm:rounded-r-3xl relative overflow-hidden scroll-mt-24">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] min-[380px]:text-[9px] sm:text-xs font-bold text-slate-custom tracking-widest uppercase">
                <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full bg-brand-sage animate-pulse" />
                <span>LEARNNEXUS LMS PLATFORM GOVERNANCE</span>
              </div>
              <h2 className="text-[11px] min-[380px]:text-[12px] sm:text-2xl md:text-3xl lg:text-[2.15rem] font-medium sm:font-semibold text-black tracking-normal sm:tracking-tight leading-normal sm:leading-tight">
                This Data Collection and Processing Policy, or Privacy Policy (hereafter referred to as the &ldquo;<span className="text-brand-sage font-bold sm:font-extrabold">Policy</span>&rdquo;) explains how LearnNexus collects, utilizes, safeguards, and manages Your personal learning records, course progress, account credentials, and platform activity when you access our Learning Management System (LMS) portal.
              </h2>
            </div>

            {/* THIN HORIZONTAL DIVIDER */}
            <div className="w-full border-t border-gray-200/90" />

            {/* 2-COLUMN LEGAL CONSENT PARAGRAPH GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-10 text-[11px] sm:text-sm text-slate-custom font-medium leading-relaxed">
              
              {/* Left Consent Paragraph */}
              <div className="space-y-2.5 sm:space-y-3.5 bg-white border-l-2 border-brand-sage/40 pl-3 sm:pl-4">
                <p>
                  You hereby consent to the Processing of Your Personal Data and confirm that You have been informed of the procedure, purpose, and terms of data handling for enrolled courses, assignment submissions, video playback metrics, AI study interactions, and verified certification issuance in accordance with global data protection standards, GDPR, and CCPA.
                </p>
                <p>
                  By creating an account on the LearnNexus LMS portal, You agree to Our Privacy Policy and grant the platform permission to process Your learning activity, track milestone achievements, and recommend personalized skill roadmaps.
                </p>
              </div>

              {/* Right Consent Paragraph */}
              <div className="space-y-2.5 sm:space-y-3.5 bg-white border-l-2 border-brand-sage/40 pl-3 sm:pl-4">
                <p>
                  By continuing to use our LMS portal, You acknowledge that You have the legal capacity to consent to this Policy and to the Processing of Your Learning Data. Instructors and learners retain intellectual property rights to submitted original project code.
                </p>
                <p>
                  LearnNexus reserves the right to update platform policies as new LMS features, AI tutoring models, or security protocols evolve. We will notify You of material changes by updating the timestamp on this page and sending email notifications to registered active learners.
                </p>
              </div>

            </div>

            {/* THIN HORIZONTAL DIVIDER */}
            <div className="w-full border-t border-gray-200/90" />

            {/* DETAILED LMS PLATFORM CLAUSES GRID */}
            <div id="terms" className="space-y-4 sm:space-y-6 pt-1 scroll-mt-24">
              <div className="flex items-center justify-between">
                <h3 className="text-xs sm:text-lg font-extrabold text-black uppercase tracking-tight">
                  LMS Portal Processing Terms & Governance
                </h3>
                <span className="text-[9px] sm:text-[10px] font-bold text-brand-sage bg-brand-sage/10 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full uppercase">
                  Verified LMS Security
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                
                {/* Clause 1 */}
                <div className="bg-cream/40 border border-black/5 rounded-2xl sm:rounded-3xl p-3.5 min-[400px]:p-4 sm:p-6 space-y-2 sm:space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-black text-brand-sage tracking-widest shrink-0">01</span>
                      <h4 className="text-xs min-[400px]:text-sm sm:text-base font-extrabold text-black">
                        Student Identity & Account Data
                      </h4>
                    </div>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-brand-sage/10 flex items-center justify-center shrink-0">
                      <FiUserCheck className="text-brand-sage w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <p className="text-[10px] min-[400px]:text-[11px] sm:text-xs text-slate-custom font-medium leading-normal sm:leading-relaxed pt-0.5">
                    We collect your full name, email, password hash, profile avatar, and purchase history to create your student account and generate authenticated course certificates.
                  </p>
                </div>

                {/* Clause 2 */}
                <div className="bg-cream/40 border border-black/5 rounded-2xl sm:rounded-3xl p-3.5 min-[400px]:p-4 sm:p-6 space-y-2 sm:space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-black text-brand-sage tracking-widest shrink-0">02</span>
                      <h4 className="text-xs min-[400px]:text-sm sm:text-base font-extrabold text-black">
                        Course Telemetry & Analytics
                      </h4>
                    </div>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-brand-sage/10 flex items-center justify-center shrink-0">
                      <FiBookOpen className="text-brand-sage w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <p className="text-[10px] min-[400px]:text-[11px] sm:text-xs text-slate-custom font-medium leading-normal sm:leading-relaxed pt-0.5">
                    We monitor video watch times, quiz attempts, assignment submissions, and progress milestones to calculate course completion rates and issue verified credentials.
                  </p>
                </div>

                {/* Clause 3 */}
                <div className="bg-cream/40 border border-black/5 rounded-2xl sm:rounded-3xl p-3.5 min-[400px]:p-4 sm:p-6 space-y-2 sm:space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-black text-brand-sage tracking-widest shrink-0">03</span>
                      <h4 className="text-xs min-[400px]:text-sm sm:text-base font-extrabold text-black">
                        NexGenie AI Assistance Privacy
                      </h4>
                    </div>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-brand-sage/10 flex items-center justify-center shrink-0">
                      <FiCpu className="text-brand-sage w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <p className="text-[10px] min-[400px]:text-[11px] sm:text-xs text-slate-custom font-medium leading-normal sm:leading-relaxed pt-0.5">
                    Queries submitted to the NexGenie AI study assistant are processed securely to provide real-time code debugging and personalized course recommendations without third-party exposure.
                  </p>
                </div>

                {/* Clause 4 */}
                <div className="bg-cream/40 border border-black/5 rounded-2xl sm:rounded-3xl p-3.5 min-[400px]:p-4 sm:p-6 space-y-2 sm:space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-black text-brand-sage tracking-widest shrink-0">04</span>
                      <h4 className="text-xs min-[400px]:text-sm sm:text-base font-extrabold text-black">
                        Encrypted Billing & Transactions
                      </h4>
                    </div>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-brand-sage/10 flex items-center justify-center shrink-0">
                      <FiLock className="text-brand-sage w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <p className="text-[10px] min-[400px]:text-[11px] sm:text-xs text-slate-custom font-medium leading-normal sm:leading-relaxed pt-0.5">
                    All payment transactions, course purchases, and subscription renewals are guarded by 256-bit SSL encryption via PCI-DSS compliant Stripe/Razorpay payment gateways.
                  </p>
                </div>

                {/* Clause 5 */}
                <div className="bg-cream/40 border border-black/5 rounded-2xl sm:rounded-3xl p-3.5 min-[400px]:p-4 sm:p-6 space-y-2 sm:space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-black text-brand-sage tracking-widest shrink-0">05</span>
                      <h4 className="text-xs min-[400px]:text-sm sm:text-base font-extrabold text-black">
                        Community Discussion & Q&A
                      </h4>
                    </div>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-brand-sage/10 flex items-center justify-center shrink-0">
                      <FiFileText className="text-brand-sage w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <p className="text-[10px] min-[400px]:text-[11px] sm:text-xs text-slate-custom font-medium leading-normal sm:leading-relaxed pt-0.5">
                    Comments, instructor Q&A threads, and student forum discussions are publicly visible to enrolled peers to foster a collaborative learning community.
                  </p>
                </div>

                {/* Clause 6 */}
                <div className="bg-cream/40 border border-black/5 rounded-2xl sm:rounded-3xl p-3.5 min-[400px]:p-4 sm:p-6 space-y-2 sm:space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-black text-brand-sage tracking-widest shrink-0">06</span>
                      <h4 className="text-xs min-[400px]:text-sm sm:text-base font-extrabold text-black">
                        Student Data Erasure & Export
                      </h4>
                    </div>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-brand-sage/10 flex items-center justify-center shrink-0">
                      <FiCheckCircle className="text-brand-sage w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <p className="text-[10px] min-[400px]:text-[11px] sm:text-xs text-slate-custom font-medium leading-normal sm:leading-relaxed pt-0.5">
                    Learners retain 100% data ownership with direct options in profile settings to download learning transcripts or request permanent account and data deletion.
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Policy;
