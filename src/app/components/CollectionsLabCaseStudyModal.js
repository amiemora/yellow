'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const modalVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: 40,
    scale: 0.97,
    transition: { duration: 0.3 },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const engineeringPillars = [
  {
    icon: '⚡',
    accentColor: 'var(--accent-cyan)',
    accentGlow: 'rgba(6, 182, 212, 0.12)',
    accentBorder: 'rgba(6, 182, 212, 0.2)',
    label: 'PostgreSQL Concurrency & Staged Imports',
    title: 'SKIP LOCKED + Chunked UNLOGGED Staging',
    description:
      'Replaced plain FOR UPDATE queue claims and single-transaction 10,000-row portfolio rescore imports with FOR UPDATE SKIP LOCKED, fail-fast lock/statement timeouts, and an UNLOGGED staging table loaded via COPY and drained in 250-row deterministically ordered transactions.',
    metrics: [
      { value: '12.2s → 103ms', label: 'Max Latency (~119x Faster)' },
      { value: '25 → 0', label: 'Stalled Collectors (>=2s)' },
    ],
    techTags: ['PostgreSQL 16', 'SKIP LOCKED', 'COPY Staging', 'Lock Timeouts'],
  },
  {
    icon: '🤖',
    accentColor: 'var(--accent-purple)',
    accentGlow: 'rgba(139, 92, 246, 0.12)',
    accentBorder: 'rgba(139, 92, 246, 0.2)',
    label: 'Applied AI · Time-Zone Coverage',
    title: 'On-Call AI Triage Copilot',
    description:
      'Built an isolated telemetry collector (separate from the main API pool so triage still works under 100% pool saturation) that queries pg_stat_activity, isolates true root blockers via pg_blocking_pids(), retrieves matching incident runbooks, and enforces strict Pydantic TriageReport validation with risk-tagged remediation SQL.',
    metrics: [
      { value: '28.2ms', label: 'Live Mid-Outage Triage' },
      { value: '100%', label: 'Pydantic Schema Validated' },
    ],
    techTags: ['FastAPI', 'Pydantic', 'pg_stat_activity', 'Runbook Retrieval'],
  },
  {
    icon: '⚖️',
    accentColor: 'var(--accent-yellow)',
    accentGlow: 'rgba(250, 204, 21, 0.12)',
    accentBorder: 'rgba(250, 204, 21, 0.2)',
    label: 'Domain Guardrails & CFO Business Case',
    title: 'Reg F Compliance, OCC & Downtime ROI',
    description:
      'Enforced Reg F call-frequency limits (max 7 calls in 7 days and 7-day post-conversation cooldown) inside the work queue and attempt writer, protected payment posting with Optimistic Concurrency Control (expected_version), and paired the lab with a standalone Downtime Cost Calculator.',
    metrics: [
      { value: '2x', label: 'Floor Throughput (435 req/s)' },
      { value: '$15.5k/mo', label: 'Modeled Cost (40-Seat Floor)' },
    ],
    techTags: ['Reg F Guardrails', 'Optimistic Concurrency', 'ROI Calculator', 'Docker Compose'],
  },
];

const roiItems = [
  {
    icon: '📉',
    value: '119x Lower',
    label: 'Tail Latency Under Load',
    description: 'Cut worst-case collector wait from 12,207ms to 102.8ms during a live 10k-row import',
  },
  {
    icon: '🚀',
    value: '0 Freezes',
    label: 'Floor Stalls Eliminated',
    description: 'Eliminated all 25 collector stalls and nearly doubled throughput (5,599 → 10,936 reqs/25s)',
  },
  {
    icon: '🛡️',
    value: '28.2ms',
    label: 'Root-Blocker Diagnosis',
    description: 'Pinpointed the exact blocking PID and active import run live during a simulated Sev-1 lock storm',
  },
];

const techStack = [
  { name: 'PostgreSQL 16', category: 'Database' },
  { name: 'Python / FastAPI', category: 'API Layer' },
  { name: 'Pydantic', category: 'AI Guardrails' },
  { name: 'psycopg3 Pool', category: 'Concurrency' },
  { name: 'Docker Compose', category: 'Reproducible Lab' },
  { name: 'pg_stat_activity', category: 'Observability' },
  { name: 'Anthropic / OpenAI', category: 'LLM Triage' },
  { name: 'Vanilla HTML/CSS/JS', category: 'ROI Dashboard' },
];

export default function CollectionsLabCaseStudyModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cs-modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          id="collections-lab-modal-overlay"
        >
          <motion.div
            className="cs-modal"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            id="collections-lab-modal"
          >
            {/* Close Button */}
            <button
              className="cs-modal-close"
              onClick={onClose}
              aria-label="Close modal"
              id="collections-lab-modal-close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Header */}
            <motion.div className="cs-modal-header" variants={fadeUp}>
              <div className="cs-modal-header-badge litsignal-badge">
                <span className="cs-modal-header-badge-dot" />
                Open-Source Reliability Lab · Applied AI &amp; PostgreSQL
              </div>
              <h2 className="cs-modal-header-title">
                Collections Floor Reliability Lab
              </h2>
              <p className="cs-modal-header-subtitle">
                A 100% synthetic PostgreSQL 16 + FastAPI benchmark reproducing why mid-size receivables floors freeze during mid-day batch imports — and how to eliminate stalls and automate on-call triage without a cloud rewrite.
              </p>
              <div className="cs-modal-header-role">
                <span className="cs-modal-role-tag">Systems Architect</span>
                <span className="cs-modal-role-tag">Applied AI Engineer</span>
              </div>
            </motion.div>

            {/* Architectural Challenge */}
            <motion.div className="cs-modal-challenge" variants={fadeUp}>
              <div className="cs-modal-challenge-label">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                The Architectural Challenge
              </div>
              <p className="cs-modal-challenge-text">
                Mid-size debt buyers and receivables agencies frequently run <strong>one shared database</strong> for both live collectors and mid-day portfolio rescore/recall imports. With plain <code>FOR UPDATE</code> queue claims, small connection pools, and no lock timeouts, a single batch job freezes the entire floor — while offshore engineering teams in distant time zones delay diagnosis.
              </p>
            </motion.div>

            {/* Engineering Pillars */}
            <motion.div
              className="cs-modal-pillars"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <div className="cs-modal-section-label">Engineering Solutions &amp; Measured Benchmarks</div>
              {engineeringPillars.map((pillar, i) => (
                <motion.div
                  key={i}
                  className="cs-pillar-card"
                  variants={fadeUp}
                  style={{
                    '--pillar-accent': pillar.accentColor,
                    '--pillar-glow': pillar.accentGlow,
                    '--pillar-border': pillar.accentBorder,
                  }}
                >
                  <div className="cs-pillar-header">
                    <div className="cs-pillar-icon-wrapper">
                      <span className="cs-pillar-icon">{pillar.icon}</span>
                    </div>
                    <div className="cs-pillar-label">{pillar.label}</div>
                  </div>
                  <h3 className="cs-pillar-title">{pillar.title}</h3>
                  <p className="cs-pillar-desc">{pillar.description}</p>

                  <div className="cs-pillar-metrics">
                    {pillar.metrics.map((metric, j) => (
                      <div key={j} className="cs-pillar-metric">
                        <div className="cs-pillar-metric-value">{metric.value}</div>
                        <div className="cs-pillar-metric-label">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="cs-pillar-tags">
                    {pillar.techTags.map((tag) => (
                      <span key={tag} className="cs-pillar-tag">{tag}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Measured Impact */}
            <motion.div className="cs-modal-roi" variants={fadeUp}>
              <div className="cs-modal-section-label">Measured Lab Results (25 Collectors, 10k-Row Import)</div>
              <div className="cs-roi-grid">
                {roiItems.map((item, i) => (
                  <div key={i} className="cs-roi-card">
                    <div className="cs-roi-icon">{item.icon}</div>
                    <div className="cs-roi-value">{item.value}</div>
                    <div className="cs-roi-label">{item.label}</div>
                    <div className="cs-roi-desc">{item.description}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div className="cs-modal-techstack" variants={fadeUp}>
              <div className="cs-modal-section-label">Technology Stack</div>
              <div className="cs-tech-grid">
                {techStack.map((tech, i) => (
                  <div key={i} className="cs-tech-item">
                    <span className="cs-tech-name">{tech.name}</span>
                    <span className="cs-tech-category">{tech.category}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div className="cs-modal-cta" variants={fadeUp}>
              <p className="cs-modal-cta-text">
                Explore the full reproducible Docker lab, benchmarks, and On-Call AI Copilot source code on GitHub.
              </p>
              <a
                className="btn-primary"
                href="https://github.com/amiemora/collections-floor-reliability-lab"
                target="_blank"
                rel="noopener noreferrer"
                id="collections-lab-modal-github"
              >
                View Open-Source Lab on GitHub
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
