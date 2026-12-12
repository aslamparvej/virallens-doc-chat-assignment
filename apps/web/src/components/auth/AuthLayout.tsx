
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import CurrentYear from "../common/CurrentYear";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#F7F8FC] lg:grid lg:grid-cols-2">

      {/* Left branding panel */}
      <section className="relative hidden min-h-screen overflow-hidden  bg-[url('/hero-bg.webp')]  bg-cover bg-center bg-no-repeat px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">

        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-primary-600/20 blur-[100px]" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-[100px]" />

        <Link href="/login" className="relative z-10 flex items-center gap-3">
         <Image src="/logo.svg" height={56} width={200} alt="Band Logo" />
        </Link>

        <div className="relative z-10 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-primary-300">
            <span className="h-2 w-2 rounded-full bg-primary-600" />
            Your documents, understood.
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl uppercase">
            Every answer
            <br />
            is already
            <br />
            <span className="text-primary-100">
              in your documents.
            </span>
          </h1>

          <p className="mt-7 max-w-md text-xl leading-8 text-slate-100">
            Upload your documents, ask questions in plain
            language, and discover insights without
            reading hundreds of pages.
          </p>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/4 p-5 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/20 text-primary-300">
                ✦
              </div>
              <div>
                <p className="text-sm font-medium">
                  Intelligent document conversations
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Answers grounded in your own files
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-500">
          © <CurrentYear /> ViralLens, Inc. All rights reserved.
        </p>
      </section>

      {/* Right authentication panel */}
      <section className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-20">

        <Link
          href="/login"
          className="mb-12 flex items-center gap-3 lg:hidden"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 font-bold text-white">
            V
          </div>
          <span className="text-xl font-bold text-slate-900">
            ViralLens
          </span>
        </Link>

        <div className="mx-auto w-full max-w-md">
          {children}
        </div>

      </section>
    </main>
  );
}
