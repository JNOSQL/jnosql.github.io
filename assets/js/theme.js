function search(data) {
  let text = new URL(location.href).searchParams.get("q");
  let lang = new URL(location.href).searchParams.get("lang") || ui.lang;

  $("input[name='q']").val(text);

  let results = [];
  let regexp = new RegExp();
  try {
    regexp = new RegExp(text, "im");
  } catch (e) {
    $(".search-results .content").empty();
    $(".search-results .summary").html(ui.i18n.search_results_not_found);
    $(".search-results h2").html(ui.i18n.search_results);
    return debug(e.message);
  }

  function slice(content, min, max) {
    return content
      .slice(min, max)
      .replace(regexp, (match) => `<span class="bg-yellow">${match}</span>`);
  }
  for (page of data) {
    let [title, content] = [null, null];
    try {
      if (page.title) {
        title = page.title.match(regexp);
      } else {
        if (page.url == "/") {
          page.title = ui.title;
        } else {
          page.title = page.url;
        }
      }
    } catch (e) {
      debug(e.message);
    }
    try {
      if (page.content) {
        page.content = $("<div/>").html(page.content).text();
        content = page.content.match(regexp);
      }
    } catch (e) {
      debug(e.message);
    }
    if (title || content) {
      let result = [
        `<a href="${ui.baseurl}${page.url}?highlight=${text}">${page.title}</a>`,
      ];
      if (content) {
        let [min, max] = [content.index - 100, content.index + 100];
        let [prefix, suffix] = ["...", "..."];

        if (min < 0) {
          prefix = "";
          min = 0;
        }
        if (max > page.content.length) {
          suffix = "";
          max = page.content.length;
        }
        result.push(
          `<p class="search-snippet">${prefix}${slice(
            page.content,
            min,
            max
          )}${suffix}</p>`
        );
      }
      results.push(`<li class="search-result-item">${result.join("")}</li>`);
    }
  }
  if (results.length > 0 && text.length > 0) {
    $(".search-results .content").html(results.join(""));
    $(".search-results .summary").html(
      ui.i18n.search_results_found.replace("#", results.length)
    );
  } else {
    $(".search-results .content").empty();
    $(".search-results .summary").html(ui.i18n.search_results_not_found);
  }
  $(".search-results h2").html(ui.i18n.search_results);
}

function set(name, value) {
  return localStorage.setItem(name, value);
}

function get(name) {
  return localStorage.getItem(name) || false;
}

function debug() {
  console.debug.apply(console, arguments);
}

function restore() {
  let scroll = get("scroll");
  let scrollTime = get("scrollTime");
  let scrollHost = get("scrollHost");

  if (scroll && scrollTime && scrollHost) {
    if (scrollHost == location.host && Date.now() - scrollTime < 6e5) {
      $(".sidebar").scrollTop(scroll);
    }
  }
  $(".sidebar").scroll(function () {
    set("scroll", this.scrollTop);
    set("scrollTime", Date.now());
    set("scrollHost", location.host);
  });
}

function highlight() {
  let text = new URL(location.href).searchParams.get("highlight");

  if (text) {
    $(".markdown-body")
      .find("*")
      .each(function () {
        try {
          if (this.outerHTML.match(new RegExp(text, "im"))) {
            $(this).addClass("search-result");
            $(this).parentsUntil(".markdown-body").removeClass("search-result");
          }
        } catch (e) {
          debug(e.message);
        }
      });
    // last node
    $(".search-result").each(function () {
      $(this).html(function (i, html) {
        return html.replace(text, `<span class="bg-yellow">${text}</span>`);
      });
    });
    $(".sidebar-search input").val(text);
  }
}


const icon = (name) =>
  `<svg class="icon" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;

/* mobile drawer */
function setupDrawer() {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("toggle");
  const backdrop = document.querySelector(".sidebar-backdrop");
  if (!sidebar || !toggle || !backdrop) return;

  function setOpen(open) {
    sidebar.classList.toggle("is-open", open);
    backdrop.hidden = !open;
    document.body.classList.toggle("drawer-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (open) {
      const active = sidebar.querySelector(".is-active") || sidebar.querySelector("input,a");
      if (active) active.focus();
    } else if (document.activeElement && sidebar.contains(document.activeElement)) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", () => setOpen(!sidebar.classList.contains("is-open")));
  backdrop.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("is-open")) setOpen(false);
  });
  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

/* heading anchors */
function setupAnchors() {
  document.querySelectorAll(".markdown-body :is(h2,h3,h4,h5,h6)[id]").forEach((h) => {
    const a = document.createElement("a");
    a.className = "anchor";
    a.href = `#${h.id}`;
    a.setAttribute("aria-label", `Link to "${h.textContent.trim()}"`);
    a.innerHTML = icon("link");
    h.appendChild(a);
  });
}

/* code blocks: header with language label and copy button */
function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
    } catch (e) {
      reject(e);
    } finally {
      area.remove();
    }
  });
}

const LANG_LABELS = {
  java: "Java", xml: "XML", json: "JSON", properties: "Properties", sql: "SQL",
  yaml: "YAML", yml: "YAML", bash: "Shell", shell: "Shell", sh: "Shell",
  plaintext: "Text", text: "Text", cypher: "Cypher", groovy: "Groovy",
  kotlin: "Kotlin", html: "HTML", javascript: "JavaScript", js: "JavaScript",
  cql: "CQL", gremlin: "Gremlin", mermaid: "Mermaid", toml: "TOML",
};

function setupCodeBlocks() {
  document.querySelectorAll(".markdown-body div.highlighter-rouge").forEach((block) => {
    const m = block.className.match(/language-([\w+-]+)/);
    const lang = m ? m[1] : "";
    const pre = block.querySelector("pre");
    if (!pre) return;
    pre.tabIndex = 0;
    pre.setAttribute("role", "region");
    pre.setAttribute("aria-label", `${LANG_LABELS[lang] || lang || "Code"} code`);

    const header = document.createElement("div");
    header.className = "code-header";
    const name = document.createElement("span");
    name.textContent = LANG_LABELS[lang] || lang || "Code";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.innerHTML = `${icon("copy")}<span>Copy</span>`;
    button.setAttribute("aria-label", `Copy ${name.textContent} code to clipboard`);

    let timer;
    const flash = (cls, text) => {
      button.classList.remove("is-copied", "is-error");
      button.classList.add(cls);
      button.querySelector("span").textContent = text;
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.classList.remove(cls);
        button.querySelector("span").textContent = "Copy";
      }, 2000);
    };
    button.addEventListener("click", () => {
      const code = pre.querySelector("code") || pre;
      Promise.resolve()
        .then(() => copyText(code.innerText.replace(/\n$/, "")))
        .then(() => flash("is-copied", "Copied"))
        .catch(() => flash("is-error", "Copy failed"));
    });

    header.append(name, button);
    block.insertBefore(header, block.firstChild);
  });
}

/* make wide tables scroll inside their own container */
function setupTables() {
  document.querySelectorAll(".markdown-body table").forEach((table) => {
    if (table.parentElement.classList.contains("table-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Scrollable table");
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
}

if (location.pathname == `${ui.baseurl}/search.html`) {
  $.ajax(`${ui.baseurl}/pages.json`)
    .done(search)
    .fail((xhr, message) => debug(message));
}

/* homepage tabs: panels stay stacked and readable until this runs */
function setupHomeTabs() {
  document.querySelectorAll("[data-home-tabs]").forEach((root, n) => {
    const panels = Array.from(root.querySelectorAll(".home-tab-panel"));
    if (panels.length < 2) return;
    const list = document.createElement("div");
    list.className = "home-tablist";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", root.closest("section").querySelector("h2").textContent);

    const tabs = panels.map((panel, i) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "home-tab";
      tab.id = `home-tabs-${n}-tab-${i}`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      tab.innerHTML = `${icon(panel.dataset.tabIcon)}<span></span>`;
      tab.querySelector("span").textContent = panel.dataset.tabTitle;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      list.appendChild(tab);
      return tab;
    });

    const select = (index, focus) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute("aria-selected", on);
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    };

    list.addEventListener("click", (e) => {
      const i = tabs.indexOf(e.target.closest(".home-tab"));
      if (i > -1) select(i);
    });
    list.addEventListener("keydown", (e) => {
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      const last = tabs.length - 1;
      const next = {
        ArrowRight: current === last ? 0 : current + 1,
        ArrowLeft: current === 0 ? last : current - 1,
        Home: 0,
        End: last,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(next, true);
    });

    root.insertBefore(list, root.firstChild);
    root.classList.add("is-enhanced");
    select(0);
  });
}

/* similarity calculator: pure metrics for a two-dimensional reference and visitor vector */
function similarityMetrics(ref, vec) {
  const dot = ref[0] * vec[0] + ref[1] * vec[1];
  const norms = Math.hypot(ref[0], ref[1]) * Math.hypot(vec[0], vec[1]);
  return {
    cosine: norms === 0 ? null : dot / norms,
    euclidean: Math.hypot(ref[0] - vec[0], ref[1] - vec[1]),
    dot,
    manhattan: Math.abs(ref[0] - vec[0]) + Math.abs(ref[1] - vec[1]),
  };
}

function formatSimilarity(kind, value) {
  if (value === null) return "Undefined";
  if (kind === "cosine") return value.toFixed(3);
  if (kind === "euclidean") return value.toFixed(2);
  return String(value);
}

function setupSimilarityCalculators() {
  const pair = (text) => text.split(",").map(Number);
  const SCALE = 40;

  document.querySelectorAll("[data-sim-calc]").forEach((root) => {
    const ref = pair(root.dataset.ref);
    const inputs = {
      action: root.querySelector("[data-sim-input='action']"),
      comedy: root.querySelector("[data-sim-input='comedy']"),
    };
    const outputs = {
      action: root.querySelector("[data-sim-out='action']"),
      comedy: root.querySelector("[data-sim-out='comedy']"),
    };
    const vec = root.querySelector("[data-sim-vec]");
    const dist = root.querySelector("[data-sim-dist]");
    const mark = root.querySelector("[data-sim-mark]");
    const label = root.querySelector("[data-sim-label]");
    const caption = root.querySelector("[data-sim-caption]");
    const presets = Array.from(root.querySelectorAll("[data-sim-preset]"));
    if (!inputs.action || !inputs.comedy || !vec || !dist || !mark || !label) return;

    const toX = (value) => 60 + value * SCALE;
    const toY = (value) => 430 - value * SCALE;

    function render() {
      const v = [Number(inputs.action.value), Number(inputs.comedy.value)];
      const x = toX(v[0]);
      const y = toY(v[1]);
      outputs.action.textContent = v[0];
      outputs.comedy.textContent = v[1];
      inputs.action.setAttribute("aria-valuetext", `${v[0]} out of 10`);
      inputs.comedy.setAttribute("aria-valuetext", `${v[1]} out of 10`);

      vec.setAttribute("x2", x);
      vec.setAttribute("y2", y);
      dist.setAttribute("x2", x);
      dist.setAttribute("y2", y);
      mark.setAttribute("x", x - 8);
      mark.setAttribute("y", y - 8);
      label.setAttribute("x", x + 14);
      label.setAttribute("y", y + 26);
      label.textContent = `You [${v[0]}, ${v[1]}]`;
      if (caption) {
        caption.textContent = `Graph with the fixed reference vector Alice at ${ref[0]} and ${ref[1]} and your vector at ${v[0]} and ${v[1]}. A dashed line shows the Euclidean distance between them.`;
      }

      const metrics = similarityMetrics(ref, v);
      root.querySelectorAll("[data-sim-metric]").forEach((el) => {
        const kind = el.dataset.simMetric;
        el.textContent = formatSimilarity(kind, metrics[kind]);
      });
      presets.forEach((button) => {
        const [a, c] = pair(button.dataset.simPreset);
        button.setAttribute("aria-pressed", String(a === v[0] && c === v[1]));
      });
    }

    function setVector(values) {
      inputs.action.value = values[0];
      inputs.comedy.value = values[1];
      render();
    }

    Object.values(inputs).forEach((input) => input.addEventListener("input", render));
    presets.forEach((button) =>
      button.addEventListener("click", () => setVector(pair(button.dataset.simPreset)))
    );
    const reset = root.querySelector("[data-sim-reset]");
    if (reset) reset.addEventListener("click", () => setVector(pair(reset.dataset.simReset)));
    render();
  });
}

/* specification quickstarts: the step cards select the example shown below them */
function setupSpecSteps() {
  document.querySelectorAll("[data-spec-steps]").forEach((root) => {
    const list = root.querySelector(".jd-steps");
    const tabs = Array.from(root.querySelectorAll(".jd-step-link"));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("href").slice(1)));
    if (tabs.length < 2 || panels.some((panel) => !panel)) return;

    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", root.dataset.label || "Quickstart steps");
    list.querySelectorAll("li").forEach((item) => item.setAttribute("role", "presentation"));

    tabs.forEach((tab, i) => {
      tab.id = `${panels[i].id}-tab`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panels[i].id);
      panels[i].setAttribute("role", "tabpanel");
      panels[i].setAttribute("aria-labelledby", tab.id);
      panels[i].removeAttribute("aria-label");
    });

    const select = (index, focus) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute("aria-selected", on);
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      /* visuals tied to a step declare it with data-for="<panel id>" */
      root.querySelectorAll("[data-for]").forEach((el) => {
        el.toggleAttribute("hidden", el.dataset.for !== panels[index].id);
      });
      if (focus) tabs[index].focus();
    };

    const fromHash = () => {
      const index = panels.findIndex((panel) => `#${panel.id}` === location.hash);
      if (index > -1) {
        select(index);
        panels[index].scrollIntoView();
      }
      return index > -1;
    };

    list.addEventListener("click", (e) => {
      const i = tabs.indexOf(e.target.closest(".jd-step-link"));
      if (i < 0) return;
      e.preventDefault();
      select(i);
      history.replaceState(null, "", `#${panels[i].id}`);
    });
    list.addEventListener("keydown", (e) => {
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      const last = tabs.length - 1;
      const next = {
        ArrowRight: current === last ? 0 : current + 1,
        ArrowLeft: current === 0 ? last : current - 1,
        Home: 0,
        End: last,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(next, true);
    });
    window.addEventListener("hashchange", fromHash);

    root.classList.add("is-enhanced");
    select(0);
    fromHash();
  });
}

/* supported databases: search, model filter and grid/list view over the rendered catalog */
function setupDatabaseCatalog() {
  const catalog = document.getElementById("db-catalog");
  const controls = document.getElementById("db-controls");
  if (!catalog || !controls) return;

  const search = document.getElementById("db-search");
  const select = document.getElementById("db-model");
  const count = document.getElementById("db-count");
  const empty = document.getElementById("db-empty");
  const finder = document.getElementById("db-finder");
  const clearButtons = document.querySelectorAll("#db-clear, [data-db-clear]");
  const cards = [...document.querySelectorAll(".db-model-card")];
  const items = [...catalog.querySelectorAll(".db-item")];
  const state = { query: "", model: "", view: "grid" };

  const normalize = (text) => text.trim().toLowerCase();

  function render() {
    const query = normalize(state.query);
    let shown = 0;
    items.forEach((item) => {
      const matchesModel =
        !state.model || item.dataset.models.split(" ").includes(state.model);
      const matchesText = !query || item.dataset.search.includes(query);
      const visible = matchesModel && matchesText;
      item.hidden = !visible;
      if (visible) shown += 1;
    });

    const active = Boolean(state.model || query);
    count.textContent =
      shown === 0
        ? "No integrations found"
        : `${shown} integration${shown === 1 ? "" : "s"} found`;
    empty.hidden = shown !== 0;
    catalog.hidden = shown === 0;
    document.getElementById("db-clear").hidden = !active;
    select.value = state.model;
    cards.forEach((card) =>
      card.setAttribute("aria-pressed", String(card.dataset.model === state.model))
    );
    catalog.dataset.view = state.view;
  }

  search.addEventListener("input", () => {
    state.query = search.value;
    render();
  });

  select.addEventListener("change", () => {
    state.model = select.value;
    render();
  });

  controls.addEventListener("submit", (e) => e.preventDefault());
  controls.querySelectorAll("input[name='db-view']").forEach((radio) =>
    radio.addEventListener("change", () => {
      state.view = radio.value;
      render();
    })
  );

  cards.forEach((card) => {
    card.disabled = false;
    card.addEventListener("click", () => {
      const selecting = state.model !== card.dataset.model;
      state.model = selecting ? card.dataset.model : "";
      render();
      if (selecting) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        finder.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    });
  });

  clearButtons.forEach((button) =>
    button.addEventListener("click", () => {
      state.query = "";
      state.model = "";
      search.value = "";
      render();
      // the focused button is hidden once filters are cleared
      if (document.activeElement === document.body) search.focus();
    })
  );

  controls.hidden = false;
  render();
}

function setupAnnotationReference() {
  const controls = document.getElementById("map-controls");
  const table = document.getElementById("map-table");
  if (!controls || !table) return;

  const search = document.getElementById("map-search");
  const select = document.getElementById("map-category");
  const count = document.getElementById("map-count");
  const empty = document.getElementById("map-empty");
  const clear = document.getElementById("map-clear");
  const rows = [...table.querySelectorAll(".map-row")];

  function render() {
    const query = search.value.trim().toLowerCase();
    const category = select.value;
    let shown = 0;
    rows.forEach((row) => {
      const visible =
        (!category || row.dataset.category === category) &&
        (!query || row.dataset.search.includes(query));
      row.hidden = !visible;
      if (visible) shown += 1;
    });
    count.textContent =
      shown === 0
        ? "No annotations found"
        : `${shown} annotation${shown === 1 ? "" : "s"} found`;
    empty.hidden = shown !== 0;
    table.hidden = shown === 0;
    clear.hidden = !(query || category);
  }

  function reset() {
    search.value = "";
    select.value = "";
    render();
    search.focus();
  }

  search.addEventListener("input", render);
  select.addEventListener("change", render);
  controls.addEventListener("submit", (e) => e.preventDefault());
  clear.addEventListener("click", reset);
  document.querySelectorAll("[data-map-clear]").forEach((button) =>
    button.addEventListener("click", reset)
  );

  controls.hidden = false;
  render();
}

setupDrawer();
setupAnchors();
setupCodeBlocks();
setupHomeTabs();
setupSpecSteps();
setupSimilarityCalculators();
setupTables();
setupDatabaseCatalog();
setupAnnotationReference();
restore();
highlight();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register(`${ui.baseurl}/sw.caches.js`);
} else {
  debug("Service Worker not supported!");
}
