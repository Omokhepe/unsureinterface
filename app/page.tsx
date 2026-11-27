
"use client";

import { useState } from "react";

const checks = [
    {
        title: "Figure received",
        description: "The source submitted ₦12.4M.",
        status: "complete",
        date: "Information received",
    },
    {
        title: "Evidence reviewed",
        description: "Supporting financial records have not been examined.",
        status: "pending",
        date: "Awaiting documentation",
    },
    {
        title: "Independent confirmation",
        description: "The amount has not been reconciled against an authoritative record.",
        status: "locked",
        date: "Not started",
    },
];

function Icon({
                  name,
                  className = "h-5 w-5",
              }: {
    name: "info" | "check" | "clock" | "shield" | "arrow" | "file";
    className?: string;
}) {
    const paths = {
        info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
        check: <path d="m5 12 4 4L19 6" />,
        clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
        shield: <><path d="M12 3 4 6v5c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
        arrow: <path d="m9 18 6-6-6-6" />,
        file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></>,
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    );
}

export default function UncertaintyDashboard() {
    const [expanded, setExpanded] = useState(false);

    return (
        <main className="min-h-screen bg-[#080E18] px-4 py-8 sm:px-8 sm:py-12 text-white">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 3v18h18M7 14l4-4 4 3 6-7" />
                            </svg>
                        </div>
                        {/*<div>*/}
                        {/*    <p className="font-bold tracking-[0.12em] text-sm">NORTHSTAR</p>*/}
                        {/*    <p className="text-[10px] tracking-[0.2em] text-slate-500">DATA INTELLIGENCE</p>*/}
                        {/*</div>*/}
                    </div>

          {/*          <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-blue-300">*/}
          {/*  INTERACTIVE DEMO*/}
          {/*</span>*/}
                </header>

                {/* Page introduction */}
                <section className="py-9">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                        Financial overview / Revenue
                    </p>
                    <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                        Revenue intelligence
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                        Understand the reported figures, their verification status,
                        and the evidence behind them.
                    </p>
                </section>

                {/* Main content */}
                <div className="grid gap-5 lg:grid-cols-[1.45fr_0.85fr]">

                    {/* Figure card */}
                    <section className="rounded-2xl border border-white/[0.09] bg-[#101A29] p-5 sm:p-8">

                        <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-slate-400">
                Reported revenue
              </span>

                            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Unverified
              </span>
                        </div>

                        <div className="mt-8">
                            <p className="text-xs uppercase tracking-widest text-slate-500">
                                Submitted amount
                            </p>
                            <div className="mt-3 flex flex-wrap items-baseline gap-3">
                                <h2 className="text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">
                                    ₦12.4M
                                </h2>
                                <span className="text-sm text-slate-500">NGN</span>
                            </div>
                            <p className="mt-3 text-xs text-slate-500">
                                Source: User-submitted financial record
                            </p>
                        </div>

                        {/* Uncertainty explanation */}
                        <div className="mt-9 rounded-xl border border-amber-400/15 bg-amber-400/[0.06] p-4 sm:p-5">
                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300">
                                    <Icon name="info" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-amber-200">
                                        This figure has not been verified
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        We received this amount from a submitted source,
                                        but haven't independently confirmed its accuracy.
                                        It should not yet be treated as confirmed revenue.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Metadata */}
                        <div className="mt-7 grid grid-cols-2 gap-5 border-b border-white/[0.08] pb-7">
                            <div>
                                <p className="text-xs text-slate-500">Source</p>
                                <p className="mt-2 text-sm font-medium">Submitted record</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">Verification</p>
                                <p className="mt-2 text-sm font-medium text-amber-300">
                                    Pending
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">Confidence</p>
                                <p className="mt-2 text-sm font-medium">
                                    Not established
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">Last reviewed</p>
                                <p className="mt-2 text-sm font-medium">
                                    Not yet reviewed
                                </p>
                            </div>
                        </div>

                        {/* Expandable evidence */}
                        <div className="pt-6">
                            <button
                                onClick={() => setExpanded(!expanded)}
                                aria-expanded={expanded}
                                className="flex w-full items-center justify-between gap-3 text-left group"
                            >
                                <div>
                                    <p className="text-sm font-semibold group-hover:text-amber-300 transition-colors">
                                        Why is this figure unverified?
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Understand what evidence is still missing.
                                    </p>
                                </div>

                                <span className={`text-slate-400 transition-transform duration-300 ${expanded ? "rotate-90" : ""}`}>
                  <Icon name="arrow" />
                </span>
                            </button>

                            <div
                                className={`grid transition-all duration-300 ease-in-out ${
                                    expanded
                                        ? "grid-rows-[1fr] opacity-100 mt-5"
                                        : "grid-rows-[0fr] opacity-0"
                                }`}
                            >
                                <div className="overflow-hidden">
                                    <div className="space-y-4 rounded-xl bg-white/[0.03] p-4">
                                        {[
                                            "Original source needs validation.",
                                            "Supporting documents have not been reviewed.",
                                            "The reported amount has not been independently reconciled.",
                                        ].map((item, index) => (
                                            <div key={item} className="flex gap-3">
                        <span className="text-xs font-semibold text-amber-400">
                          0{index + 1}
                        </span>
                                                <p className="text-xs leading-5 text-slate-400">
                                                    {item}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Verification timeline */}
                    <aside className="rounded-2xl border border-white/[0.09] bg-[#101A29] p-5 sm:p-7">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
                                <Icon name="shield" />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold">
                                    Verification journey
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Evidence and validation stages
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 space-y-0">
                            {checks.map((check, index) => (
                                <div key={check.title} className="relative flex gap-4 pb-9 last:pb-0">
                                    {index !== checks.length - 1 && (
                                        <div className="absolute left-[13px] top-8 h-full w-px bg-white/10" />
                                    )}

                                    <div className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                                        check.status === "complete"
                                            ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                                            : check.status === "pending"
                                                ? "border-amber-400/30 bg-amber-400/10 text-amber-400"
                                                : "border-white/10 bg-white/[0.04] text-slate-500"
                                    }`}>
                                        {check.status === "complete" ? (
                                            <Icon name="check" className="h-4 w-4" />
                                        ) : check.status === "pending" ? (
                                            <Icon name="clock" className="h-4 w-4" />
                                        ) : (
                                            <span className="text-xs">{index + 1}</span>
                                        )}
                                    </div>

                                    <div className="min-w-0 pt-0.5">
                                        <p className="text-sm font-medium">{check.title}</p>
                                        <p className="mt-1 text-xs leading-5 text-slate-400">
                                            {check.description}
                                        </p>
                                        <p className={`mt-2 text-[10px] uppercase tracking-wider ${
                                            check.status === "complete"
                                                ? "text-emerald-400"
                                                : check.status === "pending"
                                                    ? "text-amber-400"
                                                    : "text-slate-500"
                                        }`}>
                                            {check.date}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-9 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                            <div className="flex items-center gap-2 text-slate-300">
                                <Icon name="file" className="h-4 w-4" />
                                <span className="text-xs font-medium">
                  Evidence required
                </span>
                            </div>
                            <p className="mt-2 text-xs leading-5 text-slate-500">
                                Supporting financial statements or an authoritative
                                record that can independently confirm the reported amount.
                            </p>
                        </div>
                    </aside>
                </div>

                {/* Design principles */}
                <section className="mt-12">
                    <div className="mb-5">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                            Design principles
                        </p>
                        <h2 className="mt-2 text-xl font-semibold">
                            Trust through transparency
                        </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            {
                                number: "01",
                                title: "Visible uncertainty",
                                description: "The figure remains visible, but its unverified status is impossible to miss.",
                            },
                            {
                                number: "02",
                                title: "Evidence over assumptions",
                                description: "No arbitrary confidence scores or misleading confirmation indicators.",
                            },
                            {
                                number: "03",
                                title: "Clear next steps",
                                description: "Users can understand what is missing and what must happen before confirmation.",
                            },
                        ].map((item) => (
                            <article
                                key={item.number}
                                className="rounded-xl border border-white/[0.08] bg-[#101A29] p-5 transition-colors hover:border-blue-400/30"
                            >
                <span className="text-xs font-semibold text-blue-400">
                  {item.number}
                </span>
                                <h3 className="mt-4 text-sm font-semibold">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-xs leading-6 text-slate-400">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Footer */}
                <footer className="mt-10 border-t border-white/[0.08] pt-6">
                    <div className="flex items-start gap-3">
                        <Icon name="shield" className="h-4 w-4 shrink-0 text-slate-500" />
                        <p className="max-w-2xl text-xs leading-5 text-slate-500">
                            Transparency is part of the data experience.
                            A reported figure is not necessarily a verified fact.
                            The interface must communicate that distinction clearly.
                        </p>
                    </div>
                </footer>
            </div>
        </main>
    );
}
