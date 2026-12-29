(function () {
  "use strict";

  const VERTICAL_CONFIG = {
    voice_cpaas_ai: {
      label: "Cloud voice, IVR, CPaaS, and conversational AI",
      heroHeadline: "Self-service IVR and AI workflows that cut wait times by 70%",
      heroLead:
        "At i3 Verticals, I architected AWS EIVR call flows and routing logic for 20,000+ monthly users, cutting wait times by 70% with 92%+ call success and 87% CSAT. Previously at Pardy Panda Studios, I scoped mobile AI call summarization for Productive.ai.",
      caseOrder: ["onegas", "productive", "ingenii", "surgiyo", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_Voice_IVR_CPaaS_AI.pdf",
      resumeLabel: "Voice/IVR & AI resume (PDF)",
    },
    payments_fintech: {
      label: "Digital payments, fintech, lending, and RegTech",
      heroHeadline: "Clear specs, change logs, and UAT for cloud payment platforms",
      heroLead:
        "At i3 Verticals, I owned BRDs, FRDs, user stories, change logs, and UAT for a cloud digital payment platform serving 20,000+ monthly users, cutting wait times by 70% while sustaining 92%+ call success and 87% CSAT.",
      caseOrder: ["onegas", "ingenii", "productive", "surgiyo", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_Payments_Fintech.pdf",
      resumeLabel: "Payments & Fintech resume (PDF)",
    },
    bfsi_insurtech: {
      label: "Banking, NBFC digital, InsurTech, and BFSI tech",
      heroHeadline: "BRD/FRD rigor, process models, and calm UAT governance for BFSI",
      heroLead:
        "Across 3.5 years (B.E. Computer Engineering), I bridged business stakeholders and engineering teams, owning BRDs, FRDs, UML and DFD process models, change logs, and UAT for a 20,000+ monthly user cloud payment platform (92%+ success, 87% CSAT).",
      caseOrder: ["onegas", "ingenii", "keo", "productive", "surgiyo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_BFSI_InsurTech.pdf",
      resumeLabel: "BFSI & InsurTech resume (PDF)",
    },
    healthtech_clinical: {
      label: "HealthTech, clinical platforms, and diagnostics digital",
      heroHeadline: "Clinician and patient workflows backed by cloud UAT rigor",
      heroLead:
        "I scoped surgical video and metadata workflows for Surgiyo and patient consultation booking flows for Keo Medical at Pardy Panda Studios, and owned BRD/FRD specs and UAT for a 20,000+ monthly user cloud platform (92%+ success, 87% CSAT).",
      caseOrder: ["surgiyo", "keo", "onegas", "productive", "ingenii"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_HealthTech_Clinical.pdf",
      resumeLabel: "HealthTech & Clinical resume (PDF)",
    },
    hrtech_b2b_saas: {
      label: "HR tech, B2B SaaS, MarTech, and AI analytics",
      heroHeadline: "Multi-portal B2B SaaS, HR tech, and AI workflows from discovery to UAT",
      heroLead:
        "I defined dual-portal recruitment workflows for Ingenii, mobile AI call summarization for Productive.ai, and cloud self-service routing for 20,000+ monthly users at i3 Verticals (−70% wait time, 92%+ call success) using Jira, Azure DevOps, Figma, and ChatGPT/Claude.",
      caseOrder: ["ingenii", "productive", "onegas", "surgiyo", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_HRTech_B2B_SaaS.pdf",
      resumeLabel: "SaaS & HR Tech resume (PDF)",
    },
    product_consumer: {
      label: "Digital product engineering, consumer tech, and e-commerce",
      heroHeadline: "Product specs, Figma wireframes, and Agile Scrum delivery that ship cleanly",
      heroLead:
        "Over 3.5 years as a Business Analyst and Product Associate, I shipped multi-domain web and mobile apps (Productive.ai, Surgiyo, Ingenii, Transconnect) and redesigned self-service cloud payment flows for 20,000+ monthly users (−70% wait time, 87% CSAT).",
      caseOrder: ["onegas", "productive", "surgiyo", "ingenii", "keo"],
      resumeFile: "resumes/Kavya_Raigandhi_Resume_Product_Consumer_Tech.pdf",
      resumeLabel: "Product & Consumer resume (PDF)",
    },
  };

  const CASE_STUDIES = {
    onegas: {
      code: "CASE-01",
      org: "i3 Verticals · 2025",
      domain: "Cloud payments & AWS EIVR",
      title: "ONEGAS self-service cloud payment and IVR routing platform",
      summary:
        "Owned requirements gathering, BRDs, FRDs, routing logic, change logs, and production UAT for a cloud-based IVR payment platform serving 20,000+ monthly users.",
      bullets: [
        "Architected self-service IVR call flows and routing logic, reducing customer wait time by 70% vs the legacy agent-heavy queue.",
        "Improved menu usability and exception paths to sustain 92%+ call success and 87% post-call customer satisfaction.",
        "Served as primary liaison between client stakeholders and developers through controlled releases and defect triage.",
      ],
      tools: "AWS EIVR · BRD/FRD · Jira · Azure DevOps · Change logs · Functional testing and UAT",
    },
    productive: {
      code: "CASE-02",
      org: "Pardy Panda Studios",
      domain: "Mobile AI (iOS & Android)",
      title: "Productive.ai call recording, summarization, and keyword extraction",
      summary:
        "Defined end-to-end mobile requirements and streamlined call-handling user journeys for an AI call assistant across iOS and Android.",
      bullets: [
        "Scoped call recording triggers, automated AI summarization views, and searchable keyword extraction workflows.",
        "Authored functional specifications, user stories, acceptance criteria, and test plans for Agile Scrum sprints.",
        "Executed functional testing and supported deployment validation alongside engineering and UX.",
      ],
      tools: "Agile Scrum · User stories · Acceptance criteria · Figma · Mobile UAT · AI workflows",
    },
    surgiyo: {
      code: "CASE-03",
      org: "Pardy Panda Studios",
      domain: "HealthTech (Web & Mobile)",
      title: "Surgiyo surgical video editing and clinical education platform",
      summary:
        "Scoped clinician-friendly workflows enabling surgeons to upload, edit, caption, and publish procedural videos with structured medical metadata.",
      bullets: [
        "Translated clinical educator requirements into web and mobile user stories and Figma wireframes.",
        "Defined structured surgical metadata schemas and captioning specs to improve discoverability and usability.",
        "Partnered closely with design and engineering through functional testing and UAT release sign-off.",
      ],
      tools: "Healthcare UX · Figma wireframes · User stories · Acceptance criteria · Web and mobile UAT",
    },
    ingenii: {
      code: "CASE-04",
      org: "Pardy Panda Studios",
      domain: "HR tech dual-portal SaaS",
      title: "Ingenii hiring manager and candidate recruitment platform",
      summary:
        "Defined dual-portal requirements connecting hiring managers and candidates across the full recruitment lifecycle.",
      bullets: [
        "Mapped role-separated workflows for job postings, candidate screening, job invitations, and employee referrals.",
        "Collaborated with product leads on competitor analysis, backlog prioritization, and sprint roadmaps.",
        "Validated portal permissions, notifications, and end-to-end hiring status transitions during UAT.",
      ],
      tools: "Dual-portal architecture · UML/DFD · Sprint planning · Figma · Jira and ClickUp · UAT",
    },
    keo: {
      code: "CASE-05",
      org: "Pardy Panda Studios",
      domain: "Healthcare web & booking",
      title: "Keo Medical patient information architecture and consultation booking",
      summary:
        "Captured requirements and information architecture for a vein ablation treatment portal focused on patient education and booking conversion.",
      bullets: [
        "Mapped end-to-end consultation booking and patient inquiry flows to remove navigation ambiguity.",
        "Structured clinical treatment pages so patients could evaluate procedures and book directly.",
        "Validated booking forms, confirmation states, and responsive UX prior to launch.",
      ],
      tools: "Information architecture · Patient journey mapping · Wireframes · Functional testing",
    },
  };

  const SIM_MODES = {
    after: {
      bars: [
        { label: "Wait time", val: "−70% vs legacy", scale: 0.3, cls: "" },
        { label: "Call success", val: "92%+ self-service", scale: 0.92, cls: "" },
      ],
      steps: [
        {
          id: "01",
          title: "Instant caller and account match",
          desc: "AWS EIVR identifies returning account context immediately, surfacing a direct 1-key payment path without repeated prompts.",
        },
        {
          id: "02",
          title: "Streamlined self-service routing",
          desc: "Flattened call tree removes redundant menus and guides callers cleanly through balance lookup and payment confirmation.",
        },
        {
          id: "03",
          title: "Deterministic 2-strike fallback",
          desc: "Structured retry rules prevent infinite loops on silence or invalid keypad entries and pass verified context on escalation.",
        },
        {
          id: "04",
          title: "Validated receipt and UAT release gate",
          desc: "Real-time confirmation backed by versioned change logs, negative-path UAT sign-off, and controlled release checks.",
        },
      ],
      footnote: "<strong>Verified outcome:</strong> 70% wait-time reduction · 92%+ call success · 87% CSAT across 20,000+ monthly users",
      cls: "",
    },
    before: {
      bars: [
        { label: "Wait time", val: "Baseline queue", scale: 1.0, cls: "friction" },
        { label: "Agent handoff", val: "High peak overflow", scale: 0.78, cls: "friction" },
      ],
      steps: [
        {
          id: "01",
          title: "Deep nested DTMF menu tree",
          desc: "Callers navigated multiple static layers before reaching routine billing or payment options.",
        },
        {
          id: "02",
          title: "Heavy live-agent dependency",
          desc: "Routine balance and bill payment calls defaulted into live queues, creating peak-hour wait bottlenecks.",
        },
        {
          id: "03",
          title: "Unstructured input failures",
          desc: "No-input or invalid keypad entries looped callers back to the main menu, driving abandonment.",
        },
        {
          id: "04",
          title: "Context dropped on transfer",
          desc: "Manual agent handoffs lost caller verification state, requiring repeat authentication and longer handle times.",
        },
      ],
      footnote: "<strong>Legacy bottleneck:</strong> High peak wait times, repeat verification, and avoidable live-agent load",
      cls: "friction",
    },
  };

  const JIRA_STORIES = [
    {
      key: "BA-401",
      meta: "5 pts · High priority · Jira / Azure DevOps",
      story:
        "As a returning utility payment customer, I want automated account lookup and a 1-step self-service payment flow so that I complete my bill payment without waiting for a live agent.",
      gwt: [
        ["Given", "an active customer dials into the AWS EIVR payment line with a registered phone or account number,"],
        ["When", "the caller confirms their balance and enters valid payment authorization,"],
        ["Then", "the system processes the transaction, announces a confirmation ID, and logs completion without agent handoff."],
      ],
    },
    {
      key: "BA-402",
      meta: "3 pts · High priority · Exception and fallback spec",
      story:
        "As a customer experiencing input or recognition errors, I want structured 2-strike retry guidance and context-preserving fallback so that I never get trapped in an IVR loop.",
      gwt: [
        ["Given", "two consecutive no-input or invalid DTMF events occur at any payment node,"],
        ["When", "the fallback rule triggers,"],
        ["Then", "the system offers a clear retry prompt or routes to an agent with verified account context attached."],
      ],
    },
    {
      key: "BA-403",
      meta: "5 pts · Medium priority · Dual-portal SaaS",
      story:
        "As a hiring manager on a dual-portal HR platform, I want to invite shortlisted candidates and track referral status in real time so that hiring stages stay synchronized across both portals.",
      gwt: [
        ["Given", "an authenticated hiring manager selects a candidate profile,"],
        ["When", "an interview invitation is sent,"],
        ["Then", "the candidate portal reflects the new stage immediately and logs an auditable status timestamp."],
      ],
    },
  ];

  const UAT_ROWS = [
    {
      id: "UAT-01",
      cat: "happy",
      catLabel: "Happy path",
      scenario: "Returning user completes self-service payment via AWS EIVR using a valid account and payment token.",
      expected: "Payment succeeds, confirmation code announced, transaction logged with 0 agent handoffs.",
      gate: "Pass",
    },
    {
      id: "UAT-02",
      cat: "edge",
      catLabel: "Boundary and timeout",
      scenario: "Caller enters invalid DTMF twice or remains silent beyond the configured timeout window.",
      expected: "2-strike fallback triggers cleanly; no infinite menu loop; caller routed or offered SMS link.",
      gate: "Pass",
    },
    {
      id: "UAT-03",
      cat: "edge",
      catLabel: "Boundary and timeout",
      scenario: "Payment gateway returns a delayed response (>15s) while caller presses confirm twice.",
      expected: "Idempotency check prevents duplicate debit; single status confirmation returned.",
      gate: "Pass",
    },
    {
      id: "UAT-04",
      cat: "happy",
      catLabel: "Happy path",
      scenario: "Surgeon uploads procedural video with structured specialty metadata and captions on mobile.",
      expected: "Video saves cleanly, metadata indexes accurately, and preview renders identically on web.",
      gate: "Pass",
    },
    {
      id: "UAT-05",
      cat: "security",
      catLabel: "Role and release control",
      scenario: "Candidate attempts to access a hiring-manager-only referral route on the dual-portal HR app.",
      expected: "HTTP 403 or clean redirect enforced; zero unauthorized candidate or employer data exposed.",
      gate: "Pass",
    },
    {
      id: "UAT-06",
      cat: "security",
      catLabel: "Role and release control",
      scenario: "Controlled production release deployed with updated routing prompts and versioned change log.",
      expected: "Post-deploy smoke test validates routing parity; rollback plan verified against baseline.",
      gate: "Pass",
    },
  ];

  let allCompanies = {};
  let currentSlug = "";
  let selectedUatId = "";

  function renderSimulator(mode) {
    const data = SIM_MODES[mode] || SIM_MODES.after;
    const barsEl = document.getElementById("impact-bars");
    const track = document.getElementById("flow-track");
    const summary = document.getElementById("sim-summary");

    barsEl.innerHTML = data.bars
      .map(
        (b) => `
      <div>
        <div class="bar-metric-head">
          <span class="bar-metric-label">${b.label}</span>
          <span class="bar-metric-val ${b.cls}">${b.val}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${b.cls}" style="transform: scaleX(${b.scale})"></div>
        </div>
      </div>`
      )
      .join("");

    track.innerHTML = data.steps
      .map(
        (s) => `
      <li class="flow-node ${data.cls}">
        <div class="node-rail" aria-hidden="true">
          <span class="node-dot"></span>
          <span class="node-line"></span>
        </div>
        <div class="node-body">
          <div class="node-top">
            <span class="node-id">${s.id}</span>
            <span class="node-title">${s.title}</span>
          </div>
          <p class="node-desc">${s.desc}</p>
        </div>
      </li>`
      )
      .join("");

    summary.innerHTML = `<span>${data.footnote}</span>`;

    document.querySelectorAll(".sim-btn").forEach((b) => {
      const isActive = b.dataset.mode === mode;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
  }

  function renderCaseStudies(verticalKey, companyName) {
    const cfg = VERTICAL_CONFIG[verticalKey] || VERTICAL_CONFIG.payments_fintech;
    const grid = document.getElementById("cases-grid");

    grid.innerHTML = cfg.caseOrder
      .map((key, idx) => {
        const c = CASE_STUDIES[key];
        const displayCode = `CASE-0${idx + 1}`;
        const isFirst = idx === 0;
        const matchLine = companyName
          ? `Closest match for ${companyName}`
          : "Primary domain match";
        return `
        <article class="case-entry ${isFirst ? "featured" : ""}">
          <div class="case-aside">
            <span class="spec-id">${displayCode}</span>
            <span class="case-org">${c.org}</span>
            <span class="case-domain">${c.domain}</span>
            ${isFirst ? `<span class="match-note">${matchLine}</span>` : ""}
          </div>
          <div class="case-main">
            <h3>${c.title}</h3>
            <p class="case-summary">${c.summary}</p>
            <ul class="case-bullets">
              ${c.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
            <div class="case-tools">${c.tools}</div>
          </div>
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
          <span class="spec-id">${s.key}</span>
          <span class="jira-meta">${s.meta}</span>
        </div>
        <div class="jira-story">${s.story}</div>
        <div class="gwt-list">
          ${s.gwt
            .map(
              ([kw, txt]) =>
                `<div class="gwt-row"><span class="gwt-kw">${kw}</span><span>${txt}</span></div>`
            )
            .join("")}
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
      <tr tabindex="0" data-uat-id="${r.id}" class="${selectedUatId === r.id ? "selected" : ""}">
        <td>${r.id}</td>
        <td>${r.catLabel}</td>
        <td>${r.scenario}</td>
        <td>${r.expected}</td>
        <td><span class="status-text">${r.gate}</span></td>
      </tr>`
      )
      .join("");

    tbody.querySelectorAll("tr").forEach((tr) => {
      const selectRow = () => {
        selectedUatId = selectedUatId === tr.dataset.uatId ? "" : tr.dataset.uatId;
        tbody.querySelectorAll("tr").forEach((r) => {
          r.classList.toggle("selected", r.dataset.uatId === selectedUatId);
        });
      };
      tr.addEventListener("click", selectRow);
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectRow();
        }
      });
    });
  }

  function applyCompanyPersonalization(slug) {
    const clean = (slug || "").trim().toLowerCase();
    const rec = clean && allCompanies[clean] ? allCompanies[clean] : null;
    currentSlug = rec ? rec.s : "";

    const verticalKey = rec ? rec.v : "payments_fintech";
    const vcfg = VERTICAL_CONFIG[verticalKey] || VERTICAL_CONFIG.payments_fintech;

    const ctxCo = document.getElementById("context-company");
    const ctxMeta = document.getElementById("context-meta");
    const heroEyebrowText = document.getElementById("hero-eyebrow-text");
    const heroHeadline = document.getElementById("hero-headline");
    const heroLead = document.getElementById("hero-lead");
    const btnResume = document.getElementById("btn-tailored-resume");
    const btnResumeLabel = document.getElementById("btn-tailored-resume-label");
    const btnSecondary = document.getElementById("btn-secondary-cta");
    const btnSecondaryLabel = document.getElementById("btn-secondary-label");
    const footerResume = document.getElementById("footer-resume-link");
    const footerAuditRow = document.getElementById("footer-audit-row");
    const footerAuditLink = document.getElementById("footer-audit-link");
    const casesHeading = document.getElementById("cases-heading");

    if (rec) {
      document.title = `Prepared for ${rec.n} — Kavya Raigandhi | Business Analyst`;
      ctxCo.textContent = `Prepared for ${rec.n} · ${rec.a}`;
      ctxMeta.textContent = `${vcfg.label} · Target role: ${rec.r}`;
      heroEyebrowText.textContent = `Tailored BA brief for ${rec.n} · ${rec.r}`;
      heroHeadline.textContent = vcfg.heroHeadline;
      heroLead.textContent = vcfg.heroLead;
      casesHeading.textContent = `Most relevant case studies for ${rec.n}`;

      const rHref = rec.rf || vcfg.resumeFile;
      btnResume.href = rHref;
      btnResumeLabel.textContent = vcfg.resumeLabel;
      footerResume.href = rHref;

      if (rec.af) {
        btnSecondary.href = rec.af;
        btnSecondary.setAttribute("target", "_blank");
        btnSecondary.setAttribute("rel", "noopener");
        btnSecondaryLabel.textContent = "1-page friction audit (PDF)";
        footerAuditLink.href = rec.af;
        footerAuditLink.textContent = `1-page ${rec.n} friction audit (PDF)`;
        footerAuditRow.classList.remove("hidden");
      } else {
        btnSecondary.href = "#deliverables";
        btnSecondary.removeAttribute("target");
        btnSecondary.removeAttribute("rel");
        btnSecondaryLabel.textContent = "Inspect BA deliverables";
        footerAuditRow.classList.add("hidden");
      }
    } else {
      document.title = "Kavya Raigandhi — Business Analyst Proof-of-Work";
      ctxCo.textContent = "Mumbai Business Analyst brief · Immediate joiner (\u226415 days)";
      ctxMeta.textContent = "3.5 years · Cloud payments, IVR, HealthTech, HR tech, Agile Scrum";
      heroEyebrowText.textContent = "Business Analyst and Product Associate · Mumbai";
      heroHeadline.textContent = "Business Analyst for cloud payments, IVR routing, and Agile product delivery";
      heroLead.textContent =
        "Over 3.5 years across i3 Verticals and Pardy Panda Studios, I owned BRDs, FRDs, Figma wireframes, Jira user stories, and production UAT for cloud digital payments (20,000+ monthly users), healthcare platforms, HR tech, and mobile AI products.";
      casesHeading.textContent = "Selected delivery case studies";
      btnResume.href = "resumes/Kavya_Raigandhi_Resume_Master_Polished.pdf";
      btnResumeLabel.textContent = "Download master resume (PDF)";
      footerResume.href = "resumes/Kavya_Raigandhi_Resume_Master_Polished.pdf";
      btnSecondary.href = "#deliverables";
      btnSecondary.removeAttribute("target");
      btnSecondary.removeAttribute("rel");
      btnSecondaryLabel.textContent = "Inspect BA deliverables";
      footerAuditRow.classList.add("hidden");
    }

    renderCaseStudies(verticalKey, rec ? rec.n : "");
  }

  function setupListeners() {
    const navToggle = document.getElementById("nav-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    if (navToggle && mobileMenu) {
      navToggle.addEventListener("click", () => {
        const isHidden = mobileMenu.classList.toggle("hidden");
        navToggle.setAttribute("aria-expanded", String(!isHidden));
      });
      mobileMenu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mobileMenu.classList.add("hidden");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll(".sim-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderSimulator(btn.dataset.mode));
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".tab-panel").forEach((p) => {
          p.classList.toggle("active", p.id === `panel-${target}`);
        });
      });
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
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
        feedback.textContent = "Link copied";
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
