import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Check,
  FileSearch,
  FileText,
  Layers3,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import Image from "next/image";

const features = [
  {
    number: "01",
    title: "Ask anything. Get grounded answers.",
    description:
      "Ask natural-language questions and get answers generated from the information inside your documents.",
    icon: MessageSquareText,
  },
  {
    number: "02",
    title: "Every answer has a source.",
    description:
      "Verify AI responses with clickable citations that take you directly to the relevant PDF page.",
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Your documents, understood.",
    description:
      "Upload PDFs and let intelligent retrieval turn unstructured information into searchable knowledge.",
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Conversations that remember.",
    description:
      "Continue asking follow-up questions while keeping the context of your document conversation.",
    icon: Layers3,
  },
];

const steps = [
  {
    number: "01",
    title: "Upload your documents",
    description:
      "Add your PDF files and let ViralLens process and organize their contents.",
    icon: Upload,
  },
  {
    number: "02",
    title: "Ask your questions",
    description:
      "Use natural language to find insights, understand complex topics and explore information.",
    icon: MessageSquareText,
  },
  {
    number: "03",
    title: "Explore the answers",
    description:
      "Get contextual responses with source citations so you can verify every important detail.",
    icon: BookOpen,
  },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image src="/logo.svg" height={56} width={207} alt="Band Logo" />
    </Link>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-500">
      <span className="h-2 w-2 bg-primary-500" />
      {children}
    </div>
  );
}

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-5xl border border-neutral-200 bg-white p-2 shadow-2xl shadow-black/5">
      <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center bg-black text-primary-300">
            <Sparkles size={14} />
          </div>
          <span className="text-sm font-bold">ViralLens</span>
          <span className="text-neutral-300">/</span>
          <span className="text-xs text-neutral-500">Document workspace</span>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-xs text-neutral-500">All changes saved</span>
        </div>
      </div>

      <div className="grid min-h-97.5 md:grid-cols-[210px_1fr]">
        <aside className="hidden border-r border-neutral-200 p-4 md:block">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
            Workspace
          </p>
          <div className="mb-6 flex items-center gap-2 bg-neutral-100 px-3 py-2 text-xs font-medium">
            <FileText size={15} />
            Documents
          </div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
            Your files
          </p>
          <div className="space-y-3 text-xs text-neutral-600">
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-red-500" />
              Employee Handbook.pdf
            </div>
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-red-500" />
              Company Policy.pdf
            </div>
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-red-500" />
              Project Guide.pdf
            </div>
          </div>
        </aside>

        <div className="flex flex-col p-4 sm:p-7">
          <div className="mb-8">
            <p className="mb-2 text-xs text-neutral-400">
              Employee Handbook.pdf
            </p>
            <h3 className="text-xl font-semibold tracking-tight">
              Document conversation
            </h3>
            <p className="mt-1 text-xs text-neutral-500">
              Ask questions about your uploaded document.
            </p>
          </div>

          <div className="mb-5 ml-auto max-w-[85%] bg-neutral-100 p-4 text-sm leading-6">
            What is the company&apos;s software purchase approval process?
          </div>

          <div className="flex max-w-[95%] gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-black text-primary-300">
              <Sparkles size={16} />
            </div>
            <div className="text-sm leading-7 text-neutral-700">
              <p className="mb-3">
                According to the employee handbook, software purchases require a
                security review before purchase.
              </p>
              <p className="mb-3">
                However, the handbook does not clearly specify who approves
                subscriptions above the stated software limit.
              </p>
              <div className="inline-flex items-center gap-2 border border-primary-300 bg-primary-50 px-3 py-2 text-xs font-medium text-neutral-800">
                <BookOpen size={14} />
                Source: Page 4
                <ArrowUpRight size={13} />
              </div>
            </div>
          </div>

          <div className="mt-auto border border-neutral-200 p-3">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <span>Ask a follow-up question...</span>
              <div className="ml-auto flex h-8 w-8 items-center justify-center bg-black text-white">
                <ArrowRight size={15} />
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[10px] text-neutral-400">
            AI-generated responses should always be verified against their
            sources.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#fafaf8] text-neutral-950">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 border-b [view-transition-name:site-header] bg-[color-mix(in_srgb,var(--color-ink)_55%,transparent)] backdrop-blur-[20px] backdrop-saturate-[1.6] border border-[color-mix(in_srgb,var(--color-white)_12%,transparent)]">
        <nav className="mx-auto flex h-19 max-w-360 items-center justify-between px-6 lg:px-12">
          <Logo />

          <div className="hidden items-center gap-9 text-sm text-white md:flex">
            <Link href="#features" className="hover:text-primary">
              Features
            </Link>
            <Link href="#how-it-works" className="hover:text-primary">
              How it works
            </Link>
            <Link href="#use-cases" className="hover:text-primary">
              Use cases
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden text-sm text-white font-medium sm:block"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-800"
            >
              Get started <ArrowUpRight size={15} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="min-h-screen overflow-hidden bg-[url('/hero-bg.webp')]  bg-cover bg-center bg-no-repeat">
        <div className="mx-auto max-w-360 px-6 pb-20 pt-24 lg:px-12 lg:pb-28 lg:pt-32">
          <div className="grid items-end gap-12 lg:grid-cols-[1.5fr_0.7fr]">
            <div>
              <SectionLabel>AI-powered document intelligence</SectionLabel>

              <h1 className="max-w-5xl text-white text-[clamp(3.8rem,9vw,8.5rem)] font-semibold leading-[0.91] tracking-[-0.075em]">
                Your documents.
                <br />
                <span className="text-primary-500">Understood.</span>
                <br />
                Instantly.
              </h1>
            </div>

            <div className="max-w-sm pb-2">
              <p className="text-lg leading-8 text-gray-100">
                Stop searching through pages. Start having conversations with
                your knowledge.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-3 bg-primary-500 px-6 py-4 text-sm text-white font-semibold transition-colors hover:bg-primary-400"
                >
                  Start exploring <ArrowUpRight size={17} />
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-sm font-medium"
                >
                  How it works <ArrowDown size={15} />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col flex-wrap justify-between gap-4 text-xs uppercase tracking-widest text-gray-100">
            <span>Read less. Understand more.</span>
            <span>Powered by retrieval-augmented generation</span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="border-y border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-360 gap-12 px-6 py-24 lg:grid-cols-2 lg:px-12 lg:py-32">
          <div>
            <SectionLabel>The problem with information</SectionLabel>
            <h2 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-6xl">
              Your answers are already in your documents.
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-lg text-lg leading-8 text-neutral-600">
              Buried in lengthy PDFs, reports, policies and handbooks. Finding
              one specific answer shouldn&apos;t mean reading everything all
              over again.
            </p>
            <p className="mt-5 max-w-lg text-lg leading-8 text-neutral-600">
              ViralLens connects your documents with AI, making your information
              easier to find, understand and verify.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-360 px-6 py-24 lg:px-12 lg:py-32"
      >
        <SectionLabel>What ViralLens does</SectionLabel>

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-7xl">
            Less searching.
            <br />
            <span className="text-neutral-400">More understanding.</span>
          </h2>
          <p className="max-w-xs text-sm leading-7 text-neutral-500">
            Everything you need to turn static documents into an interactive
            knowledge experience.
          </p>
        </div>

        <div className="grid border-l border-t border-neutral-200 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.number}
                className="group border-b border-r border-neutral-200 p-8 transition-colors hover:bg-white sm:p-10 lg:p-12"
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-xs text-neutral-400">
                    {feature.number}
                  </span>
                  <Icon
                    size={25}
                    strokeWidth={1.4}
                    className="text-neutral-500 transition-colors group-hover:text-primary-600"
                  />
                </div>
                <h3 className="mb-4 max-w-sm text-2xl font-semibold tracking-tight">
                  {feature.title}
                </h3>
                <p className="max-w-md text-sm leading-7 text-neutral-500">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-background-950 text-white">
        <div className="mx-auto max-w-360 px-6 py-24 lg:px-12 lg:py-32">
          <SectionLabel>Simple by design</SectionLabel>

          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="max-w-lg text-5xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-7xl">
                From documents to discoveries.
              </h2>
              <p className="mt-8 max-w-sm leading-7 text-neutral-400">
                Three simple steps. One smarter way to work with information.
              </p>
              <Link
                href="/register"
                className="mt-10 inline-flex items-center gap-3 bg-primary-500 px-6 py-4 text-sm font-semibold text-white hover:bg-primary-600"
              >
                Try ViralLens <ArrowUpRight size={16} />
              </Link>
            </div>

            <div>
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="flex gap-6 border-t border-neutral-700 py-9"
                  >
                    <span className="text-xs text-neutral-500">
                      {step.number}
                    </span>
                    <div className="flex-1">
                      <Icon
                        size={24}
                        strokeWidth={1.4}
                        className="mb-6 text-primary-500"
                      />
                      <h3 className="mb-3 text-2xl font-medium">
                        {step.title}
                      </h3>
                      <p className="max-w-md text-sm leading-7 text-neutral-400">
                        {step.description}
                      </p>
                    </div>
                    <ArrowUpRight size={18} className="text-neutral-500" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section id="use-cases" className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-360 px-6 py-24 lg:px-12 lg:py-32">
          <SectionLabel>Built for knowledge workers</SectionLabel>

          <h2 className="max-w-3xl text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">
            Whatever you need to understand.
          </h2>

          <div className="mt-16 grid gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "Business teams",
                "Policies, reports and internal documentation.",
              ],
              ["Researchers", "Research papers, studies and long-form PDFs."],
              ["Students", "Study materials, notes and academic resources."],
              ["Professionals", "Contracts, manuals and technical documents."],
            ].map(([title, description], index) => (
              <div key={title} className="bg-[#fafaf8] p-7 lg:p-9">
                <span className="mb-10 block text-xs text-neutral-400">
                  0{index + 1}
                </span>
                <h3 className="mb-3 text-xl font-semibold">{title}</h3>
                <p className="text-sm leading-7 text-neutral-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="mx-auto max-w-360 px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionLabel>Built with purpose</SectionLabel>
            <h2 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-7xl">
              Intelligence you can verify.
            </h2>
          </div>
          <div className="space-y-8">
            <div className="flex gap-5">
              <ShieldCheck className="shrink-0 text-primary-600" size={25} />
              <div>
                <h3 className="font-semibold">Source-backed responses</h3>
                <p className="mt-2 text-sm leading-7 text-neutral-500">
                  Find supporting document references alongside AI answers.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <FileSearch className="shrink-0 text-primary-600" size={25} />
              <div>
                <h3 className="font-semibold">Contextual retrieval</h3>
                <p className="mt-2 text-sm leading-7 text-neutral-500">
                  Retrieve relevant document information to ground responses.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <Check className="shrink-0 text-primary-600" size={25} />
              <div>
                <h3 className="font-semibold">Clear limitations</h3>
                <p className="mt-2 text-sm leading-7 text-neutral-500">
                  Answers should distinguish documented facts from information
                  not found in your files.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-500">
        <div className="mx-auto flex max-w-360 flex-col justify-between gap-12 px-6 py-24 lg:flex-row lg:items-end lg:px-12 lg:py-32">
          <div>
            <p className="mb-6 text-xs text-white font-semibold uppercase tracking-[0.2em]">
              Your knowledge, unlocked
            </p>
            <h2 className="max-w-4xl text-5xl text-white font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
              Stop reading everything.
              <br />
              Start asking.
            </h2>
          </div>

          <Link
            href="/register"
            className="inline-flex w-fit shrink-0 items-center gap-5 bg-black px-7 py-5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            Get started for free <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background-950 text-white">
        <div className="mx-auto max-w-360 px-6 py-16 lg:px-12">
          <div className="flex flex-col justify-between gap-10 border-b border-neutral-700 pb-12 md:flex-row">
            <div>
              <Logo />
              <p className="mt-5 max-w-xs text-sm leading-7 text-neutral-400">
                A smarter way to understand, explore and interact with your
                documents.
              </p>
            </div>

            <div className="flex gap-20">
              <div className="space-y-4 text-sm">
                <p className="mb-5 text-xs uppercase tracking-widest text-neutral-500">
                  Explore
                </p>
                <Link href="#features" className="block text-neutral-300">
                  Features
                </Link>
                <Link href="#how-it-works" className="block text-neutral-300">
                  How it works
                </Link>
                <Link href="#use-cases" className="block text-neutral-300">
                  Use cases
                </Link>
              </div>
              <div className="space-y-4 text-sm">
                <p className="mb-5 text-xs uppercase tracking-widest text-neutral-500">
                  Account
                </p>
                <Link href="/login" className="block text-neutral-300">
                  Login
                </Link>
                <Link href="/register" className="block text-neutral-300">
                  Sign up
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-neutral-500 sm:flex-row">
            <p>© {new Date().getFullYear()} ViralLens. All rights reserved.</p>
            <p>Turn information into understanding.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
