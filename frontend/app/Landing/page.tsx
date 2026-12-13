import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronRight,
  FileText,
  Files,
  Menu,
  MessageSquare,
  Search,
  Sparkles,
  Upload,
  Quote,
  History,
  ShieldCheck,
  Zap,
} from "lucide-react";

import LandingImage from "../../public/LandingImage.png";

const features = [
  {
    icon: BrainCircuit,
    title: "Ask anything about your document",
    description:
      "Turn any PDF into a conversation. Ask questions in plain language and get clear, useful answers in seconds.",
  },
  {
    icon: Quote,
    title: "Every answer backed by sources",
    description:
      "Answers come with citations that link straight to the original text, so you can verify before you trust.",
  },
  {
    icon: Files,
    title: "All your research in one place",
    description:
      "Keep your PDFs, questions, and AI conversations together in a single, organized workspace.",
  },
  {
    icon: History,
    title: "Resume right where you left off",
    description:
      "Every conversation is saved and organized, so you can pick up your research anytime without starting over.",
  },
];

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload your PDF",
    description:
      "Drop in a research paper, report, contract, or notes—any PDF works.",
  },
  {
    number: "02",
    icon: MessageSquare,
    title: "Ask in your own words",
    description:
      "Skip the keyword hunt. Just ask what you want to know, the way you'd ask a colleague.",
  },
  {
    number: "03",
    icon: Search,
    title: "Get answers you can verify",
    description:
      "Receive clear answers with page-level citations that jump you back to the source.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
      <Sparkles size={13} />
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 text-white">
              <BookOpen size={21} />
            </div>
            <span className="text-xl font-bold tracking-tight">Papertrail</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-slate-600 transition hover:text-blue-500">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-slate-600 transition hover:text-blue-500">
              How it works
            </a>
            <a href="#product" className="text-sm text-slate-600 transition hover:text-blue-500">
              Product
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden text-sm font-medium text-slate-600 transition hover:text-blue-500 sm:block"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
            >
              Get started <ArrowUpRight size={15} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative px-5 pb-24 pt-20 sm:px-8 sm:pt-28">
        <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-100/60 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <SectionLabel>YOUR DOCUMENTS, UNDERSTOOD</SectionLabel>

            <h1 className="max-w-[650px] text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-slate-900 sm:text-6xl lg:text-[68px]">
              Make sense of
              <span className="text-blue-500"> every </span>
              document.
            </h1>

            <p className="mt-7 max-w-[510px] text-base leading-8 text-slate-500 sm:text-lg">
              Meet your AI research assistant. Upload a PDF, ask questions in
              plain language, and get clear answers—with citations you can
              actually check.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-600"
              >
                Start for free <ArrowRight size={16} />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
              >
                See how it works
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} className="text-blue-500" />
              Built for smarter reading, faster research
            </div>
          </div>

          {/* Product illustration */}
          <div className="relative mx-auto w-full max-w-[600px]">
            <img
              src={LandingImage.src}
              alt="Papertrail AI document workspace"
              className="block w-full"
            />
          </div>
        </div>
      </section>

      {/* Value proposition */}
      <section className="border-y border-slate-100 bg-slate-50/70 px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-3 sm:gap-5">
          {[
            ["Upload", "Bring every document into one focused workspace."],
            ["Ask", "Put questions in your own words—no keywords needed."],
            ["Verify", "Follow citations back to the exact source."],
          ].map(([title, description], index) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <span className="text-xs font-semibold text-blue-500">
                0{index + 1}
              </span>
              <h3 className="text-base font-semibold text-slate-900">{title}</h3>
              <p className="text-sm text-slate-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <SectionLabel>WHAT YOU CAN DO</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-5xl">
              An AI assistant built for serious reading.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-500">
              Spend less time scanning pages and more time understanding what
              matters—with answers you can trust and sources you can check.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-500 transition group-hover:bg-blue-500 group-hover:text-white">
                    <Icon size={21} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                  <div className="mt-6 text-blue-500 opacity-0 transition group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y border-slate-100 bg-slate-50 px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>SIMPLE BY DESIGN</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-5xl">
              From document to insight in three steps.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              No complicated setup. Upload, ask, and get answers—in minutes,
              not hours.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-500 shadow-sm ring-1 ring-slate-200">
                      <Icon size={22} />
                    </div>
                    <span className="text-4xl font-semibold tracking-tight text-blue-100">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product showcase */}
      <section id="product" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionLabel>YOUR RESEARCH WORKSPACE</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-5xl">
              Research that stays clear and organized.
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-500">
              Your documents, questions, and cited answers live together in one
              focused space—so you always know what you found and where it came
              from.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                "Keep every document conversation in one place.",
                "Trace each answer back to the exact page.",
                "Reopen past research whenever you need it.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                  <Check size={17} className="mt-0.5 shrink-0 text-blue-500" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-blue-500 transition hover:gap-3"
            >
              Explore Papertrail <ArrowRight size={16} />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-xl shadow-slate-200/50 sm:p-7">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <BookOpen size={17} className="text-blue-500" />
                  <span className="text-sm font-semibold">Research workspace</span>
                </div>
                <span className="rounded-md bg-green-50 px-2 py-1 text-[10px] font-medium text-green-700">
                  Ready
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                    <FileText size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-800">
                      Research Paper.pdf
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Your document
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-slate-400" />
                </div>

                <div className="rounded-xl bg-blue-50/70 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                    Your question
                  </p>
                  <p className="mt-2 text-xs leading-6 text-slate-700">
                    What are the main conclusions of this research?
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center gap-2">
                    <Sparkles size={15} className="text-blue-500" />
                    <p className="text-xs font-semibold text-slate-800">
                      AI response
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    The paper identifies several key findings. Its main
                    conclusion is that—supported by the evidence on page 3.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-medium text-blue-600">
                    <Quote size={12} />
                    Source 1 · Page 3
                    <ArrowUpRight size={12} />
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-[10px] text-slate-400">
              A preview of the Papertrail experience
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-blue-500 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[50px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-48 -left-20 h-80 w-80 rounded-full border-[50px] border-white/10" />

          <div className="relative mx-auto max-w-2xl">
            <Sparkles className="mx-auto mb-5 text-blue-200" size={28} />
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Your next insight is one question away.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-blue-100 sm:text-base">
              Bring your documents to Papertrail and start exploring what
              matters—in minutes.
            </p>
            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Get started for free <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white">
              <BookOpen size={17} />
            </div>
            <span className="font-bold tracking-tight">Papertrail</span>
          </Link>

          <p className="text-xs text-slate-400">Read. Ask. Discover.</p>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Papertrail. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}