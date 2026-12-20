(function () {
  const THEME_KEY = "nvn-theme";
  const app = document.getElementById("app");
  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const themeToggle = document.getElementById("theme-toggle");
  const searchForm = document.getElementById("header-search");

  const state = {
    corpus: null,
    pagesByRoute: new Map(),
    findingsById: new Map(),
  };

  function preferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  applyTheme(preferredTheme());
  themeToggle.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  navToggle.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.getElementById("skip-link").addEventListener("click", function (event) {
    event.preventDefault();
    app.focus();
  });

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const q = document.getElementById("header-q").value.trim();
    location.hash = q ? "#/search?q=" + encodeURIComponent(q) : "#/search";
  });

  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#/, "") || "/";
    const [pathPart, queryPart] = raw.split("?");
    const path = pathPart.startsWith("/") ? pathPart : "/" + pathPart;
    const params = new URLSearchParams(queryPart || "");
    return { path: path.replace(/\/+$/, "") || "/", params: params };
  }

  function setCurrentNav(path) {
    const links = nav.querySelectorAll("a");
    links.forEach(function (link) {
      const href = link.getAttribute("href") || "";
      const target = href.replace(/^#/, "") || "/";
      const active =
        target === path ||
        (target !== "/" && path.startsWith(target + "/")) ||
        (target === "/explorer" && path.startsWith("/findings"));
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findingById(id) {
    return state.findingsById.get(id);
  }

  function pageLink(route, label) {
    return '<a href="#' + route + '">' + escapeHtml(label) + "</a>";
  }

  function statusChip(status) {
    const cls = status === "kept" || status === "contested" || status === "dropped" ? status : "";
    return '<span class="status ' + cls + '">' + escapeHtml(status) + "</span>";
  }

  function renderHome() {
    const featured = state.corpus.featured;
    const counts = state.corpus.meta.counts;
    return (
      '<section class="hero">' +
      "<div>" +
      '<p class="kicker">Behavioral genetics ledger</p>' +
      "<h2>Human nature, animal nature, and nature vs nurture</h2>" +
      '<p class="lede">A reading room for the sourced wiki and the 60-row findings ledger. Every number on this site is taken from <code>research/findings.tsv</code> or a wiki page compiled from that research.</p>' +
      '<div class="meta-row">' +
      '<span class="chip">' + counts.findings + " ledger rows</span>" +
      '<span class="chip">' + counts.sources + " sources</span>" +
      '<span class="chip">' + counts.entities + " people</span>" +
      '<span class="chip">' + counts.concepts + " concepts</span>" +
      '<span class="chip">' + counts.syntheses + " syntheses</span>" +
      "</div></div>" +
      '<aside class="stat-panel"><h3>Ledger snapshot</h3>' +
      featured.snapshot
        .map(function (item) {
          return (
            '<div class="stat"><b>' +
            escapeHtml(item.value) +
            "</b><span>" +
            pageLink(item.route, item.label) +
            "</span></div>"
          );
        })
        .join("") +
      "</aside></section>" +
      '<section class="section"><h2>Measured heritability</h2>' +
      "<p>Twin studies report heritability as a share of observed variation on a named estimator. The figures below are the ledger claims, with locators on the source pages.</p>" +
      '<div class="cards">' +
      featured.heritability
        .map(function (card) {
          return (
            '<article class="card"><p class="kicker">' +
            escapeHtml(card.kicker) +
            "</p><h3>" +
            escapeHtml(card.title) +
            "</h3><p>" +
            escapeHtml(card.body) +
            '</p><p class="cite">' +
            pageLink(card.route, card.cite) +
            "</p></article>"
          );
        })
        .join("") +
      "</div></section>" +
      '<section class="section"><h2>Twin versus DNA heritability</h2>' +
      "<p>Cognitive-domain twin heritability and common-variant SNP heritability are different printed numbers. The arithmetic gap is recorded in the ledger and stays unverified as a printed source figure.</p>" +
      '<div class="bars">' +
      featured.gap
        .map(function (row) {
          return (
            '<div class="bar-row"><span>' +
            escapeHtml(row.label) +
            '</span><div class="track"><div class="fill ' +
            row.tone +
            '" style="width:' +
            row.width +
            '%"></div></div><em>' +
            escapeHtml(row.value) +
            "</em></div>"
          );
        })
        .join("") +
      "</div>" +
      '<p class="cite">' +
      featured.gapNote +
      "</p></section>" +
      '<section class="section"><h2>Primate comparison experiments</h2>' +
      "<p>Human children, chimpanzees, orangutans, and capuchins were compared on named tasks. The ledger keeps the printed contrasts and drops unread figure percentages.</p>" +
      '<div class="cards">' +
      featured.primates
        .map(function (card) {
          return (
            '<article class="card"><p class="kicker">' +
            escapeHtml(card.kicker) +
            "</p><h3>" +
            escapeHtml(card.title) +
            "</h3><p>" +
            escapeHtml(card.body) +
            '</p><p class="cite">' +
            pageLink(card.route, card.cite) +
            "</p></article>"
          );
        })
        .join("") +
      "</div></section>" +
      '<section class="section"><h2>Enter the wiki</h2>' +
      '<div class="cards">' +
      '<article class="card"><h3>' +
      pageLink("/syntheses/brief-questions", "Brief questions") +
      "</h3><p>Eight research questions with KEEP locators, contested splits, and dropped dead ends.</p></article>" +
      '<article class="card"><h3>' +
      pageLink("/explorer", "Findings explorer") +
      "</h3><p>Filter the real findings.tsv rows by status, question, cycle, and text.</p></article>" +
      '<article class="card"><h3>' +
      pageLink("/index", "Wiki index") +
      "</h3><p>Sources, concepts, entities, and syntheses as indexed by the research wiki.</p></article>" +
      "</div></section>"
    );
  }

  function uniqueValues(rows, key) {
    return Array.from(new Set(rows.map(function (row) { return row[key]; }))).sort();
  }

  function renderExplorer(params) {
    const rows = state.corpus.findings;
    const status = params.get("status") || "all";
    const question = params.get("question") || "all";
    const cycle = params.get("cycle") || "all";
    const q = (params.get("q") || "").trim().toLowerCase();
    const filtered = rows.filter(function (row) {
      if (status !== "all" && row.status !== status) return false;
      if (question !== "all" && String(row.question_n) !== question) return false;
      if (cycle !== "all" && String(row.cycle) !== cycle) return false;
      if (!q) return true;
      const hay = [row.id, row.claim, row.locator, row.note, row.source_url, row.gate, row.pageTitle, row.pageSlug].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    function optionList(values, current) {
      return ['<option value="all">All</option>']
        .concat(
          values.map(function (value) {
            return (
              '<option value="' +
              escapeHtml(value) +
              '"' +
              (String(current) === String(value) ? " selected" : "") +
              ">" +
              escapeHtml(value) +
              "</option>"
            );
          })
        )
        .join("");
    }

    return (
      '<div class="page-head"><p class="crumbs">' +
      pageLink("/", "Overview") +
      " / Explorer</p><h2>Findings explorer</h2>" +
      "<p>These are the " +
      rows.length +
      " rows in <code>research/findings.tsv</code>. Status is the ledger status. Migration gates come from the legacy claim inventory.</p></div>" +
      '<form class="filters" id="explorer-form">' +
      '<label class="field">Search<input type="search" name="q" value="' +
      escapeHtml(params.get("q") || "") +
      '" placeholder="Claim, locator, or ID"></label>' +
      '<label class="field">Status<select name="status">' +
      optionList(["kept", "contested", "dropped"], status) +
      "</select></label>" +
      '<label class="field">Question<select name="question">' +
      optionList(uniqueValues(rows, "question_n"), question) +
      "</select></label>" +
      '<label class="field">Cycle<select name="cycle">' +
      optionList(uniqueValues(rows, "cycle"), cycle) +
      "</select></label>" +
      '<button class="icon-btn" type="submit">Apply filters</button>' +
      "</form>" +
      "<p>" +
      filtered.length +
      " matching rows</p>" +
      (filtered.length
        ? '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Status</th><th>Q</th><th>Claim</th><th>Locator</th></tr></thead><tbody>' +
          filtered
            .map(function (row) {
              return (
                "<tr><td>" +
                pageLink("/findings/" + row.id, row.id) +
                "</td><td>" +
                statusChip(row.status) +
                "</td><td>" +
                escapeHtml(row.question_n) +
                '</td><td class="claim">' +
                escapeHtml(row.claim) +
                "</td><td>" +
                escapeHtml(row.locator) +
                "</td></tr>"
              );
            })
            .join("") +
          "</tbody></table></div>"
        : '<div class="empty">No ledger rows match those filters.</div>')
    );
  }

  function renderFinding(id) {
    const row = findingById(id);
    if (!row) return '<div class="empty">No ledger row named ' + escapeHtml(id) + ".</div>";
    return (
      '<div class="page-head"><p class="crumbs">' +
      pageLink("/", "Overview") +
      " / " +
      pageLink("/explorer", "Explorer") +
      " / " +
      escapeHtml(row.id) +
      "</p><h2>" +
      escapeHtml(row.id) +
      "</h2><div class=\"meta-row\">" +
      statusChip(row.status) +
      '<span class="chip">Question ' +
      escapeHtml(row.question_n) +
      "</span>" +
      '<span class="chip">Cycle ' +
      escapeHtml(row.cycle) +
      "</span>" +
      (row.gate ? '<span class="chip">' + escapeHtml(row.gate) + "</span>" : "") +
      "</div></div>" +
      '<article class="prose"><p>' +
      escapeHtml(row.claim) +
      "</p>" +
      "<h3>Locator</h3><p>" +
      escapeHtml(row.locator) +
      "</p>" +
      "<h3>Source</h3><p><a href=\"" +
      escapeHtml(row.source_url) +
      '" rel="noopener noreferrer">' +
      escapeHtml(row.source_url) +
      "</a></p>" +
      "<h3>Tier and note</h3><p>" +
      escapeHtml(row.source_tier) +
      ". " +
      escapeHtml(row.note) +
      "</p>" +
      (row.pageRoute
        ? "<p>Wiki page: " + pageLink(row.pageRoute, row.pageTitle || row.pageRoute) + "</p>"
        : "") +
      "</article>"
    );
  }

  function highlight(text, query) {
    const safe = escapeHtml(text);
    if (!query) return safe;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(escaped, "ig"), function (match) {
      return "<mark>" + match + "</mark>";
    });
  }

  function renderSearch(params) {
    const q = (params.get("q") || "").trim();
    const type = params.get("type") || "all";
    const query = q.toLowerCase();
    const docs = state.corpus.searchDocs.filter(function (doc) {
      if (type !== "all" && doc.type !== type) return false;
      if (!query) return true;
      return doc.haystack.indexOf(query) !== -1;
    });

    function typeOptions() {
      const types = [
        ["all", "All"],
        ["synthesis", "Syntheses"],
        ["finding", "Findings"],
        ["source", "Sources"],
        ["entity", "Entities"],
        ["concept", "Concepts"],
        ["brief", "Briefs"],
        ["index", "Index"],
      ];
      return types
        .map(function (pair) {
          return (
            '<option value="' +
            pair[0] +
            '"' +
            (type === pair[0] ? " selected" : "") +
            ">" +
            pair[1] +
            "</option>"
          );
        })
        .join("");
    }

    return (
      '<div class="page-head"><p class="crumbs">' +
      pageLink("/", "Overview") +
      " / Search</p><h2>Search the ledger and wiki</h2>" +
      "<p>Full-text search runs in the browser over compiled wiki pages and findings.tsv rows.</p></div>" +
      '<form class="search-box" id="search-form">' +
      '<label class="field">Query<input type="search" name="q" value="' +
      escapeHtml(q) +
      '" placeholder="heritability, chimpanzee, F003"></label>' +
      '<label class="field">Type<select name="type">' +
      typeOptions() +
      "</select></label>" +
      '<button class="icon-btn" type="submit">Search</button></form>' +
      "<p>" +
      docs.length +
      " results</p>" +
      (docs.length
        ? docs
            .map(function (doc) {
              const snippet = doc.excerpt || "";
              return (
                '<article class="hit"><p class="kicker">' +
                escapeHtml(doc.type) +
                "</p><h3>" +
                pageLink(doc.route, doc.title) +
                "</h3><p>" +
                highlight(snippet, q) +
                "</p></article>"
              );
            })
            .join("")
        : '<div class="empty">No pages match that query.</div>')
    );
  }

  function renderCatalog(type, title, intro) {
    const pages = state.corpus.pages.filter(function (page) { return page.type === type; });
    return (
      '<div class="page-head"><p class="crumbs">' +
      pageLink("/", "Overview") +
      " / " +
      escapeHtml(title) +
      "</p><h2>" +
      escapeHtml(title) +
      "</h2><p>" +
      escapeHtml(intro) +
      "</p></div>" +
      '<div class="catalog">' +
      pages
        .map(function (page) {
          return (
            '<a class="card" href="#' +
            page.route +
            '"><p class="kicker">' +
            escapeHtml(page.type) +
            "</p><h3>" +
            escapeHtml(page.title) +
            "</h3><p>" +
            escapeHtml(page.excerpt) +
            "</p></a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderWikiPage(route) {
    const page = state.pagesByRoute.get(route);
    if (!page) return '<div class="empty">That page is not in the compiled allowlist.</div>';
    return (
      '<div class="page-head"><p class="crumbs">' +
      pageLink("/", "Overview") +
      " / " +
      pageLink(page.catalogRoute, page.catalogLabel) +
      " / " +
      escapeHtml(page.title) +
      "</p><h2>" +
      escapeHtml(page.title) +
      '</h2><div class="meta-row"><span class="chip">' +
      escapeHtml(page.type) +
      "</span><span class=\"chip\">" +
      escapeHtml(page.sourcePath) +
      "</span></div></div>" +
      '<article class="prose">' +
      page.html +
      "</article>"
    );
  }

  function bindForms() {
    const explorer = document.getElementById("explorer-form");
    if (explorer) {
      explorer.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(explorer);
        const params = new URLSearchParams();
        ["q", "status", "question", "cycle"].forEach(function (key) {
          const value = String(data.get(key) || "").trim();
          if (value && value !== "all") params.set(key, value);
        });
        const qs = params.toString();
        location.hash = "#/explorer" + (qs ? "?" + qs : "");
      });
    }
    const search = document.getElementById("search-form");
    if (search) {
      search.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(search);
        const params = new URLSearchParams();
        const q = String(data.get("q") || "").trim();
        const type = String(data.get("type") || "all");
        if (q) params.set("q", q);
        if (type && type !== "all") params.set("type", type);
        const qs = params.toString();
        location.hash = "#/search" + (qs ? "?" + qs : "");
      });
    }
  }

  function render() {
    if (!state.corpus) return;
    const parsed = parseHash();
    const path = parsed.path;
    setCurrentNav(path);
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");

    let html = "";
    let title = "Human nature, animal nature, and nature vs nurture";
    if (path === "/") html = renderHome();
    else if (path === "/explorer") {
      html = renderExplorer(parsed.params);
      title = "Findings explorer";
    } else if (path.startsWith("/findings/")) {
      const id = path.slice("/findings/".length).toUpperCase();
      html = renderFinding(id);
      title = id;
    } else if (path === "/search") {
      html = renderSearch(parsed.params);
      title = "Search";
    } else if (path === "/syntheses") {
      html = renderCatalog("synthesis", "Syntheses", "Question answers, the legacy claim inventory, and reopen tasks.");
      title = "Syntheses";
    } else if (path === "/sources") {
      html = renderCatalog("source", "Sources", "Primary papers compiled from the research wiki.");
      title = "Sources";
    } else if (path === "/entities") {
      html = renderCatalog("entity", "Entities", "Authors and investigators named on the wiki.");
      title = "Entities";
    } else if (path === "/concepts") {
      html = renderCatalog("concept", "Concepts", "Working concepts used to keep estimators and tasks distinct.");
      title = "Concepts";
    } else if (path === "/briefs") {
      html = renderCatalog("brief", "Briefs", "The research brief, findings log, and wiki log.");
      title = "Briefs";
    } else if (path === "/index") {
      html = renderWikiPage("/index");
      title = "Wiki index";
    } else if (state.pagesByRoute.has(path)) {
      html = renderWikiPage(path);
      title = state.pagesByRoute.get(path).title;
    } else {
      html = '<div class="empty">No route matches ' + escapeHtml(path) + ". " + pageLink("/", "Return to the overview") + ".</div>";
      title = "Not found";
    }

    app.innerHTML = html;
    document.title = title + " · Nature vs nurture";
    bindForms();
    window.scrollTo(0, 0);
  }

  fetch("./data/corpus.json")
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load corpus");
      return response.json();
    })
    .then(function (corpus) {
      state.corpus = corpus;
      corpus.pages.forEach(function (page) {
        state.pagesByRoute.set(page.route, page);
      });
      corpus.findings.forEach(function (row) {
        state.findingsById.set(row.id, row);
      });
      render();
    })
    .catch(function (error) {
      app.innerHTML = '<div class="empty">' + escapeHtml(error.message) + "</div>";
    });

  window.addEventListener("hashchange", render);
})();
