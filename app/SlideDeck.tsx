"use client";

import { useState } from "react";

const slides = [
  // SLIDE 0: Title
  {
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-16 py-16">
        <div className="text-sm tracking-widest text-blue-400 uppercase mb-6">1760 Strategic AI × TEC+ Consulting</div>
        <h1 className="text-5xl font-bold text-white mb-4 leading-tight">Outbound Campaign<br/>Implementation Plan</h1>
        <div className="w-24 h-1 bg-blue-500 rounded mb-6"></div>
        <p className="text-gray-400 text-lg">February 20, 2026</p>
        <p className="text-gray-500 text-sm mt-2">Confidential — For Discussion</p>
      </div>
    ),
  },
  // SLIDE 1: What We're Building
  {
    content: (
      <div className="flex flex-col h-full px-14 pt-14 pb-8">
        <div className="text-xs tracking-widest text-blue-400 uppercase mb-2">Overview</div>
        <h2 className="text-3xl font-bold text-white mb-8">What We&apos;re Building</h2>
        <div className="grid grid-cols-2 gap-6 flex-1">
          <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6">
            <div className="text-blue-400 text-sm font-semibold uppercase tracking-wide mb-3">Campaign A</div>
            <h3 className="text-xl font-bold text-white mb-3">Gaming AI Governance</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>300–400 contacts</p>
              <p>MGA, GBGA, AGCC, US-licensed operators</p>
              <p>200–2,000 employees</p>
              <p>CCO, Head of Legal, CPO, DPO targets</p>
            </div>
          </div>
          <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6">
            <div className="text-emerald-400 text-sm font-semibold uppercase tracking-wide mb-3">Campaign B</div>
            <h3 className="text-xl font-bold text-white mb-3">Mining AI Governance</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>200–300 contacts</p>
              <p>FTSE 250/350 mining, London HQ</p>
              <p>500+ employees, multi-jurisdiction ops</p>
              <p>General Counsel, ESG Director, CISO targets</p>
            </div>
          </div>
        </div>
        <div className="mt-6 mb-4 bg-gray-800/40 border border-gray-700 rounded-lg p-4 flex items-center gap-4">
          <div className="text-2xl font-bold text-white">10</div>
          <div className="text-sm text-gray-300">Qualified discovery calls within <span className="text-white font-semibold">90 days of launch</span> — ICP match, decision-maker, cold-sourced, confirmed attendance</div>
        </div>
      </div>
    ),
  },
  // SLIDE 2: Positioning
  {
    content: (
      <div className="flex flex-col h-full px-14 pt-14 pb-8">
        <div className="text-xs tracking-widest text-blue-400 uppercase mb-2">Strategy</div>
        <h2 className="text-3xl font-bold text-white mb-8">How We Show Up</h2>
        <div className="space-y-5 flex-1">
          <div className="flex gap-4 items-start">
            <div className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full mt-1 whitespace-nowrap">LEADS</div>
            <div>
              <h3 className="text-lg font-semibold text-white">AI Governance Pioneer</h3>
              <p className="text-gray-400 text-sm mt-1">Every email opens with AI governance as the door. Topical, differentiated, natural cross-sell into broader privacy work.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-gray-600 text-white text-xs font-bold px-3 py-1 rounded-full mt-1 whitespace-nowrap">SUPPORTS</div>
            <div>
              <h3 className="text-lg font-semibold text-white">The Insider</h3>
              <p className="text-gray-400 text-sm mt-1">Evoke plc and Gamprotect credibility validates the brand. Referenced as proof, not as the hook.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-gray-600 text-white text-xs font-bold px-3 py-1 rounded-full mt-1 whitespace-nowrap">SUPPORTS</div>
            <div>
              <h3 className="text-lg font-semibold text-white">Speed &amp; Pragmatism</h3>
              <p className="text-gray-400 text-sm mt-1">Decisions in days, not weeks. Differentiates from law firms and Big 4 within the sequence.</p>
            </div>
          </div>
          <div className="w-full h-px bg-gray-700 my-2"></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-950/40 border border-red-900/50 rounded-lg p-4">
              <div className="text-red-400 text-xs font-semibold uppercase mb-2">What We&apos;re Not Doing</div>
              <p className="text-gray-300 text-sm">No fear messaging. No fine references. No &ldquo;you&apos;ll get fined if you don&apos;t act.&rdquo; Regulatory context is backdrop only.</p>
            </div>
            <div className="bg-gray-800/40 border border-gray-700 rounded-lg p-4">
              <div className="text-gray-400 text-xs font-semibold uppercase mb-2">Voice</div>
              <p className="text-gray-300 text-sm">Direct. Dry. Confident without being loud. Practitioner-to-practitioner. Subtle humour where it fits naturally.</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 3: Sequence Architecture
  {
    content: (
      <div className="flex flex-col h-full px-14 pt-14 pb-8">
        <div className="text-xs tracking-widest text-blue-400 uppercase mb-2">Sequences</div>
        <h2 className="text-3xl font-bold text-white mb-6">4-Touch Email Structure</h2>
        <div className="flex-1 space-y-4">
          {[
            { day: "Day 1", label: "Email 1", color: "blue", desc: "Specific observation about AI governance gap at target. No CTA.", rule: "Earn the right first." },
            { day: "Day 4", label: "Email 2", color: "blue", desc: "Proof point — Gamprotect (Gaming) / Multi-jurisdiction regulatory (Mining). Soft ask.", rule: "Worth a conversation?" },
            { day: "Day 10", label: "Email 3", color: "emerald", desc: "Direct question. Booking link included. AI governance checklist offered as optional resource.", rule: "First and only booking link." },
            { day: "Day 17", label: "Email 4", color: "gray", desc: "Clean close. Leave door open. Website link. No pressure.", rule: "Graceful exit." },
          ].map((e, i) => (
            <div key={i} className="flex items-stretch gap-4">
              <div className="flex flex-col items-center w-16 flex-shrink-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${e.color === "emerald" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" : e.color === "blue" ? "bg-blue-500/20 text-blue-400 border border-blue-500/40" : "bg-gray-700 text-gray-400 border border-gray-600"}`}>
                  {i + 1}
                </div>
                {i < 3 && <div className="w-px flex-1 bg-gray-700 mt-1"></div>}
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-white font-semibold text-sm">{e.label}</span>
                  <span className="text-gray-500 text-xs">{e.day}</span>
                  <span className="ml-auto text-xs text-gray-500 italic">{e.rule}</span>
                </div>
                <p className="text-gray-400 text-sm">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 mb-4 bg-amber-950/30 border border-amber-800/40 rounded-lg p-3 flex items-center gap-3">
          <span className="text-amber-400 text-lg">⚠</span>
          <p className="text-sm text-gray-300">Sent from a <span className="text-white font-semibold">named TEC+ team member</span> referencing Joe — not from Joe directly. Identity and sender names to be confirmed today.</p>
        </div>
      </div>
    ),
  },
  // SLIDE 4: Infrastructure
  {
    content: (
      <div className="flex flex-col h-full px-14 pt-14 pb-8">
        <div className="text-xs tracking-widest text-blue-400 uppercase mb-2">Technical</div>
        <h2 className="text-3xl font-bold text-white mb-6">Sending Infrastructure</h2>
        <div className="grid grid-cols-2 gap-5 flex-1">
          <div className="space-y-4">
            <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
              <div className="text-sm font-semibold text-white mb-3">Domain Setup</div>
              <div className="space-y-2 text-sm text-gray-300">
                <p>2 dedicated .co.uk sending domains</p>
                <p>Separate domain per campaign</p>
                <p>SPF, DKIM, DMARC authentication</p>
                <p className="text-gray-500 italic text-xs mt-2">Domain options to confirm today →</p>
              </div>
            </div>
            <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
              <div className="text-sm font-semibold text-white mb-3">Inboxes</div>
              <div className="space-y-2 text-sm text-gray-300">
                <p>6 inboxes total (3 per domain)</p>
                <p>Google Workspace Business Starter</p>
                <p>Each inbox = distinct sender persona</p>
                <p>Rotate sending across inboxes</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
              <div className="text-sm font-semibold text-white mb-3">Warm-Up</div>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Minimum 2 weeks, 3 preferred</p>
                <p>Automated via Instantly</p>
                <p>Daily monitoring during warm-up</p>
                <p className="text-amber-400 text-xs font-semibold mt-2">No live sending until warm-up is complete. Non-negotiable.</p>
              </div>
            </div>
            <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
              <div className="text-sm font-semibold text-white mb-3">Tech Stack</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Lead sourcing</span><span className="text-gray-200">Apollo</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Cold email</span><span className="text-gray-200">Instantly</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Booking</span><span className="text-gray-200">Microsoft Bookings</span></div>
                <div className="flex justify-between"><span className="text-gray-400">DNS</span><span className="text-gray-200">Cloudflare</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Verification</span><span className="text-gray-200">MillionVerifier</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 mb-4 text-xs text-gray-500 text-center">All infrastructure owned by 1760 during build → transferred to TEC+ at project close</div>
      </div>
    ),
  },
  // SLIDE 5: Timeline
  {
    content: (
      <div className="flex flex-col h-full px-14 pt-14 pb-8">
        <div className="text-xs tracking-widest text-blue-400 uppercase mb-2">Execution</div>
        <h2 className="text-3xl font-bold text-white mb-6">Timeline to Launch</h2>
        <div className="flex-1 space-y-3">
          {[
            { phase: "Week 1", dates: "Feb 20–28", title: "Infrastructure + List Build", color: "blue", items: ["Purchase domains, configure DNS, create 6 inboxes", "Start warm-up on all inboxes", "Build Apollo contact lists (Gaming + Mining)", "Harry drafts all 8 email templates", "Joe approves domains, sender names, footer wording, and provides Bookings link"] },
            { phase: "Weeks 2–3", dates: "Mar 1–14", title: "Warm-Up + Finalization", color: "amber", items: ["Daily warm-up monitoring across all inboxes", "Joe reviews and approves final sequences (deadline: Mar 7)", "Contact lists verified, cleaned, loaded into Instantly", "A/B test variants prepared for Email 1"] },
            { phase: "Week 4", dates: "~Mar 16", title: "Campaign Launch", color: "emerald", items: ["Both campaigns go live simultaneously", "90-day KPI clock starts", "Daily monitoring first 5 days — bounce/spam checks", "First performance report to Joe end of week"] },
            { phase: "Weeks 5–12", dates: "Mar–Jun", title: "Optimize → Scale → Handoff", color: "purple", items: ["Weekly performance reports and sequence optimization", "Financial Services campaign build (Month 2 if needed)", "SOPs, training, and full system handoff to Joe"] },
          ].map((p, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="w-28 flex-shrink-0 pt-1">
                <div className={`text-xs font-bold uppercase tracking-wide ${p.color === "blue" ? "text-blue-400" : p.color === "amber" ? "text-amber-400" : p.color === "emerald" ? "text-emerald-400" : "text-purple-400"}`}>{p.phase}</div>
                <div className="text-xs text-gray-500 mt-0.5">{p.dates}</div>
              </div>
              <div className={`flex-1 rounded-lg p-4 ${p.color === "emerald" ? "bg-emerald-950/30 border border-emerald-800/40" : "bg-gray-800/40 border border-gray-700"}`}>
                <div className="text-sm font-semibold text-white mb-2">{p.title}</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {p.items.map((item, j) => (
                    <p key={j} className="text-xs text-gray-400">• {item}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 6: Compliance
  {
    content: (
      <div className="flex flex-col h-full px-14 pt-14 pb-8">
        <div className="text-xs tracking-widest text-blue-400 uppercase mb-2">Compliance</div>
        <h2 className="text-3xl font-bold text-white mb-3">Built In From Day 1</h2>
        <p className="text-gray-400 text-sm mb-6">Every compliance requirement is addressed in the infrastructure — not bolted on after launch.</p>
        <div className="grid grid-cols-2 gap-5 flex-1">
          <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
            <div className="text-sm font-semibold text-blue-400 mb-3">PECR (Regulation 22A)</div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Corporate subscribers only — personal emails excluded from all lists</p>
              <p>TEC+ identity clearly stated in every email</p>
              <p>Valid business address in every footer</p>
              <p>One-click unsubscribe in every email</p>
              <p>Opt-outs honoured immediately and permanently</p>
            </div>
          </div>
          <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
            <div className="text-sm font-semibold text-emerald-400 mb-3">UK GDPR (Article 6(1)(f))</div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Legitimate Interest Assessment drafted — ready for your review and sign-off</p>
              <p>Data sourced from Apollo (publicly available professional data)</p>
              <p>Non-responding contacts purged after 12 months</p>
              <p>Data subjects can request access, correction, or deletion</p>
            </div>
          </div>
          <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
            <div className="text-sm font-semibold text-amber-400 mb-3">AI Transparency</div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Disclosure footer on every outbound email</p>
              <p>Draft wording: <span className="italic text-gray-400">&ldquo;This message was sent with AI assistance on behalf of TEC+ Consulting.&rdquo;</span></p>
              <p className="text-white font-semibold">Your approval on final wording needed today.</p>
            </div>
          </div>
          <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5">
            <div className="text-sm font-semibold text-gray-300 mb-3">Suppression &amp; Exclusions</div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Gaming exclusions loaded (15 operators)</p>
              <p>Mining exclusions loaded (3 companies)</p>
              <p>Master suppression list active cross-campaign</p>
              <p>All opt-outs, bounces, wrong-person replies suppressed permanently</p>
            </div>
          </div>
        </div>
        <div className="mt-4 mb-3 text-xs text-gray-500 text-center">Privacy policy check: TEC+ website must include a section covering outbound marketing, third-party data sourcing (Apollo), legitimate interest basis, retention periods, and opt-out rights — required before first send</div>
      </div>
    ),
  },
  // SLIDE 7: What We Need From You
  {
    content: (
      <div className="flex flex-col h-full px-14 pt-14 pb-8">
        <div className="text-xs tracking-widest text-blue-400 uppercase mb-2">Action Items</div>
        <h2 className="text-3xl font-bold text-white mb-6">What We Need From You</h2>
        <div className="grid grid-cols-2 gap-5 flex-1">
          <div>
            <div className="text-sm font-semibold text-red-400 uppercase tracking-wide mb-3">Blocking — This Week</div>
            <div className="space-y-3">
              {[
                "Subdomain preference (choose or suggest .co.uk options)",
                "Approve sender names for AI SDR personas",
                "AI transparency footer — approve wording",
                "Microsoft Bookings link URL for Email 3 CTA",
                "Review and sign LIA document",
                "Privacy policy check — must include outbound marketing, Apollo data sourcing, and legitimate interest basis before first send",
              ].map((item, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="w-5 h-5 rounded border border-gray-600 flex-shrink-0 mt-0.5"></div>
                  <p className="text-sm text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-amber-400 uppercase tracking-wide mb-3">Needed by Mar 7</div>
            <div className="space-y-3">
              {[
                "Review and approve email sequence drafts (Harry will send by Feb 28)",
                "Provide AI governance checklist (PDF or link) for lead magnet",
                "Brand assets — logo, colour reference for email signature",
              ].map((item, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="w-5 h-5 rounded border border-gray-600 flex-shrink-0 mt-0.5"></div>
                  <p className="text-sm text-gray-300">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Already Done</div>
              <div className="space-y-3">
                {[
                  "Gaming exclusions list (received Feb 16)",
                  "Mining exclusions confirmed",
                  "Positioning and ICP validated",
                  "Sequence structure approved",
                ].map((item, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <div className="w-5 h-5 rounded bg-emerald-500/20 border border-emerald-500/40 flex-shrink-0 mt-0.5 flex items-center justify-center text-emerald-400 text-xs">✓</div>
                    <p className="text-sm text-gray-500">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 8: What Happens Next
  {
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-16 py-16">
        <h2 className="text-3xl font-bold text-white mb-8">What Happens Next</h2>
        <div className="w-full max-w-2xl space-y-5">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold text-lg flex-shrink-0">1</div>
            <div className="text-left">
              <div className="text-white font-semibold">Today — Sign off and handover</div>
              <div className="text-gray-400 text-sm">Approve direction. Provide access items. Confirm domains and sender names.</div>
            </div>
          </div>
          <div className="w-px h-4 bg-gray-700 ml-7"></div>
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold text-lg flex-shrink-0">2</div>
            <div className="text-left">
              <div className="text-white font-semibold">This week — Infrastructure goes up</div>
              <div className="text-gray-400 text-sm">Domains purchased. DNS configured. Inboxes created. Warm-up starts. Contact lists built.</div>
            </div>
          </div>
          <div className="w-px h-4 bg-gray-700 ml-7"></div>
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-lg flex-shrink-0">3</div>
            <div className="text-left">
              <div className="text-white font-semibold">By Feb 28 — Sequences in your inbox</div>
              <div className="text-gray-400 text-sm">Harry delivers draft copy for both campaigns. Your feedback drives final versions.</div>
            </div>
          </div>
          <div className="w-px h-4 bg-gray-700 ml-7"></div>
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-lg flex-shrink-0">4</div>
            <div className="text-left">
              <div className="text-white font-semibold">By Mar 7 — You approve final sequences</div>
              <div className="text-gray-400 text-sm">Loaded into Instantly while inboxes finish warming. Everything staged for launch.</div>
            </div>
          </div>
          <div className="w-px h-4 bg-gray-700 ml-7"></div>
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-lg flex-shrink-0">5</div>
            <div className="text-left">
              <div className="text-white font-semibold">~Mar 16 — Campaigns go live</div>
              <div className="text-gray-400 text-sm">Both campaigns launch. 90-day clock starts. Weekly reporting begins.</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

export default function SlideDeck() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;
  const goNext = () => setCurrent((p) => Math.min(p + 1, total - 1));
  const goPrev = () => setCurrent((p) => Math.max(p - 1, 0));

  return (
    <div
      className="bg-gray-950 min-h-screen flex flex-col"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      <div className="flex-1 flex items-center justify-center p-4">
        <div
          className="w-full max-w-5xl bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 overflow-hidden"
          style={{ minHeight: "720px" }}
        >
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-auto flex flex-col">
              {slides[current].content}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-4 pb-6 px-4">
        <button
          onClick={goPrev}
          disabled={current === 0}
          className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 text-sm font-medium border border-gray-700 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ← Previous
        </button>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === current
                  ? "bg-blue-500 scale-125"
                  : "bg-gray-700 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>
        <span className="text-gray-500 text-xs w-16 text-center">
          {current + 1} / {total}
        </span>
        <button
          onClick={goNext}
          disabled={current === total - 1}
          className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 text-sm font-medium border border-gray-700 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
