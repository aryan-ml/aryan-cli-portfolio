document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const output = document.getElementById("terminal-output");
  const input = document.getElementById("command-input");
  const prompt = document.getElementById("prompt");
  const terminal = document.getElementById("terminal");
  const commandPanel = document.getElementById("command-panel");
  const panelClose = document.getElementById("panel-close");
  const startButton = document.getElementById("start-button");
  const asciiArt = document.querySelector(".ascii-art");
  const waveEl = document.getElementById("ascii-wave");
  const portraitTemplate = document.getElementById("whoami-ascii");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  let started = false;
  let cwd = "~";
  let history = [];
  let historyIndex = 0;

  /* ---------------- FILE SYSTEM ---------------- */

  const fs = {
    "~": {
      type: "dir",
      content: {
        home: {
          type: "file",
          content:
`Aryan Agrawal
Computer Vision Researcher / Engineer

B.Tech Computer Science & Engineering (AI/ML)
Lovely Professional University · Minor in Mathematics · Class of 2027
Research Intern, Department of Computer Science, IIT (BHU)

I work on computer vision and deep learning, with a focus on visual
representation learning, model generalisation and robustness.

Two manuscripts under review · Two patent applications filed
Best Poster Award — ICAIIS 2026

Type <span class="command">ls</span> to explore, or <span class="command">cat about</span> for the longer version.`
        },

        about: {
          type: "file",
          content:
`I am an undergraduate in Computer Science at Lovely Professional University,
specialising in Artificial Intelligence and Machine Learning with a minor in
Mathematics.

My work sits around computer vision and deep learning: building data pipelines,
training models, evaluating them on held-out splits, and asking where they fail.
I care about visual representation learning, generalisation and robustness, and
the engineering that makes an experiment reproducible.

I am currently a Research Intern in the Department of Computer Science at
IIT (BHU), working on machine-learning research. Specific project details are
not public while the work is under review.

I am working toward Applied Scientist and Research Engineer roles. I want to
develop and evaluate new methods, reproduce papers, build practical systems,
and publish research as a first author. The longer-term goal is to build
intelligent systems that work under real-world constraints.

Outside research: distance running, swimming, badminton, and NCC.

Links:
  GitHub    <a href="https://github.com/aryan-ml" target="_blank" rel="noopener noreferrer" class="project-link">github.com/aryan-ml</a>
  LinkedIn  <a href="https://www.linkedin.com/in/aryan-agr/" target="_blank" rel="noopener noreferrer" class="project-link">linkedin.com/in/aryan-agr</a>`
        },

        education: {
          type: "file",
          content:
`B.Tech — Computer Science and Engineering
Specialisation: Artificial Intelligence and Machine Learning
Minor: Mathematics
Lovely Professional University, Punjab, India

CGPA: 8.13 / 10
Expected graduation: June 2027

Focus areas: computer vision, deep learning, machine learning and the
mathematics that supports them.`
        },

        research: {
          type: "dir",
          content: {
            overview: {
              type: "file",
              content:
`Research interests

Primary
• Computer Vision
• Deep Learning
• Visual Representation Learning
• Model Generalisation and Robustness

Secondary / reading
• Federated Learning
• World Models
• Generative Models
• Vision Transformers
• Multimodal Learning

Questions I am interested in
• How do visual models behave under distribution shift, limited supervision
  and noise?
• What makes a learned representation transfer beyond the benchmark it was
  trained on?
• How can federated and world-model approaches be evaluated for reliability,
  not just fit?

These are broad research interests, not claims of completed work.
Specific current research details are withheld pending publication.`
            },

            experience: {
              type: "file",
              content:
`Research Intern — Department of Computer Science
IIT (BHU)
2026 – Present

I am contributing to ongoing machine-learning research. The specific project,
datasets, methods and results are not disclosed while the work is under review.

Broader research context
My interests span computer vision, federated learning, world models and robust
learning. My work involves reading and implementing methods, running experiments,
and evaluating results with an eye on generalisation rather than a single
favourable split.

Research practice
• Literature review and method comparison
• Experiment design and implementation
• Quantitative evaluation, error analysis and technical documentation

Public output
• Two manuscripts under review
• Two patent applications filed

This description is intentionally broad to respect publication and filing
constraints.`
            },

            publications: {
              type: "file",
              content:
`Two manuscripts are currently under review.

Titles, venues, authorship positions, datasets and results are withheld until
the review process and publication status permit disclosure.

No preprints or DOI links are published here.`
            }
          }
        },

        projects: {
          type: "dir",
          content: {
            "deepfake-detection": {
              type: "file",
              content:
`DeepFake Detection
Computer Vision · Robust Classification · Video-Level Inference

Problem
Detect face-swapped deepfake videos while keeping the evaluation honest:
faces from the same video must not appear across train, validation and test
splits.

Data and pipeline
• FaceForensics++ (C23) face-swapped videos
• ~33,000 MTCNN-aligned face crops, sampled every fifth frame
• Video-wise train / validation / test split to prevent leakage
• 224×224 preprocessing and a manifest-based data pipeline
• Classical baselines: HOG, PCA and ResNet50 deep features with logistic
  regression, Naive Bayes and random forest
• Two-stage fine-tuned ResNet50 with weighted binary cross-entropy
• Frame probabilities aggregated into video-level decisions with threshold tuning

Held-out test results (49 videos)
Frame-level AUC        0.891
Frame-level accuracy   82.2%
Video-level accuracy   89.8%
Video-level F1         0.839

Metrics are reported at a tuned decision threshold of 0.3. The train AUC was
0.999 against a held-out 0.891. That gap is part of the result: it shows how
quickly this task moves from fitting to generalisation.

What I would improve
• More manipulation types beyond face swapping
• Stronger cross-dataset testing
• Calibration and more robust video aggregation

Code
<a href="https://github.com/aryan-ml/DeepFakeDetection" target="_blank" rel="noopener noreferrer" class="project-link">github.com/aryan-ml/DeepFakeDetection</a>

Report
<a href="https://github.com/aryan-ml/DeepFakeDetection/blob/main/INT_395_Report_Aryan.pdf" target="_blank" rel="noopener noreferrer" class="project-link">INT_395_Report_Aryan.pdf</a>

Demo
<a href="https://deepfake-video-detection.streamlit.app/" target="_blank" rel="noopener noreferrer" class="project-link">Streamlit app</a> <span class="muted">(public access is being restored; sign-in may be required)</span>`
            },

            "visual-sudoku-solver": {
              type: "file",
              content:
`Visual Sudoku Solver
Computer Vision · Digit Recognition · Search

Problem
Read a Sudoku puzzle from a photograph, extract the 9×9 grid, recognise the
printed digits, and solve the puzzle with a visible backtracking process.

Implementation
• OpenCV contour detection, adaptive thresholding and perspective correction
• Grid segmentation into 81 cells with ROI validation
• KNN digit classifier trained on MNIST
• Pixel-count, aspect-ratio and confidence filters to reject bad crops
• Backtracking solver with animated placement and backtracking states
• Tkinter GUI with image upload, edit mode, validation and speed control

Results
The repository reports ~97% KNN accuracy on MNIST. That is a model-level number,
not an end-to-end benchmark; recognition from a photograph depends on image
quality and preprocessing thresholds.

Code
<a href="https://github.com/aryan-ml/Sudoku-Solver-using-KNN-and-Backtracking" target="_blank" rel="noopener noreferrer" class="project-link">github.com/aryan-ml/Sudoku-Solver-using-KNN-and-Backtracking</a>`
            },

            "laser-microphone": {
              type: "file",
              content:
`Laser Microphone
Hardware · Optical Sensing · Signal Capture

Problem
Recover audio from a reflective surface without a microphone in the room.

Implementation
• Custom 3 V laser module powered through an LM2596 step-down converter
• Photodiode pickup of reflected-light intensity changes
• LM386 amplification stage
• AUX audio output; no microphone or recording device in the capture path
• Documented circuit, working principle and Manim explanation

Result
First Place — Technical Exhibition.

Code and media
<a href="https://github.com/aryan-ml/Laser-Microphone" target="_blank" rel="noopener noreferrer" class="project-link">github.com/aryan-ml/Laser-Microphone</a>

Audio sample
<a href="https://voca.ro/1drOPyk8wzLL" target="_blank" rel="noopener noreferrer" class="project-link">voca.ro/1drOPyk8wzLL</a>

Project media
<a href="https://drive.google.com/drive/folders/1l8H-hZZI1A3veK387arMd_2Nyy2kBWVW" target="_blank" rel="noopener noreferrer" class="project-link">Google Drive folder</a>`
            },

            "geofenced-honk-detection": {
              type: "file",
              content:
`Geofenced Honk Event Detection
Embedded Sensing · GPS / Geofencing · Computer Vision

Problem
Identify honk-related events in a real-world setting and trigger video analysis
when a relevant event is detected.

Approach
• Embedded sensing for acoustic event detection
• GPS / geofencing to scope where events are captured
• Event-triggered computer-vision analysis of video
• System design spanning sensing, event logic and vision

Recognition
Best Poster Award — First Prize, Poster Presentation
ICAIIS 2026 — International Conference on AI in Information Security
Lovely Professional University
Poster project: Geofenced Honk Event Detection

Status
The source code is not public. No benchmark numbers are published here.`
            }
          }
        },

        skills: {
          type: "file",
          content:
`Hands-on / implemented
Programming     Python
Deep learning   PyTorch, TensorFlow / Keras, CNNs, ResNet, transfer learning,
                two-stage fine-tuning, weighted losses, augmentation
Computer vision OpenCV, MTCNN, image preprocessing, face extraction, contour
                detection, perspective correction, HOG / PCA features, video-level inference
Machine learning scikit-learn, KNN, logistic regression, Naive Bayes, random forest,
                ROC-AUC, F1, confusion matrices, threshold tuning, leakage-aware splits
Tools           NumPy, Matplotlib, Git / GitHub, Jupyter, Google Colab, Tkinter, Streamlit, Linux CLI

Working knowledge
C++, Pandas, Docker

Research methods
Literature review, experiment design, quantitative evaluation, error analysis,
technical documentation.

Research familiarity — not claimed expertise
Federated learning, world models, generative models, vision transformers,
multimodal learning, generalisation and robustness.

Currently learning
Reproducing computer-vision papers and deepening vision transformers, world
models and federated learning.

Research familiarity means reading and study, not production experience.`
        },

        patents: {
          type: "file",
          content:
`Two patent applications filed.

Titles and technical descriptions remain confidential. These are applications,
not granted patents.`
        },

        achievements: {
          type: "file",
          content:
`Research & Academic
★ <span class="award">Best Poster Award — ICAIIS 2026</span>
  First Prize, Poster Presentation
  International Conference on AI in Information Security
  Lovely Professional University
  Poster project: Geofenced Honk Event Detection

• Two manuscripts under review
• Two patent applications filed

Technical & Competitive
• First Place — Technical Exhibition (Laser Microphone)
• Sixth Place — Binary Blitz Hackathon (300+ teams)

Athletic & Personal
• State-level swimming
• State-level badminton
• NCC 'A' Certificate
• Completed multiple marathons`
        },

        certifications: {
          type: "dir",
          content: {
            "cs50.jpg": {
              type: "cert",
              title: "CS50's Introduction to Programming with Python",
              meta: "Harvard University · 2024",
              src: "assets/certifications/cs50.jpg",
              alt: "CS50 certificate awarded to Aryan Agrawal by Harvard University in 2024",
              width: 1060,
              height: 819,
              verify: ""
            },
            "google-ml-engineer.jpg": {
              type: "cert",
              title: "Preparing for Google Cloud Certification: Machine Learning Engineer",
              meta: "Google Cloud · Coursera · 6 November 2023",
              src: "assets/certifications/google-ml-engineer.jpg",
              alt: "Google Cloud machine learning engineer professional certificate awarded to Aryan Agrawal",
              width: 1200,
              height: 627,
              verify: "https://coursera.org/verify/professional-cert/PE678C24PRPH"
            },
            "supervised-ml.jpg": {
              type: "cert",
              title: "Supervised Machine Learning: Regression and Classification",
              meta: "DeepLearning.AI & Stanford Online · Coursera · 13 November 2025",
              src: "assets/certifications/supervised-ml.jpg",
              alt: "Supervised machine learning course certificate awarded to Aryan Agrawal",
              width: 1200,
              height: 927,
              verify: "https://coursera.org/verify/BSEHCMRW6CYJ"
            }
          }
        },

        resume: {
          type: "file",
          content:
`Resume

<a href="assets/Aryan-Agrawal-Resume.pdf" target="_blank" rel="noopener noreferrer" class="resume-link">Open resume in a new tab</a>

<a href="assets/Aryan-Agrawal-Resume.pdf" download class="resume-link">Download PDF</a>

The website and resume use the same confirmed profile: education, research
experience, aggregate research output, projects, skills and achievements.`
        },

        contact: {
          type: "file",
          content:
`Let's talk

GitHub     <a href="https://github.com/aryan-ml" target="_blank" rel="noopener noreferrer" class="contact-link">github.com/aryan-ml</a>
LinkedIn   <a href="https://www.linkedin.com/in/aryan-agr/" target="_blank" rel="noopener noreferrer" class="contact-link">linkedin.com/in/aryan-agr</a>
Email      <a href="mailto:aryan.agrawal0425@gmail.com" class="contact-link">aryan.agrawal0425@gmail.com</a>

Open to research collaborations and Applied Scientist / Research Engineer
opportunities.

Based in India.

If you are reading this after finding the hidden file, we will probably get along.`
        },

        ".hidden": {
          type: "dir",
          content: {
            "secret.txt": {
              type: "file",
              content:
`Well done, you found the hidden file — though you were not supposed to be here.
Which is exactly why I respect it.

"Curiosity is the real terminal command."
                                      — Aryan

Message me this quote. I appreciate curious minds,
and people who ask "why?".`
            }
          }
        }
      }
    }
  };

  const commands = [
    "ls", "cd", "cat", "pwd", "whoami", "help",
    "clear", "date", "resume", "history", "start"
  ];

  /* ---------------- HELPERS ---------------- */

  function updatePrompt() {
    prompt.textContent = "";
    if (!started) {
      prompt.textContent = ">";
      return;
    }

    const user = document.createElement("span");
    user.className = "highlight-purple";
    user.textContent = "aryan";

    const at = document.createTextNode("@");
    const host = document.createElement("span");
    host.className = "path";
    host.textContent = "local";
    const colon = document.createTextNode(":");
    const path = document.createElement("span");
    path.className = "path";
    path.textContent = cwd;
    const dollar = document.createTextNode("$");

    prompt.append(user, at, host, colon, path, dollar);
  }

  function scrollToLatest(el) {
    requestAnimationFrame(() => {
      const terminalRect = terminal.getBoundingClientRect();
      const elementRect = el.getBoundingClientRect();
      const fitsInView = elementRect.height < terminal.clientHeight * 0.78;

      if (!fitsInView) {
        const target =
          terminal.scrollTop + elementRect.top - terminalRect.top - 12;
        terminal.scrollTop = Math.max(0, target);
        return;
      }

      terminal.scrollTop = terminal.scrollHeight;
    });
  }

  function appendElement(el) {
    output.appendChild(el);
    scrollToLatest(el);
  }

  function addTrusted(html, className = "") {
    const div = document.createElement("div");
    div.className = `output ${className}`.trim();
    div.innerHTML = html;
    appendElement(div);
    return div;
  }

  function addText(text, className = "") {
    const div = document.createElement("div");
    div.className = `output text-output ${className}`.trim();
    div.textContent = text;
    appendElement(div);
    return div;
  }

  function appendSection(title, buildContent, meta = "") {
    const wrapper = document.createElement("div");
    wrapper.className = "output";

    const section = document.createElement("div");
    section.className = "section";

    const heading = document.createElement("div");
    heading.className = "section-title";
    heading.textContent = title;

    section.appendChild(heading);
    buildContent(section);

    if (meta) {
      const metaEl = document.createElement("div");
      metaEl.className = "section-meta";
      metaEl.textContent = meta;
      section.appendChild(metaEl);
    }

    wrapper.appendChild(section);
    appendElement(wrapper);
  }

  function echoCommand(line) {
    const div = document.createElement("div");
    div.className = "output command-echo";
    const promptEcho = prompt.cloneNode(true);
    promptEcho.removeAttribute("id");
    div.appendChild(promptEcho);
    div.appendChild(document.createTextNode(" "));

    const command = document.createElement("span");
    command.className = "command";
    command.textContent = line;
    div.appendChild(command);

    appendElement(div);
  }

  function normalizePath(raw, base = cwd) {
    if (!raw) return base;

    let p;
    if (raw === "~") return "~";
    if (raw.startsWith("~/")) p = raw.slice(2);
    else if (raw.startsWith("/")) p = raw.slice(1);
    else p = `${base === "~" ? "" : base.slice(2)}/${raw}`;

    const parts = [];
    for (const segment of p.split("/")) {
      if (!segment || segment === ".") continue;
      if (segment === "..") {
        if (parts.length) parts.pop();
        continue;
      }
      parts.push(segment);
    }

    return parts.length ? `~/${parts.join("/")}` : "~";
  }

  function getNode(path) {
    if (path === "~") return fs["~"];

    const parts = path.replace(/^~\//, "").split("/");
    let current = fs["~"];

    for (const part of parts) {
      if (!current || current.type !== "dir" || !current.content[part]) {
        return null;
      }
      current = current.content[part];
    }

    return current;
  }

  function getDir(path) {
    const node = getNode(path);
    return node && node.type === "dir" ? node : null;
  }

  function renderFile(name, item) {
    if (item.type === "cert") {
      appendSection(name, (section) => {
        const content = document.createElement("div");
        content.className = "section-content cert-content";

        const title = document.createElement("div");
        title.className = "accent";
        title.textContent = item.title;

        const meta = document.createElement("div");
        meta.className = "section-meta";
        meta.textContent = item.meta;

        const img = document.createElement("img");
        img.className = "cert-image";
        img.src = item.src;
        img.alt = item.alt;
        img.loading = "lazy";
        img.decoding = "async";
        img.width = item.width;
        img.height = item.height;

        content.append(title, meta, img);

        if (item.verify) {
          const verify = document.createElement("div");
          verify.className = "cert-verify";
          const link = document.createElement("a");
          link.href = item.verify;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.className = "project-link";
          link.textContent = "Verify certificate";
          verify.appendChild(link);
          content.appendChild(verify);
        }

        section.appendChild(content);
      });
      return;
    }

    appendSection(name, (section) => {
      const content = document.createElement("div");
      content.className = "section-content";
      content.innerHTML = item.content;
      section.appendChild(content);
    });
  }

  function renderWhoami() {
    const portrait = portraitTemplate ? portraitTemplate.innerHTML : "";

    appendSection("whoami", (section) => {
      const photo = document.createElement("div");
      photo.className = "ascii-photo";
      photo.setAttribute("aria-hidden", "true");
      photo.innerHTML = portrait;
      section.appendChild(photo);

      const content = document.createElement("div");
      content.className = "section-content";
      content.innerHTML =
`Aryan Agrawal
Computer Vision Researcher / Engineer

B.Tech CSE (AI/ML), Lovely Professional University · Minor in Mathematics
Research Intern, Department of Computer Science, IIT (BHU)

I build and evaluate computer-vision systems. My interests are visual
representation learning, model generalisation and robustness, with secondary
reading in federated learning, world models and multimodal learning.

I am working toward Applied Scientist / Research Engineer roles: developing and
evaluating methods, reproducing papers, and building systems that hold up under
real-world constraints.

Off-screen: marathons, swimming, badminton and NCC.`;
      section.appendChild(content);

      const meta = document.createElement("div");
      meta.className = "section-meta";
      meta.textContent = "Status: Research intern · Open to research collaborations\nLocation: India";
      section.appendChild(meta);
    });
  }

  /* ---------------- COMMAND PANEL ---------------- */

  function setPanel(open) {
    commandPanel.classList.toggle("visible", open);
    commandPanel.setAttribute("aria-hidden", String(!open));
    commandPanel.inert = !open;
  }

  function togglePanel() {
    setPanel(!commandPanel.classList.contains("visible"));
  }

  /* ---------------- TAB COMPLETION ---------------- */

  function tabComplete() {
    const value = input.value;
    const lastSpace = value.lastIndexOf(" ");
    const fragment = value.slice(lastSpace + 1);
    const before = value.slice(0, lastSpace + 1);

    if (lastSpace === -1) {
      const matches = commands.filter((command) => command.startsWith(fragment));
      if (matches.length === 1) {
        input.value = `${matches[0]} `;
        input.setSelectionRange(input.value.length, input.value.length);
      } else if (matches.length > 1) {
        addText(matches.join("  "), "muted");
      }
      return;
    }

    const slash = fragment.lastIndexOf("/");
    const dirFragment = slash >= 0 ? fragment.slice(0, slash + 1) : "";
    const prefix = slash >= 0 ? fragment.slice(slash + 1) : fragment;
    const basePath = dirFragment ? normalizePath(dirFragment.replace(/\/$/, "")) : cwd;
    const directory = getDir(basePath);

    if (!directory) return;

    const matches = Object.entries(directory.content)
      .filter(([name]) => name.startsWith(prefix))
      .filter(([name]) => !name.startsWith(".") || prefix.startsWith("."))
      .map(([name, item]) => `${dirFragment}${name}${item.type === "dir" ? "/" : ""}`)
      .sort();

    if (matches.length === 1) {
      input.value = before + matches[0];
      input.setSelectionRange(input.value.length, input.value.length);
    } else if (matches.length > 1) {
      addText(matches.join("  "), "muted");
    }
  }

  /* ---------------- KEYBOARD ---------------- */

  function resetHistoryNavigation() {
    historyIndex = history.length;
  }

  function rememberCommand(line) {
    if (!line) return;
    if (history[history.length - 1] !== line) {
      history.push(line);
    }
    resetHistoryNavigation();
  }

  input.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      tabComplete();
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!started || history.length === 0) return;
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] || "";
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!started || history.length === 0) return;
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }

    if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      output.innerHTML = "";
      return;
    }

    if (event.key === "Escape") {
      setPanel(false);
      return;
    }

    if (event.key !== "Enter") return;

    const value = input.value.trim();
    input.value = "";

    if (!started) {
      if (value === "start") {
        echoCommand("start");
        startSession();
      } else {
        addText("Type start to continue.", "error");
      }
      return;
    }

    if (!value) return;

    rememberCommand(value);
    runCommand(value);
    updatePrompt();
  });

  input.addEventListener("focus", () => {
    requestAnimationFrame(() => {
      input.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  });

  /* ---------------- START ---------------- */

  function startSession() {
    if (started) return;

    started = true;
    document.body.classList.add("started");
    updatePrompt();
    setPanel(false);

    addText(
      "Session started. Type help for the command reference, or cat home for the full introduction.",
      "muted"
    );

    if (finePointer.matches) {
      input.focus();
    }

    requestAnimationFrame(renderWave);
  }

  startButton.addEventListener("click", () => {
    if (started) return;
    echoCommand("start");
    startSession();
  });

  panelClose.addEventListener("click", () => {
    setPanel(false);
    input.focus();
  });

  commandPanel.addEventListener("click", (event) => {
    const row = event.target.closest("[data-command]");
    if (!row) return;

    const command = row.dataset.command;
    if (!started) {
      if (command === "start") {
        echoCommand("start");
        startSession();
      }
      return;
    }

    setPanel(false);
    rememberCommand(command);

    if (command === "help") {
      return;
    }

    echoCommand(command);
    runCommand(command);
    updatePrompt();
    input.focus();
  });

  document.addEventListener("click", (event) => {
    if (!commandPanel.classList.contains("visible")) return;
    if (commandPanel.contains(event.target)) return;
    if (event.target.closest("#start-button")) return;
    setPanel(false);
  });

  /* ---------------- COMMANDS ---------------- */

  function runCommand(cmdLine) {
    const parts = cmdLine.trim().split(/\s+/);
    const command = parts[0];
    const args = parts.slice(1);

    if (!command) return;

    if (command === "ls") {
      const showHidden = args.includes("-a");
      const pathArg = args.find((arg) => !arg.startsWith("-"));
      const target = pathArg ? normalizePath(pathArg) : cwd;
      const directory = getDir(target);

      if (!directory) {
        addText(`ls: cannot access '${pathArg || target}'`, "error");
        return;
      }

      const entries = Object.entries(directory.content)
        .filter(([name]) => showHidden || !name.startsWith("."));

      if (entries.length === 0) {
        addText("(empty directory)", "muted");
        return;
      }

      const line = entries
        .map(([name, item]) => {
          const className = item.type === "dir" ? "directory" : "file";
          const suffix = item.type === "dir" ? "/" : "";
          return `<span class="${className}">${escapeHTML(name)}${suffix}</span>`;
        })
        .join("  ");

      addTrusted(line);
      return;
    }

    if (command === "cd") {
      const target = args[0] || "~";
      const path = normalizePath(target);
      const node = getNode(path);

      if (!node || node.type !== "dir") {
        addText(`cd: no such directory: ${target}`, "error");
        return;
      }

      cwd = path;
      updatePrompt();
      return;
    }

    if (command === "cat") {
      if (!args[0]) {
        addText("cat: missing file", "error");
        return;
      }

      const path = normalizePath(args[0]);
      const node = getNode(path);

      if (!node) {
        addText(`cat: file not found: ${args[0]}`, "error");
        return;
      }

      if (node.type === "dir") {
        addText(`cat: ${args[0]} is a directory`, "error");
        return;
      }

      const name = path.split("/").pop();
      renderFile(name, node);
      return;
    }

    if (command === "pwd") {
      addText(cwd);
      return;
    }

    if (command === "date") {
      addText(new Date().toString());
      return;
    }

    if (command === "history") {
      if (history.length === 0) {
        addText("history: empty", "muted");
        return;
      }
      addText(history.map((line, index) => `${String(index + 1).padStart(3, " ")}  ${line}`).join("\n"), "text-output");
      return;
    }

    if (command === "resume") {
      renderFile("resume", fs["~"].content.resume);
      return;
    }

    if (command === "whoami") {
      renderWhoami();
      return;
    }

    if (command === "help") {
      togglePanel();
      return;
    }

    if (command === "clear") {
      output.innerHTML = "";
      setPanel(false);
      return;
    }

    if (command === "start") {
      addText("Session already started.", "muted");
      return;
    }

    addText(`command not found: ${command}. Type help for commands.`, "error");
  }

  function escapeHTML(value) {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  /* ---------------- ASCII WAVE ---------------- */

  let wavePhase = 0;
  let lastWaveFrame = 0;
  const NAME_END_COL = 46;
  const WAVE_SPEED = 0.2;
  const WAVE_FREQ = 0.36;
  const WAVE_HEIGHT = 1;

  function renderWave(timestamp = 0) {
    if (!started || prefersReducedMotion.matches || document.hidden) {
      waveEl.textContent = "";
      if (started && !prefersReducedMotion.matches) {
        requestAnimationFrame(renderWave);
      }
      return;
    }

    if (timestamp - lastWaveFrame < 85) {
      requestAnimationFrame(renderWave);
      return;
    }
    lastWaveFrame = timestamp;

    const asciiWidth = asciiArt ? asciiArt.getBoundingClientRect().width : 0;
    const charWidth = asciiWidth > 0 ? asciiWidth / NAME_END_COL : 9;
    const terminalStyle = window.getComputedStyle(terminal);
    const horizontalPadding =
      parseFloat(terminalStyle.paddingLeft) + parseFloat(terminalStyle.paddingRight);
    const availableWidth = terminal.clientWidth - horizontalPadding;
    const cols = Math.max(NAME_END_COL, Math.floor(availableWidth / charWidth) - 1);

    const rows = ["", "", ""];
    for (let i = 0; i < NAME_END_COL; i++) {
      rows[0] += " ";
      rows[1] += " ";
      rows[2] += " ";
    }

    for (let x = NAME_END_COL; x < cols; x++) {
      const y = Math.sin(x * WAVE_FREQ + wavePhase) * WAVE_HEIGHT;
      rows[0] += y > 0.6 ? "~" : " ";
      rows[1] += Math.abs(y) <= 0.6 ? "-" : " ";
      rows[2] += y < -0.6 ? "~" : " ";
    }

    waveEl.textContent = rows.join("\n");
    wavePhase += WAVE_SPEED;
    requestAnimationFrame(renderWave);
  }

  prefersReducedMotion.addEventListener("change", () => {
    if (!started) return;
    if (prefersReducedMotion.matches) {
      waveEl.textContent = "";
      return;
    }
    requestAnimationFrame(renderWave);
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && started && !prefersReducedMotion.matches) {
      requestAnimationFrame(renderWave);
    }
  });

  /* ---------------- INITIAL STATE ---------------- */

  setPanel(false);
  updatePrompt();

  if (finePointer.matches) {
    input.focus();
  }
});
