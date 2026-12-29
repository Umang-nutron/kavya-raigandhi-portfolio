(function () {
  "use strict";

  const VERTICAL_CONFIG = {
    voice_cpaas_ai: {
      label: "Cloud Voice, IVR, CPaaS & Conversational AI",
      heroHeadline: "Designing self-service IVR & AI workflows that cut wait times by 70%.",
      heroLead:
        "Most recently at i3 Verticals, I architected AWS EIVR call flows and routing logic for 20,000+ monthly users—cutting wait time by 70% with 92%+ call success and 87% CSAT—and scoped mobile AI call summarization for Productive.ai.",
      caseOrder: ["onegas", "productive", "ingenii", "surgiyo", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_Voice_IVR_CPaaS_AI.pdf",
      resumeLabel: "Download Voice/IVR & AI Resume (PDF)",
    },
    payments_fintech: {
      label: "Digital Payments, Fintech, Lending & RegTech",
      heroHeadline: "Translating complex payment & fintech workflows into clean specs and stable releases.",
      heroLead:
        "Most recently at i3 Verticals, I owned BRDs, FRDs, user stories, change logs, and UAT for a cloud digital payment platform (20,000+ monthly users)—cutting wait time by 70% while sustaining 92%+ call success and 87% CSAT.",
      caseOrder: ["onegas", "ingenii", "productive", "surgiyo", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_Payments_Fintech.pdf",
      resumeLabel: "Download Payments & Fintech Resume (PDF)",
    },
    bfsi_insurtech: {
      label: "Banking, NBFC Digital, InsurTech & BFSI Tech",
      heroHeadline: "Bringing BRD/FRD rigor, process clarity, and calm UAT governance to BFSI products.",
      heroLead:
        "Across 3.5 years (B.E. Computer Engineering), I have bridged business stakeholders and developers—owning BRDs, FRDs, UML/DFD process models, change logs, and UAT for a 20,000+ monthly user cloud payment platform (92%+ success, 87% CSAT).",
      caseOrder: ["onegas", "ingenii", "keo", "productive", "surgiyo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_BFSI_InsurTech.pdf",
      resumeLabel: "Download BFSI & InsurTech Resume (PDF)",
    },
    healthtech_clinical: {
      label: "HealthTech, Clinical Platforms & Diagnostics Digital",
      heroHeadline: "Scoping intuitive clinician and patient workflows backed by cloud UAT rigor.",
      heroLead:
        "I scoped surgical video and metadata workflows for Surgiyo and patient consultation booking flows for Keo Medical at Pardy Panda Studios, and most recently owned BRD/FRD specs and UAT for a 20,000+ monthly user cloud platform (92%+ success, 87% CSAT).",
      caseOrder: ["surgiyo", "keo", "onegas", "productive", "ingenii"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_HealthTech_Clinical.pdf",
      resumeLabel: "Download HealthTech & Clinical Resume (PDF)",
    },
    hrtech_b2b_saas: {
      label: "HR Tech, B2B SaaS, MarTech & AI Analytics",
      heroHeadline: "Shipping multi-portal B2B SaaS, HR Tech, and AI workflows from discovery to UAT.",
      heroLead:
        "I defined dual-portal recruitment workflows for Ingenii, mobile AI call summarization for Productive.ai, and cloud self-service routing for 20,000+ monthly users at i3 Verticals (-70% wait time, 92%+ success)—using Jira, Azure DevOps, Figma, and ChatGPT/Claude.",
      caseOrder: ["ingenii", "productive", "onegas", "surgiyo", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_HRTech_B2B_SaaS.pdf",
      resumeLabel: "Download SaaS & HR Tech Resume (PDF)",
    },
    product_consumer: {
      label: "Digital Product Engineering, Consumer Tech & E-Commerce",
      heroHeadline: "Bridging product vision, Figma wireframes, and Agile engineering to ship faster.",
      heroLead:
        "Over 3.5 years as a Business Analyst & Product Associate, I shipped multi-domain web and mobile apps (Productive.ai, Surgiyo, Ingenii, Transconnect) and redesigned self-service cloud payment flows for 20,000+ monthly users (-70% wait time, 87% CSAT).",
      caseOrder: ["onegas", "productive", "surgiyo", "ingenii", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_Product_Consumer_Tech.pdf",
      resumeLabel: "Download Product & Consumer Tech Resume (PDF)",
    },
  };

  const CASE_STUDIES = {
    onegas: {
      domain: "Cloud Digital Payments & AWS EIVR · i3 Verticals (2025)",
      title: "ONEGAS — Self-Service Cloud Payment & IVR Routing Platform",
      summary:
        "Owned requirements gathering, BRDs, FRDs, routing logic, change logs, and production UAT for a cloud-based IVR payment platform serving 20,000+ monthly users.",
      bullets: [
        "Architected self-service IVR call flows and routing logic, reducing wait time by 70% by removing manual agent dependency.",
        "Improved usability and exception paths to sustain 92%+ call success and 87% customer satisfaction.",
        "Served as primary liaison between client stakeholders and engineering through controlled releases and defect triage.",
      ],
      tools: "AWS EIVR · BRD/FRD · Jira · Azure DevOps · Change Logs · Functional Testing & UAT",
    },
    productive: {
      domain: "Mobile AI Product (iOS & Android) · Pardy Panda Studios",
      title: "Productive.ai — AI Call Recording, Summarization & Keyword Extraction",
      summary:
        "Defined end-to-end mobile requirements and streamlined call-handling user journeys for an AI call assistant across iOS and Android.",
      bullets: [
        "Scoped call recording triggers, automated AI summarization views, and searchable keyword extraction workflows.",
        "Authored functional specifications, user stories, acceptance criteria, and test plans for Agile Scrum sprints.",
        "Executed functional testing and supported deployment validation alongside engineering and UX.",
      ],
      tools: "Agile Scrum · User Stories · Acceptance Criteria · Figma · Mobile UAT · AI Workflows",
    },
    surgiyo: {
      domain: "HealthTech (Web & Mobile) · Pardy Panda Studios",
      title: "Surgiyo — Surgical Video Editing & Clinical Education Platform",
      summary:
        "Scoped clinician-friendly workflows enabling surgeons to upload, edit, caption, and publish procedural videos with structured medical metadata.",
      bullets: [
        "Translated clinical educator requirements into clear web/mobile user stories and Figma wireframes.",
        "Defined structured surgical metadata schemas and captioning specs to improve discoverability and usability.",
        "Partnered closely with design and engineering through functional testing and UAT release sign-off.",
      ],
      tools: "Healthcare UX · Figma Wireframes · User Stories · Acceptance Criteria · Web/Mobile UAT",
    },
    ingenii: {
      domain: "HR Tech Dual-Portal SaaS · Pardy Panda Studios",
      title: "Ingenii — Hiring Manager & Candidate Recruitment Platform",
      summary:
        "Defined dual-portal requirements connecting hiring managers and candidates across the full recruitment lifecycle.",
      bullets: [
        "Mapped role-separated workflows for job postings, candidate screening, job invitations, and employee referrals.",
        "Collaborated with product leads on competitor analysis, backlog prioritization, and sprint roadmaps.",
        "Validated portal permissions, notifications, and end-to-end hiring status transitions during UAT.",
      ],
      tools: "Dual-Portal Architecture · UML/DFD · Sprint Planning · Figma · Jira/ClickUp · UAT",
    },
    keo: {
      domain: "Healthcare Web & Patient Journeys · Pardy Panda Studios",
      title: "Keo Medical — Patient Information Architecture & Consultation Booking",
      summary:
        "Captured requirements and information architecture for a vein ablation treatment portal focused on clear patient education and booking conversion.",
      bullets: [
        "Mapped end-to-end consultation booking and patient inquiry flows to reduce navigation ambiguity.",
        "Structured clinical treatment pages so patients could evaluate procedures and book smoothly.",
        "Validated booking forms, confirmation states, and responsive UX prior to launch.",
      ],
      tools: "Information Architecture · Patient Journey Mapping · Wireframes · Functional Testing",
    },
  };

  const SIM_MODES = {
    after: {
      steps: [
        {
          num: "STEP 01",
          title: "Instant Caller & Account Match",
          desc: "AWS EIVR identifies returning account context immediately, surfacing a direct 1-key payment path without repeating prompts.",
          cls: "improved",
        },
        {
          num: "STEP 02",
          title: "Streamlined Self-Service Routing",
          desc: "Redesigned call-tree eliminates redundant menus and guides callers cleanly through balance lookup and payment confirmation.",
          cls: "improved",
        },
        {
          num: "STEP 03",
          title: "Graceful 2-Strike Fallback",
          desc: "On misrecognition or timeout, structured retry rules prevent infinite loops and pass context cleanly when escalation is needed.",
          cls: "improved",
        },
        {
          num: "STEP 04",
          title: "Validated Confirmation & UAT",
          desc: "Real-time receipt confirmation backed by versioned change logs, negative-path UAT coverage, and controlled release checks.",
          cls: "improved",
        },
      ],
      summary: [
        { label: "Wait Time Impact", val: "70% Reduction", cls: "good" },
        { label: "Call Completion", val: "92%+ Call Success", cls: "good" },
        { label: "Customer Satisfaction", val: "87% CSAT (20k+ Monthly Users)", cls: "good" },
      ],
    },
    before: {
      steps: [
        {
          num: "STEP 01",
          title: "Generic Nested Menu Tree",
          desc: "Callers navigated multiple static DTMF layers before reaching billing or payment options.",
          cls: "friction",
        },
        {
          num: "STEP 02",
          title: "High Live-Agent Dependency",
          desc: "Routine balance and payment requests defaulted to live queues, creating peak-hour bottlenecks.",
          cls: "friction",
        },
        {
          num: "STEP 03",
          title: "Unstructured Input Failures",
          desc: "No-input or invalid keypad entries looped callers back to the main menu, increasing abandonment.",
          cls: "friction",
        },
        {
          num: "STEP 04",
          title: "Manual Triage & Rework",
          desc: "Context dropped on agent transfer, requiring repeat verification and longer average handle times.",
          cls: "friction",
        },
      ],
      summary: [
        { label: "Queue Bottleneck", val: "High Peak Wait Times", cls: "warn" },
        { label: "Self-Service Containment", val: "Heavy Agent Dependency", cls: "warn" },
        { label: "Caller Experience", val: "Repeat Verification & Drop-Offs", cls: "warn" },
      ],
    },
  };

  const JIRA_STORIES = [
    {
      key: "BA-401",
      meta: "Story Points: 5 · Priority: High · Jira / Azure DevOps Ready",
      story:
        "As a returning utility/payment customer, I want automated account lookup and a 1-step self-service payment flow so that I complete my bill payment without waiting for a live agent.",
      gwt: [
        ["GIVEN", "an active customer dials into the AWS EIVR payment line with a registered phone or account number,"],
        ["WHEN", "the caller confirms their balance and enters valid payment authorization,"],
        ["THEN", "the system processes the transaction, announces a confirmation ID, and logs completion without agent handoff."],
      ],
    },
    {
      key: "BA-402",
      meta: "Story Points: 3 · Priority: High · Exception & Fallback Spec",
      story:
        "As a customer experiencing input/recognition errors, I want structured 2-strike retry guidance and context-preserving fallback so that I never get trapped in an IVR loop.",
      gwt: [
        ["GIVEN", "two consecutive no-input or invalid DTMF events occur at any payment node,"],
        ["WHEN", "the fallback rule triggers,"],
        ["THEN", "the system offers a clear retry prompt or routes to an agent with verified account context attached."],
      ],
    },
    {
      key: "BA-403",
      meta: "Story Points: 5 · Priority: Medium · Dual-Portal SaaS Example",
      story:
        "As a hiring manager on a dual-portal HR platform, I want to invite shortlisted candidates and track referral status in real time so that hiring stages stay synchronized across both portals.",
      gwt: [
        ["GIVEN", "an authenticated hiring manager selects a candidate profile,"],
        ["WHEN", "an interview invitation is sent,"],
        ["THEN", "the candidate portal reflects the new stage immediately and logs an auditable status timestamp."],
      ],
    },
  ];

  const UAT_ROWS = [
    {
      id: "UAT-01",
      cat: "happy",
      catLabel: "Happy Path",
      scenario: "Returning user completes self-service payment via AWS EIVR using valid account & payment token.",
      expected: "Payment succeeds, confirmation code announced, transaction logged with 0 agent handoff.",
      gate: "PASS",
    },
    {
      id: "UAT-02",
      cat: "edge",
      catLabel: "Boundary & Timeout",
      scenario: "Caller enters invalid DTMF twice or remains silent beyond configured timeout window.",
      expected: "2-strike fallback triggers cleanly; no infinite menu loop; caller routed or offered SMS link.",
      gate: "PASS",
    },
    {
      id: "UAT-03",
      cat: "edge",
      catLabel: "Boundary & Timeout",
      scenario: "Payment gateway returns delayed response (>15s) while caller presses confirm key twice.",
      expected: "Idempotency check prevents duplicate debit; single status confirmation returned.",
      gate: "PASS",
    },
    {
      id: "UAT-04",
      cat: "happy",
      catLabel: "Happy Path",
      scenario: "Surgeon uploads procedural video with structured specialty metadata & captions on mobile.",
      expected: "Video saves cleanly, metadata indexes accurately, and preview renders identically on web.",
      gate: "PASS",
    },
    {
      id: "UAT-05",
      cat: "security",
      catLabel: "Role & Release Control",
      scenario: "Candidate attempts to access hiring-manager-only referral route on dual-portal HR app.",
      expected: "HTTP 403 / clean redirect enforced; zero unauthorized candidate or employer data exposed.",
      gate: "PASS",
    },
    {
      id: "UAT-06",
      cat: "security",
      catLabel: "Role & Release Control",
      scenario: "Controlled production release deployed with updated routing prompts and versioned change log.",
      expected: "Post-deploy smoke test validates routing parity; rollback plan verified against baseline.",
      gate: "PASS",
    },
  ];

  let allCompanies = {};
  let currentSlug = "";

  function renderSimulator(mode) {
    const data = SIM_MODES[mode] || SIM_MODES.after;
    const track = document.getElementById("flow-track");
    const summary = document.getElementById("sim-summary");

    track.innerHTML = data.steps
      .map(
        (s) => `
      <div class="flow-step ${s.cls}">
        <div class="step-num">${s.num}</div>
        <div class="step-title">${s.title}</div>
        <div class="step-desc">${s.desc}</div>
      </div>`
      )
      .join("");

    summary.innerHTML = data.summary
      .map(
        (m) => `
      <div>
        <div class="sim-stat-label">${m.label}</div>
        <div class="sim-stat-val ${m.cls}">${m.val}</div>
      </div>`
      )
      .join("");

    document.querySelectorAll(".sim-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
  }

  function renderCaseStudies(verticalKey, companyName) {
    const cfg = VERTICAL_CONFIG[verticalKey] || VERTICAL_CONFIG.payments_fintech;
    const grid = document.getElementById("cases-grid");

    grid.innerHTML = cfg.caseOrder
      .map((key, idx) => {
        const c = CASE_STUDIES[key];
        const isFirst = idx === 0;
        const badgeText = companyName
          ? `Best Match for ${companyName}`
          : `Top Match · ${cfg.label}`;
        return `
        <article class="case-card ${isFirst ? "featured" : ""}">
          <div>
            <div class="case-meta">
              <span class="case-domain">${c.domain}</span>
              ${isFirst ? `<span class="match-badge">${badgeText}</span>` : ""}
            </div>
            <h3>${c.title}</h3>
            <p>${c.summary}</p>
            <ul class="case-bullets">
              ${c.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </div>
          <div class="case-tools">${c.tools}</div>
        </article>`;
      })
      .join("");
  }

  function renderJiraStories() {
    const el = document.getElementById("jira-stories-container");
    el.innerHTML = JIRA_STORIES.map(
      (s) => `
      <div class="jira-card">
        <div class="jira-top">
          <span class="jira-key">${s.key}</span>
          <span class="jira-meta">${s.meta}</span>
        </div>
        <div class="jira-story">${s.story}</div>
        <div class="gwt-list">
          ${s.gwt.map(([kw, txt]) => `<div><strong>${kw}</strong> ${txt}</div>`).join("")}
        </div>
      </div>`
    ).join("");
  }

  function renderUatRows(filterCat) {
    const tbody = document.getElementById("uat-tbody");
    const rows = filterCat === "all" ? UAT_ROWS : UAT_ROWS.filter((r) => r.cat === filterCat);
    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td>${r.id}</td>
        <td>${r.catLabel}</td>
        <td>${r.scenario}</td>
        <td>${r.expected}</td>
        <td><span class="status-pill">${r.gate}</span></td>
      </tr>`
      )
      .join("");
  }

  function applyCompanyPersonalization(slug) {
    const clean = (slug || "").trim().toLowerCase();
    const rec = clean && allCompanies[clean] ? allCompanies[clean] : null;
    currentSlug = rec ? rec.s : "";

    const verticalKey = rec ? rec.v : "payments_fintech";
    const vcfg = VERTICAL_CONFIG[verticalKey] || VERTICAL_CONFIG.payments_fintech;

    const ctxTag = document.getElementById("context-tag");
    const ctxCo = document.getElementById("context-company");
    const ctxMeta = document.getElementById("context-meta");
    const heroEyebrow = document.getElementById("hero-eyebrow");
    const heroHeadline = document.getElementById("hero-headline");
    const heroLead = document.getElementById("hero-lead");
    const btnResume = document.getElementById("btn-tailored-resume");
    const footerResume = document.getElementById("footer-resume-link");
    const btnAudit = document.getElementById("btn-friction-audit");
    const casesHeading = document.getElementById("cases-heading");

    if (rec) {
      document.title = `Prepared for ${rec.n} — Kavya Raigandhi | Business Analyst Proof-of-Work`;
      ctxTag.textContent = "Prepared Specifically For";
      ctxCo.textContent = `${rec.n} · ${rec.a}`;
      ctxMeta.textContent = `${vcfg.label} · Target Role: ${rec.r}`;
      heroEyebrow.textContent = `Tailored BA Brief for ${rec.n} · Mumbai, India (Immediate Joiner)`;
      heroHeadline.textContent = vcfg.heroHeadline;
      heroLead.textContent = `Prepared for ${rec.n}'s Product & BA team — ${vcfg.heroLead}`;
      casesHeading.textContent = `Most Relevant Case Studies for ${rec.n}`;

      const rHref = rec.rf || vcfg.resumeFile;
      btnResume.href = rHref;
      btnResume.textContent = vcfg.resumeLabel;
      footerResume.href = rHref;

      if (rec.af) {
        btnAudit.href = rec.af;
        btnAudit.textContent = `Download 1-Page ${rec.n} Friction Audit (PDF)`;
        btnAudit.classList.remove("hidden");
      } else {
        btnAudit.classList.add("hidden");
      }
    } else {
      document.title = "Kavya Raigandhi — Business Analyst & Product Associate | Live Proof-of-Work";
      ctxTag.textContent = "Mumbai BA Proof-of-Work";
      ctxCo.textContent = "Kavya Raigandhi · Immediate Joiner (<=15 Days)";
      ctxMeta.textContent = "3.5 Yrs · Cloud Payments, IVR, HealthTech, HR Tech & Agile Scrum";
      heroEyebrow.textContent = "Mumbai, India · Business Analyst & Product Associate";
      heroHeadline.textContent = "Turning ambiguous business needs into clear specs, self-service flows, and calm releases.";
      heroLead.textContent =
        "I have spent 3.5 years partnering with product leads, designers, and engineers across cloud digital payments (20,000+ monthly users), healthcare platforms, HR tech, and mobile AI—owning BRDs, FRDs, Figma wireframes, Jira user stories, and production UAT.";
      casesHeading.textContent = "Selected Delivery Case Studies";
      btnResume.href = "resumes/Kavya_Raigandhi_Resume_Master_Polished.pdf";
      btnResume.textContent = "Download Master Resume (PDF)";
      footerResume.href = "resumes/Kavya_Raigandhi_Resume_Master_Polished.pdf";
      btnAudit.classList.add("hidden");
    }

    renderCaseStudies(verticalKey, rec ? rec.n : "");
  }

  function setupListeners() {
    document.querySelectorAll(".sim-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderSimulator(btn.dataset.mode));
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".tab-panel").forEach((p) => {
          p.classList.toggle("active", p.id === `panel-${target}`);
        });
      });
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderUatRows(btn.dataset.cat);
      });
    });

    const input = document.getElementById("company-search");
    const applyBtn = document.getElementById("btn-apply-company");
    const copyBtn = document.getElementById("btn-copy-link");
    const feedback = document.getElementById("copy-feedback");

    function resolveInputToSlug(val) {
      const q = (val || "").trim().toLowerCase();
      if (!q) return "";
      if (allCompanies[q]) return q;
      for (const [slug, rec] of Object.entries(allCompanies)) {
        if (rec.n.toLowerCase() === q) return slug;
      }
      for (const [slug, rec] of Object.entries(allCompanies)) {
        if (rec.n.toLowerCase().includes(q) || slug.includes(q)) return slug;
      }
      return "";
    }

    applyBtn.addEventListener("click", () => {
      const slug = resolveInputToSlug(input.value);
      applyCompanyPersonalization(slug);
      const url = new URL(window.location.href);
      if (slug) {
        url.searchParams.set("co", slug);
      } else {
        url.searchParams.delete("co");
      }
      window.history.replaceState({}, "", url.toString());
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    copyBtn.addEventListener("click", async () => {
      const slug = resolveInputToSlug(input.value) || currentSlug;
      const url = new URL(window.location.href);
      if (slug) url.searchParams.set("co", slug);
      else url.searchParams.delete("co");
      try {
        await navigator.clipboard.writeText(url.toString());
        feedback.textContent = "Copied!";
        setTimeout(() => {
          feedback.textContent = "";
        }, 2000);
      } catch (_err) {
        feedback.textContent = url.toString();
      }
    });
  }

  async function init() {
    renderSimulator("after");
    renderJiraStories();
    renderUatRows("all");
    setupListeners();

    try {
      const resp = await fetch("data/companies.json");
      if (resp.ok) {
        allCompanies = await resp.json();
        const dl = document.getElementById("company-datalist");
        const opts = Object.values(allCompanies)
          .sort((a, b) => a.n.localeCompare(b.n))
          .map((c) => `<option value="${c.n}"></option>`)
          .join("");
        dl.innerHTML = opts;
      }
    } catch (_err) {
      allCompanies = {};
    }

    const params = new URLSearchParams(window.location.search);
    const co = params.get("co") || "";
    applyCompanyPersonalization(co);
    if (co && allCompanies[co.toLowerCase()]) {
      document.getElementById("company-search").value = allCompanies[co.toLowerCase()].n;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
