(function () {
  var root = document.documentElement;
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("navMenu");
  var themeToggle = document.getElementById("themeToggle");
  var year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  var activeTitle = "😊 Portfolio | Gaurang Garg";
  var awayTitle = "🙏 Come Back To Portfolio";
  document.title = activeTitle;

  function updateWindowTitle() {
    document.title = document.hidden ? awayTitle : activeTitle;
  }

  document.addEventListener("visibilitychange", updateWindowTitle);
  window.addEventListener("focus", function () {
    document.title = activeTitle;
  });
  window.addEventListener("blur", function () {
    document.title = awayTitle;
  });

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeToggle) {
      var icon = themeToggle.querySelector("i");
      if (icon) {
        icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
      }
    }
  }

  if (themeToggle) {
    setTheme(root.getAttribute("data-theme") || "light");
    themeToggle.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      });
    });
  }

  var typedText = document.getElementById("typedText");
  var phrases = [
    "Quantitative Finance",
    "Risk Management",
    "Portfolio Optimization",
    "Data Analysis",
    "Algorithmic Trading"
  ];

  if (typedText) {
    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function typeLoop() {
      var phrase = phrases[phraseIndex];
      typedText.textContent = phrase.slice(0, charIndex);

      if (!deleting && charIndex < phrase.length) {
        charIndex += 1;
        window.setTimeout(typeLoop, 78);
        return;
      }

      if (!deleting && charIndex === phrase.length) {
        deleting = true;
        window.setTimeout(typeLoop, 1200);
        return;
      }

      if (deleting && charIndex > 0) {
        charIndex -= 1;
        window.setTimeout(typeLoop, 38);
        return;
      }

      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      window.setTimeout(typeLoop, 260);
    }

    typeLoop();
  }

  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("in-view");
    });
  }

  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav-menu a");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  function initNetworkCanvas() {
    var canvas = document.getElementById("networkCanvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    var ctx = canvas.getContext("2d");
    var particles = [];
    var pointer = { x: -1000, y: -1000 };
    var width = 0;
    var height = 0;
    var count = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      var dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      count = Math.max(78, Math.min(156, Math.floor(width / 10)));
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: 1.4 + Math.random() * 2.9
        };
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      var darkMode = root.getAttribute("data-theme") === "dark";
      var lineDistance = darkMode ? 148 : 184;
      var scroll = Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - height));

      particles.forEach(function (p) {
        p.x += p.vx + (darkMode ? scroll * 0.16 : 0);
        p.y += p.vy;

        if (p.x < 0 || p.x > width) {
          p.vx *= -1;
        }
        if (p.y < 0 || p.y > height) {
          p.vy *= -1;
        }

        var dx = p.x - pointer.x;
        var dy = p.y - pointer.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p.x += dx / 76;
          p.y += dy / 76;
        }
      });

      for (var i = 0; i < particles.length; i += 1) {
        for (var j = i + 1; j < particles.length; j += 1) {
          var a = particles[i];
          var b = particles[j];
          var x = a.x - b.x;
          var y = a.y - b.y;
          var distance = Math.sqrt(x * x + y * y);
          if (distance < lineDistance) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = darkMode
              ? "rgba(95, 140, 255," + (1 - distance / lineDistance) * 0.26 + ")"
              : "rgba(70, 86, 105," + (1 - distance / lineDistance) * 0.18 + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particles.forEach(function (p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = darkMode
          ? (p.r > 2.7 ? "rgba(66, 232, 137, 0.86)" : "rgba(159, 190, 255, 0.68)")
          : (p.r > 2.7 ? "rgba(15, 122, 61, 0.56)" : "rgba(52, 69, 91, 0.5)");
        ctx.fill();
      });

      window.requestAnimationFrame(draw);
    }

    window.addEventListener("pointermove", function (event) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    });

    document.addEventListener("mouseleave", function () {
      pointer.x = -1000;
      pointer.y = -1000;
    });

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  initNetworkCanvas();

  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(contactForm);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var message = String(data.get("message") || "").trim();

      if (!name || !email || !message) {
        if (formStatus) {
          formStatus.textContent = "Please complete all fields before sending.";
        }
        return;
      }

      var subject = encodeURIComponent("Portfolio message from " + name);
      var body = encodeURIComponent(message + "\n\nFrom: " + name + "\nEmail: " + email);
      window.location.href = "mailto:gaurang.garg001@umb.edu?subject=" + subject + "&body=" + body;

      if (formStatus) {
        formStatus.textContent = "Your email app should open with the message ready to send.";
      }
    });
  }

  var chatToggle = document.getElementById("chatToggle");
  var chatPanel = document.getElementById("chatPanel");
  var chatClose = document.getElementById("chatClose");
  var chatForm = document.getElementById("chatForm");
  var chatInput = document.getElementById("chatInput");
  var chatLog = document.getElementById("chatLog");
  var chatSuggestions = document.getElementById("chatSuggestions");

  function setChatOpen(open) {
    if (!chatPanel || !chatToggle) {
      return;
    }
    chatPanel.hidden = !open;
    chatToggle.setAttribute("aria-expanded", String(open));
    if (open && chatInput) {
      window.setTimeout(function () {
        chatInput.focus();
      }, 80);
    }
  }

  function addMessage(text, role) {
    if (!chatLog) {
      return null;
    }
    var message = document.createElement("div");
    message.className = "chat-message " + role;
    message.textContent = text;
    chatLog.appendChild(message);
    chatLog.scrollTop = chatLog.scrollHeight;
    return message;
  }

  function addTypingIndicator() {
    if (!chatLog) {
      return null;
    }
    var message = document.createElement("div");
    message.className = "chat-message bot typing";
    message.setAttribute("aria-label", "Bot is thinking");
    message.innerHTML = "<span></span><span></span><span></span>";
    chatLog.appendChild(message);
    chatLog.scrollTop = chatLog.scrollHeight;
    return message;
  }

  function includesAny(text, terms) {
    return terms.some(function (term) {
      return text.indexOf(term) !== -1;
    });
  }

  function matchesAny(text, patterns) {
    return patterns.some(function (pattern) {
      return pattern.test(text);
    });
  }

  function getBotReply(question) {
    var q = question.toLowerCase().replace(/[^a-z0-9+$#.\s-]/g, " ").replace(/\s+/g, " ").trim();

    if (!q) {
      return "Ask me about Gaurang's AI/ML fit, quant projects, skills, experience, education, resume, or contact details.";
    }

    if (matchesAny(q, [/\bhi\b/, /\bhello\b/, /\bhey\b/, /\bwho are you\b/])) {
      return "Hi. I am Gaurang's portfolio bot. I can summarize his fit for quant finance, risk analytics, AI/ML-adjacent roles, projects, experience, education, and contact details.";
    }

    if (includesAny(q, ["thank", "thanks", "appreciate"])) {
      return "Happy to help. For a hiring conversation, the strongest one-line pitch is: Gaurang blends quantitative finance, risk modeling, and data workflows with enough ML/time-series grounding to contribute to finance-aware AI products.";
    }

    if (includesAny(q, ["contact", "email", "phone", "reach", "linkedin", "github"])) {
      return "Contact details:\nEmail: gaurang.garg001@umb.edu\nPhone: +1 (623) 287-6322\nLinkedIn: linkedin.com/in/gaurangumb\nGitHub: github.com/gaurang-quant";
    }

    if (includesAny(q, ["resume", "cv"])) {
      return "Use the Resume button in the header to open Gaurang's latest resume. A recruiter should focus on his quant finance coursework, Felix Advisory portfolio work, risk analytics, and Python/SQL/data visualization stack.";
    }

    if (includesAny(q, ["recruiter", "summary", "pitch", "overview", "introduce", "about him", "tell me about"])) {
      return "Recruiter summary: Gaurang Garg is a quantitative finance professional in Boston with a Master's in Quantitative Finance from UMass Boston and a Finance background from NMIMS. He is strongest across portfolio analytics, risk modeling, market research, Python/SQL workflows, Bloomberg-backed research, and AI/ML-adjacent financial modeling.";
    }

    var asksAi = matchesAny(q, [/\bai\b/, /\bml\b/, /machine learning/, /artificial intelligence/, /deep learning/, /\bllm\b/, /neural/, /lstm/, /modeling lab/]);
    var asksFit = includesAny(q, ["fit", "team", "role", "job", "hire", "join", "engineering", "engineer", "good", "qualified", "part of"]);
    var asksProof = includesAny(q, ["project", "experience", "proof", "evidence", "built", "worked", "portfolio", "show"]);

    if (asksAi && asksProof) {
      return "AI/ML proof: his clearest AI/ML-adjacent work is the Market Signal Modeling Lab, where he applies ARIMA, Kalman filtering, regression, and LSTM concepts to noisy financial time series. The finance edge is also real: VaR/CVaR, stress testing, volatility, drawdown, and portfolio diagnostics give him domain knowledge for AI tools built around markets and risk.";
    }

    if (asksAi && asksFit) {
      return "Yes. He is a strong fit for a finance-aware AI engineering or applied ML team, especially where the product needs market data, risk features, evaluation logic, or model outputs that business users can trust. His best lane is not generic platform engineering yet; it is AI applied to finance, quant research, risk analytics, and decision-support systems.";
    }

    if (asksAi) {
      return "Gaurang's AI story is strongest at the intersection of ML and finance: time-series signals, LSTM concepts, regression, Kalman filters, risk modeling, and data workflows. A great next portfolio addition would be a deployed LLM or ML app that explains portfolio risk or market signals interactively.";
    }

    if (includesAny(q, ["skill", "tech", "tools", "python", "sql", "excel", "power bi", "tableau", "bloomberg"])) {
      return "Core skills: Python, SQL, Excel, Power BI, Tableau, Bloomberg Terminal, time-series modeling, derivatives analytics, risk management, portfolio optimization, backtesting, and equity research. His technical stack fits quant analytics, financial data science, and risk/reporting workflows.";
    }

    if (includesAny(q, ["project", "strategy", "backtest", "quantconnect", "msft", "american express", "amex", "value at risk", "tires", "scrap", "recycl"])) {
      return "Featured projects include:\n1. Portfolio Value at Risk Engine: Historical, Parametric and Monte Carlo VaR, CVaR, Kupiec backtesting, stress tests and a Streamlit dashboard in Python, plus an Excel version (github.com/gaurang-quant).\n2. MSFT stock price evaluation using multivariable regression.\n3. Market Signal Modeling Lab with ARIMA, Kalman filtering, regression, and LSTM concepts.\n4. C++ backtesting engine for trading strategies.\n5. American Express long equity report.\n6. QuantConnect strategies for stop-loss, open-price reversion, and small-cap rebalancing.\n7. Scrap tire circular economy research report.";
    }

    if (includesAny(q, ["experience", "felix", "bank", "intern", "work", "professional"])) {
      return "Experience summary: at Felix Advisory, he managed portfolio analysis for $15M in exposure, built mean-variance optimization views, evaluated volatility, beta, Sharpe, Sortino, and drawdown, and used Bloomberg/PitchBook for equity research. He also worked in finance administration at South Asian Workers Center and as a Financial and Risk Analyst Intern at AU Small Finance Bank.";
    }

    if (includesAny(q, ["education", "degree", "school", "university", "umass", "nmims", "coursework"])) {
      return "Education: Master's in Quantitative Finance from University of Massachusetts Boston and Bachelor's in Finance from NMIMS. Relevant coursework includes derivatives, stochastic calculus, fixed income, risk management, VaR/CVaR, stress testing, financial modeling, probability, and macroeconomics.";
    }

    if (includesAny(q, ["risk", "var", "cvar", "portfolio", "optimization", "drawdown", "sharpe", "sortino"])) {
      return "Risk and portfolio strength: Gaurang has worked with VaR/CVaR, stress testing, volatility, beta, Sharpe ratio, Sortino ratio, maximum drawdown, mean-variance optimization, and portfolio diagnostics. His Portfolio Value at Risk Engine on GitHub (Python and Excel) shows this work end to end. That makes him especially credible for risk analytics and portfolio intelligence roles.";
    }

    if (includesAny(q, ["location", "language", "languages", "boston", "french", "hindi"])) {
      return "Profile facts: Gaurang is based in Boston, MA and works in English, Hindi, and French. His core lanes are quant finance, risk, data, and market research.";
    }

    if (includesAny(q, ["certification", "certificate", "bloomberg", "power bi", "options", "advanced sql"])) {
      return "Selected certifications include Bloomberg, Bloomberg ESG, Data Analysis in Excel, Options Trading in Excel, Introduction to Power BI, and Advanced SQL.";
    }

    if (asksFit) {
      return "He is strongest for roles where finance, markets, data, and modeling overlap: quant analyst, risk analyst, financial data analyst, portfolio analytics, equity research, and finance-aware AI/ML roles. For pure backend AI platform roles, he should add more deployed ML/LLM systems to show production depth.";
    }

    return "I can answer that from a few angles: AI/ML fit, quant projects, risk modeling, skills, experience, education, resume, or contact. Try asking: \"What AI/ML proof does he have?\" or \"Summarize him for a recruiter.\"";
  }

  function submitChatQuestion(question) {
    var cleanQuestion = String(question || "").trim();
    if (!cleanQuestion) {
      return;
    }
    addMessage(cleanQuestion, "user");
    var typing = addTypingIndicator();
    window.setTimeout(function () {
      if (typing && typing.parentNode) {
        typing.parentNode.removeChild(typing);
      }
      addMessage(getBotReply(cleanQuestion), "bot");
    }, 260);
  }

  if (chatToggle) {
    chatToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      setChatOpen(chatPanel ? chatPanel.hidden : true);
    });
  }

  if (chatClose) {
    chatClose.addEventListener("click", function (event) {
      event.stopPropagation();
      setChatOpen(false);
    });
  }

  if (chatPanel) {
    chatPanel.addEventListener("click", function (event) {
      event.stopPropagation();
    });
  }

  document.addEventListener("click", function () {
    if (chatPanel && !chatPanel.hidden) {
      setChatOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && chatPanel && !chatPanel.hidden) {
      setChatOpen(false);
    }
  });

  if (chatSuggestions) {
    chatSuggestions.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.matches("button[data-question]")) {
        setChatOpen(true);
        submitChatQuestion(target.getAttribute("data-question"));
      }
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", function (event) {
      event.preventDefault();
      submitChatQuestion(chatInput.value);
      chatInput.value = "";
    });
  }
})();
