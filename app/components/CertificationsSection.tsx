"use client";

import { motion } from "motion/react";
import { certifications, type Certification } from "../data/certifications";

function CertificateIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="13" rx="2.5" />
      <path d="M7 9h6" />
      <path d="M7 13h4" />
      <circle cx="16.5" cy="14" r="2.2" />
      <path d="M15.4 16 14.5 20l2-1.1 2 1.1-.9-4" />
    </svg>
  );
}

function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

function isPdfLink(cert: Certification): boolean {
  if (cert.fileType === "pdf") return true;
  const cleanUrl = cert.certificateUrl.split("?")[0].split("#")[0].toLowerCase();
  return cleanUrl.endsWith(".pdf");
}

function CertificatePreview({ cert }: { cert: Certification }) {
  if (cert.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0817]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cert.image}
          alt={`${cert.title} thumbnail`}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0817]/45 via-transparent to-transparent" />
      </div>
    );
  }

  const isPdf = isPdfLink(cert);

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-purple-950/80 via-[#120b20] to-[#090610] p-4 text-center">
      <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-purple-600/20 blur-[60px] transition-transform duration-500 group-hover:scale-125" />
      <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.18)]">
        {isPdf ? (
          <DocumentIcon className="h-5 w-5" />
        ) : (
          <CertificateIcon className="h-5 w-5" />
        )}
      </div>
    </div>
  );
}

interface CertificationsSectionProps {
  items?: Certification[];
}

export default function CertificationsSection({
  items = certifications,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="relative z-10 scroll-mt-24 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
            Credentials &amp; Learning
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Certifications<span className="text-purple-400">.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-gray-400">
            Verified certificates, technical coursework, and continuous learning
            that strengthen my foundation as a Full Stack Developer.
          </p>
        </motion.div>

        {items.length === 0 ? (
          /* Clean Empty State Placeholder */
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative overflow-hidden rounded-3xl border border-purple-400/20 bg-white/[0.035] px-6 py-16 text-center backdrop-blur-xl transition-all duration-500 hover:border-purple-400/45 hover:shadow-[0_20px_60px_rgba(168,85,247,0.12)] sm:px-12 md:py-20"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/15 blur-[95px] transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10 text-purple-300 shadow-[0_0_30px_rgba(168,85,247,0.18)]">
                <CertificateIcon className="h-8 w-8" />
              </div>

              <h3 className="text-2xl font-bold text-white md:text-3xl">
                Certificates coming soon
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400 md:text-base">
                Professional certifications, online course completions, and
                technical credentials will be published here as they are earned.
              </p>
            </div>
          </motion.div>
        ) : (
          /* Certificate Cards Grid */
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {items.map((cert) => (
              <motion.article
                key={cert.id}
                variants={{
                  hidden: { opacity: 0, y: 24, scale: 0.97 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.5, ease: "easeOut" },
                  },
                }}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-purple-400/20 bg-white/[0.035] p-3 backdrop-blur-xl transition-colors duration-300 hover:border-purple-400/60 hover:shadow-[0_14px_40px_rgba(168,85,247,0.18)]"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-purple-600/10 blur-[55px] transition-opacity duration-500 group-hover:bg-purple-600/25" />

                <div className="relative z-10 flex h-full flex-col">
                  <CertificatePreview cert={cert} />

                  <div className="mt-3 flex flex-1 flex-col px-1 pb-1">
                    <h3 className="text-sm font-semibold leading-snug text-white md:text-[15px]">
                      {cert.title}
                    </h3>

                    <p className="mt-1.5 text-xs text-purple-300/90">
                      {cert.issuer}
                    </p>

                    <p className="mt-auto pt-2 text-[11px] text-gray-400">
                      {cert.issueDate}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
