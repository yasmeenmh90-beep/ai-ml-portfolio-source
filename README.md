<div align="center">

<img src="https://yasmeenazmat.com/favicon-192.png" alt="YA — AI/ML Engineering Portfolio identity" width="92" />

### ✦ SOURCE ARCHIVE / AUTHORIZED REVIEW

# From Projects to Proof
### AI/ML Engineering Portfolio · Private Source & Reproduction Guide

**A production-deployed engineering portfolio, documented for reproducible inspection and FlyRank technical review.**

[![Visibility](https://img.shields.io/badge/ACCESS-PRIVATE_REVIEW-8b5cf6?style=flat-square)](https://github.com/yasmeenmh90-beep/ai-ml-portfolio-source)
[![Website](https://img.shields.io/badge/PORTFOLIO-LIVE-ec4899?style=flat-square)](https://yasmeenazmat.com/)
[![Stack](https://img.shields.io/badge/STACK-HTML_%C2%B7_CSS_%C2%B7_JS-334155?style=flat-square)](#02--architecture--package)
[![FlyRank](https://img.shields.io/badge/IMPACT_PROJECT-ACCEPTED-22c55e?style=flat-square)](https://internship.flyrank.ai/)

**Yasmeen Azmat Ali** · FlyRank General AI Fluency · 2026

[**Live Website ↗**](https://yasmeenazmat.com/) &nbsp;·&nbsp;
[**Narrated Demo ↗**](https://www.youtube.com/watch?v=45gVlp1G5Wk) &nbsp;·&nbsp;
[**Public Documentation ↗**](https://github.com/yasmeenmh90-beep/flyrank-ai-fluency-portfolio-docs) &nbsp;·&nbsp;
[**Final Evidence ↗**](https://github.com/yasmeenmh90-beep/flyrank-ai-fluency-portfolio-docs/blob/main/FINAL_SUBMISSION_INDEX.md)

</div>

---

![YA portfolio hero illustration — Build, Learn, Create, Make an Impact](https://yasmeenazmat.com/assets/neon-ai-innovation-interface.webp)

> **Repository boundary.** This is the **private source-review repository for the portfolio at [yasmeenazmat.com](https://yasmeenazmat.com/)**. The separate [NEXA engineering case study](https://github.com/yasmeenmh90-beep/nexa-ai-operations-assistant) is **not part of this package**. A GitHub invitation is required before reviewers can access the private archive.

### Contents

[01 · Project overview](#01--project-overview) · [02 · Architecture & package](#02--architecture--package) · [03 · Local setup](#03--reproduce-the-static-site) · [04 · Verification](#04--verification--evaluation) · [05 · Known limitations](#05--limitations--trust-boundaries) · [06 · FlyRank review](#06--flyrank-review-status) · [07 · Reviewer access](#07--grant-access-to-an-authorized-reviewer)

---

## 01 · Project Overview

| Detail | Description |
|:---|:---|
| **Project** | From Projects to Proof — AI/ML Engineering Portfolio |
| **Purpose** | Present projects, engineering decisions and verifiable evidence in one accessible destination |
| **Audience** | Recruiters, technical reviewers, engineering teams and collaborators |
| **Website** | [yasmeenazmat.com ↗](https://yasmeenazmat.com/) |
| **Implementation** | Static HTML, CSS and JavaScript with local assets |
| **Hosting** | Netlify, with custom domain |
| **Source distribution** | Private ZIP, available to approved reviewers |
| **Documentation** | [Public portfolio technical case study ↗](https://github.com/yasmeenmh90-beep/flyrank-ai-fluency-portfolio-docs/blob/main/README.md) |
| **Demo** | [3:07 narrated live portfolio walkthrough ↗](https://www.youtube.com/watch?v=45gVlp1G5Wk) |

### The engineering story

**Problem → What I Did → What Came of It**

Engineering projects were spread across repositories and demonstrations. I built a responsive portfolio that organizes my work into accessible project stories, provides supporting links, and makes my technical direction easier to evaluate. The finished site is publicly deployed; this private repository provides a route for authorized source inspection.

---

## 02 · Architecture & Package

### How the portfolio is delivered

```mermaid
flowchart TD
    A[Visitor browser] --> B[yasmeenazmat.com]
    B --> C[Netlify static hosting]
    C --> D[HTML / CSS / JavaScript]
    D --> E[Responsive project and profile pages]
    E --> F[GitHub repositories and live demos]
    E --> G[Certificates, CV and contact actions]
    H[Private source ZIP] --> I[Authorized local review]
    I --> J[Python HTTP server]
    J --> K[Local browser preview]
```

### Repository contents

| File | Role |
|:---|:---|
| [`Yasmeen_Portfolio_Site.zip`](Yasmeen_Portfolio_Site.zip) | Uploaded source package for approved reviewers |
| `README.md` | Technical overview, setup, evidence and review instructions |

The **extracted folder**, as shown in the owner's October 14 Finder screenshot, has the following structure:

```text
Yasmeen_Portfolio_Site/
├── index.html             # Site entry point
├── style.css              # Responsive styles
├── script.js              # Browser interactions
├── assets/                # Images, project visuals and other assets
├── favicon.ico
├── favicon-192.png
├── _headers               # Netlify hosting headers
├── robots.txt
├── sitemap.xml
└── *.txt                  # Build and optimization notes
```

> **Scope:** The extracted structure is supported by the supplied folder view and project files. This repository currently stores a ZIP, not an expanded Git-tracked source tree. The exact contents of the uploaded ZIP have **not** been independently compared with the live deployment.

---

## 03 · Reproduce the Static Site

### Prerequisites

- **Python 3** (to serve local files over HTTP).
- A modern browser such as Chrome, Safari, Firefox or Edge.
- An authorized GitHub account with access to this private repository.
- The uploaded ZIP extracted to a directory containing `index.html`.

No Node.js build, `npm install`, API key or running backend is required for the documented **static preview procedure**.

### Step 1 — Download and extract

Open [`Yasmeen_Portfolio_Site.zip`](Yasmeen_Portfolio_Site.zip) from this private repository and extract its contents. Locate the directory where `index.html`, `style.css` and `script.js` are together.

### Step 2 — Run the local HTTP server

Open Terminal in that directory:

```bash
python3 --version
python3 -m http.server 8000
```

### Step 3 — Open the site

Navigate to **http://localhost:8000/**.

If port 8000 is occupied, use `python3 -m http.server 8001` and visit **http://localhost:8001/** instead. Stop the local server with **Ctrl+C**.

### Step 4 — Run the reviewer smoke test

| Check | Expected observation |
|:---|:---|
| Homepage | Main portfolio loads without missing page assets |
| Layout | Content adapts at desktop, tablet and mobile widths |
| Navigation | Section links go to their corresponding content |
| Projects | Cards and filters display the relevant work |
| Evidence | GitHub and available live-demo links open their intended destinations |
| Certifications / CV | Relevant links and download action are present |
| Browser console | Review errors and distinguish blocked third-party/network resources from local code problems |
| Contact | Inspect the form and validation; test **actual submission** on the Netlify deployment, not the Python preview |

**Deployment-specific behavior:** Netlify Forms processing, `_headers`, HTTPS, custom-domain DNS and any platform-side redirects are **not recreated** by Python's built-in HTTP server. Comparing local files with the live deployment does not establish identical hosting behavior.

---

## 04 · Verification & Evaluation

### Previously recorded portfolio results

| Measurement | Recorded value | Evidence boundary |
|:---|---:|:---|
| Desktop PageSpeed performance | **98 / 100** | Earlier reported portfolio run |
| Mobile PageSpeed performance | **71–72 / 100** | Earlier reported portfolio run |
| Accessibility | **100 / 100** | Earlier recorded automated audit |
| Best Practices | **100 / 100** | Earlier recorded automated audit |
| SEO | **100 / 100** | Earlier recorded automated audit |
| Local asset references | **15 / 15 resolved** | Earlier static inspection |
| Internal section anchors | **16 inspected; 0 unresolved** | Earlier static inspection |
| Nonempty image alt text | **10 / 10** | Earlier static inspection |

These recorded results apply to the **previously evaluated portfolio version**. They are **not fresh results for the final deployed build**. They are distinct from the **NEXA Lighthouse** results, which belong in the separate NEXA repository.

### Reproducibility record

| Review activity | Current evidence | Status |
|:---|:---|:---|
| Source package uploaded | `Yasmeen_Portfolio_Site.zip` appears in private repository | **Available** |
| Static entry point and file layout | Owner-supplied Finder screenshot | **Observed** |
| Setup procedure | Python 3 HTTP-server steps above | **Documented** |
| Portfolio functional checks | Owner reports earlier local and deployed-site testing | **Owner-reported** |
| Independent reproduction of exact uploaded ZIP | No external reviewer run supplied | **Not confirmed** |
| Exact ZIP-to-live deployment parity | No file-level parity record supplied | **Not confirmed** |
| Sensitive-content / secret scan before invitation | No completed scan documented | **To verify** |
| Netlify hosting configuration parity | Not reproduced by a basic Python server | **Separate review required** |

> **Testing integrity:** Previously performed owner tests are acknowledged. The absence of an independent ZIP reproduction log should not be mistaken for an assertion that the owner never tested the site.

### Narrated demonstration

[**Watch the 3:07 portfolio demonstration ↗**](https://www.youtube.com/watch?v=45gVlp1G5Wk)

The recorded walkthrough covers the portfolio's presentation, project exploration, supporting engineering links and contact functionality; it also documents the decision to emphasize **evidence over claims** and explains the **mobile performance limitation**. This video shows the **portfolio**, not NEXA.

---

## 05 · Limitations & Trust Boundaries

- **Private source:** The public documentation repository alone does not provide runnable source files; approved reviewers need access to this private package.
- **Reproduction evidence:** A third-party reproduction of the exact uploaded ZIP has not been logged here.
- **Hosting differences:** The static local server cannot emulate Netlify Forms, DNS, redirects or all deployment headers.
- **Versioned measurements:** Historical PageSpeed results must not be presented as a final-build benchmark.
- **Scope:** This archive covers the **portfolio**, not private NEXA accounts, n8n credentials or agent services.
- **Credential hygiene:** Never add tokens, passwords, private environment files or personal account exports to the archive or a public screenshot.

---

## 06 · FlyRank Review Status

**Evidence snapshot: October 14, 2026** — portal screenshots, not a live portal status check.

| Item | Latest shown status |
|:---|:---|
| General AI Fluency assignment progress | **25 / 26** |
| Machine Learning assignment progress | **10 / 10** |
| AI Fluency impact project | **Accepted** |
| AI Fluency certificate | **Issued** |
| Week 8 · Show It / Tell the Story | **Submitted** |
| Week 8 · The Plan to Keep Building | **Submitted** |
| Week 8 · Documentation and Demo Video (FL-09) | **Not started in the latest supplied portal screenshot** |

The FL-09 deliverables exist, but **having a README and video does not automatically submit them to the separate assignment**.

**For FL-09, provide:** [portfolio documentation](https://github.com/yasmeenmh90-beep/flyrank-ai-fluency-portfolio-docs/blob/main/README.md), [3:07 demo](https://www.youtube.com/watch?v=45gVlp1G5Wk), and this private-source link **only after reviewer access is arranged**.

---

## 07 · Grant Access to an Authorized Reviewer

1. Request the FlyRank reviewer's **official GitHub username** through a trusted FlyRank channel.
2. First inspect the ZIP for secrets and personal information. Remove any material that the reviewer does not require.
3. Open **Settings → Collaborators and teams / Collaborators → Add people** in this private repository.
4. Invite the confirmed GitHub account and ask the reviewer to accept the invitation.
5. Verify access in GitHub's collaborator settings. After the review, remove access if no longer needed.

**Important:** Sharing a private repository URL by itself **does not give a reviewer permission to open it**. The repository should remain private.

---

<div align="center">

### Built with care · Evaluated with evidence · Presented with transparency

[**Portfolio ↗**](https://yasmeenazmat.com/) · [**Public Documentation ↗**](https://github.com/yasmeenmh90-beep/flyrank-ai-fluency-portfolio-docs) · [**Final Evidence Index ↗**](https://github.com/yasmeenmh90-beep/flyrank-ai-fluency-portfolio-docs/blob/main/FINAL_SUBMISSION_INDEX.md)

<sub>© 2026 Yasmeen Azmat Ali · Authorized technical review copy</sub>

</div>
