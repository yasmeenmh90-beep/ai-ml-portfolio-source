# AI/ML Engineering Portfolio — Private Source

**Private review copy · FlyRank General AI Fluency**

**Deployed portfolio:** https://yasmeenazmat.com/  
**Public documentation and evidence:** https://github.com/yasmeenmh90-beep/flyrank-ai-fluency-portfolio-docs  
**Narrated portfolio demonstration:** https://www.youtube.com/watch?v=45gVlp1G5Wk

## Purpose and access

This is a **private** repository for the source package of my AI/ML engineering portfolio. It is separate from the [NEXA engineering case-study repository](https://github.com/yasmeenmh90-beep/nexa-ai-operations-assistant). FlyRank reviewers can be added as named GitHub collaborators when their official GitHub usernames are known and verified.

## Current contents

- `Yasmeen_Portfolio_Site.zip` — user-uploaded portfolio package.
- `README.md` — review guide.

**Reproducibility status: source archive available and local setup documented. The project owner reports having tested the portfolio previously; a fresh reviewer reproduction and exact archive-to-deployment parity have not been independently verified.** The source has been uploaded as a ZIP; the repository does not yet expose an extracted file tree, and its exact startup instructions have not been confirmed from an inspected archive. The commands below are **inspection steps**, not a claim that the build succeeds.

## Reproducible local setup — static portfolio

The project owner's extracted-folder screenshot (14 October 2026) shows a conventional static website with the following root files:

```text
Yasmeen_Portfolio_Site/
├── index.html
├── style.css
├── script.js
├── assets/
├── favicon.ico
├── favicon-192.png
├── _headers
├── robots.txt
├── sitemap.xml
└── additional optimization notes (.txt)
```

**Requirements:** a computer with Python 3 and a modern browser. No `npm install`, Node.js, React build, API key or backend is needed for the observed static-file layout.

### Steps for an authorized reviewer

1. Sign in to GitHub with the account granted access to this private repository.
2. Download the `Yasmeen_Portfolio_Site.zip` archive and extract it.
3. Open Terminal in the extracted `Yasmeen_Portfolio_Site` directory containing `index.html`.
4. Start a local HTTP server:

   ```bash
   python3 -m http.server 8000
   ```

5. Visit **http://localhost:8000/** in a browser. Leave Terminal open while testing.
6. Inspect the homepage, featured projects, project filtering, responsive navigation, images, certificates, contact links, and browser console. Compare the content against **https://yasmeenazmat.com/**.
7. Stop the server with **Ctrl+C**.

**Alternative port:** If port 8000 is already occupied, run `python3 -m http.server 8001` and open `http://localhost:8001/`.

**Hosting note:** Python's basic local server does not reproduce every Netlify-specific behavior; `_headers` rules and domain-level redirects/security policy must be assessed separately on the deployed site. Links tied to the live domain may behave differently on localhost.

### Reproducibility verification record

| Check | Status | Evidence |
|---|---|---|
| Root files and static entry point | **Observed** | User-provided Finder screenshot, 14 October 2026 |
| Minimum local preview procedure | **Documented** | Python 3 HTTP server command above |
| ZIP archive and source code independently inspected | **Not yet verified** | Folder screenshot, not file-by-file inspection |
| Local site started successfully | **Owner reports previous testing** | No fresh terminal output or independent reviewer reproduction supplied |
| All assets and interactions match deployment | **Owner reports prior functional testing; exact ZIP parity unverified** | The supplied testing records do not establish byte-for-byte deployment parity |
| Secret scan / sensitive content review | **Pending** | Verify archive before sharing access |
| Netlify deployment configuration parity | **Not yet tested** | Deployed headers and redirects require separate checks |

> **Accuracy statement:** This procedure is based on the visible static folder structure. The owner reports previous testing, but an independent reproduction of this exact ZIP has not been recorded. The full source remains in the private ZIP, and the repository's public documentation separately describes limitations and historical evaluation results.

## FlyRank assignment status — portal screenshots, 14 October 2026

These are the **portal's displayed assignment counts**, not additional independent software-test results.

| Track / item | Portal display | What this means |
|---|---|---|
| General AI Fluency | **25 / 26** | One item remains outstanding in the shown view |
| Machine Learning | **10 / 10** | All ten assignments shown as submitted/completed in the plan |
| Week 8 — Documentation and Demo Video (FL-09) | **Not started** | Needs a portal submission despite existing portfolio README and 3:07 recorded video |
| Week 8 — Show It / Tell the Story | **Submitted** | Awaiting any separate review outcome |
| Week 8 — The Plan to Keep Building | **Submitted** | Reminder and next NEXA case-study plan recorded |
| Week 7 — Break Your Own Site / Plant Your Flag | **Submitted** | The screenshot shows these submitted, not fresh completion approval |
| AI Fluency impact project | **Previously accepted** | Separate from this outstanding assignment |
| AI Fluency completion credential | **Previously issued** | Does not automatically mark FL-09 submitted |

The **3:07 narrated demonstration is of the AI/ML portfolio, not NEXA**. The NEXA public case study and its test results belong in a separate repository. Keep FL-09's portfolio evaluation (historical PageSpeed desktop 98, mobile 71–72; earlier static-link checks) distinct from NEXA Lighthouse 100/96/100/100.

**Next action:** Submit the portfolio-specific README and video under the still-open FL-09 assignment, then confirm its portal status changes. Prior evidence in a different assignment is not a substitute for completing this entry.

---

## Evaluation and limits

The public FlyRank documentation describes the portfolio case study, narrated video, user testing and historical performance observations. **Those observations do not independently establish that this ZIP reproduces the current deployed build.** The 3:07 video concerns the portfolio; it is not a NEXA workflow video.

**This private repository is for source review, not for hosting the public NEXA agent, publishing personal integrations or sharing unrestricted credentials.**

## Grant FlyRank reviewers access

1. Get the reviewer's **official GitHub username** through FlyRank's trusted channel.
2. In this private repository, go to **Settings → Collaborators and teams** (or **Collaborators**) → **Add people**.
3. Invite the verified account. The reviewer must **accept** the invitation.
4. Confirm access through GitHub's collaborator list, and revoke it after the review if appropriate.

A private repository URL alone **does not grant access**. Do not switch the repository to Public solely for a review.

**Author:** Yasmeen Azmat Ali · October 2026
