/* PineHR interactions — vanilla JS, zero build step, no dependencies. */
(function () {
  "use strict";

  /* Theme: persisted, respects OS preference on first visit. */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("pinehr-theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches)
    root.setAttribute("data-theme", "dark");

  function toast(msg) {
    var t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  window.pinehrToast = toast;

  document.addEventListener("DOMContentLoaded", function () {
    /* Theme toggle */
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("pinehr-theme", next); } catch (e) {}
        toast(next === "dark" ? "Dark mode on" : "Light mode on");
      });
    });

    /* Mobile sidebar */
    var sidebar = document.querySelector(".sidebar");
    var scrim = document.querySelector(".scrim");
    document.querySelectorAll("[data-menu]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        sidebar.classList.toggle("open");
        if (scrim) scrim.classList.toggle("show", sidebar.classList.contains("open"));
      });
    });
    if (scrim) scrim.addEventListener("click", function () {
      sidebar.classList.remove("open"); scrim.classList.remove("show");
    });

    /* Command palette (Cmd/Ctrl+K) */
    var palette = document.querySelector(".palette");
    if (palette) {
      var input = palette.querySelector("input");
      var links = Array.prototype.slice.call(palette.querySelectorAll("a"));
      function openPalette() { palette.classList.add("open"); input.value = ""; filter(""); input.focus(); }
      function closePalette() { palette.classList.remove("open"); }
      function filter(q) {
        links.forEach(function (a) {
          a.style.display = a.textContent.toLowerCase().indexOf(q.toLowerCase()) > -1 ? "" : "none";
        });
      }
      document.addEventListener("keydown", function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          palette.classList.contains("open") ? closePalette() : openPalette();
        }
        if (e.key === "Escape") closePalette();
        if (palette.classList.contains("open") && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
          e.preventDefault();
          var visible = links.filter(function (a) { return a.style.display !== "none"; });
          var i = visible.indexOf(document.activeElement);
          var next = e.key === "ArrowDown" ? visible[i + 1] || visible[0] : visible[i - 1] || visible[visible.length - 1];
          if (next) next.focus();
        }
      });
      palette.addEventListener("click", function (e) { if (e.target === palette) closePalette(); });
      input.addEventListener("input", function () { filter(input.value); });
      document.querySelectorAll("[data-palette-open]").forEach(function (el) {
        el.addEventListener("click", openPalette);
      });
    }

    /* Filter pills: filter [data-filter-item] by data-category */
    document.querySelectorAll("[data-filter-group]").forEach(function (group) {
      var pills = group.querySelectorAll(".pill");
      var target = document.querySelector(group.getAttribute("data-filter-group"));
      pills.forEach(function (pill) {
        pill.addEventListener("click", function () {
          pills.forEach(function (p) { p.classList.remove("active"); p.setAttribute("aria-pressed", "false"); });
          pill.classList.add("active"); pill.setAttribute("aria-pressed", "true");
          var cat = pill.getAttribute("data-filter");
          if (!target) return;
          target.querySelectorAll("[data-category]").forEach(function (item) {
            item.style.display = (cat === "all" || item.getAttribute("data-category") === cat) ? "" : "none";
          });
        });
      });
    });

    /* Table search + sort + bulk select */
    document.querySelectorAll("[data-table-search]").forEach(function (input) {
      var table = document.querySelector(input.getAttribute("data-table-search"));
      if (!table) return;
      input.addEventListener("input", function () {
        var q = input.value.toLowerCase();
        table.querySelectorAll("tbody tr").forEach(function (row) {
          row.style.display = row.textContent.toLowerCase().indexOf(q) > -1 ? "" : "none";
        });
      });
    });
    document.querySelectorAll("th[data-sort]").forEach(function (th) {
      th.style.cursor = "pointer";
      th.title = "Sort";
      th.setAttribute("tabindex", "0");
      th.setAttribute("aria-sort", "none");
      th.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); th.click(); }
      });
      th.addEventListener("click", function () {
        var table = th.closest("table");
        var idx = Array.prototype.indexOf.call(th.parentNode.children, th);
        var rows = Array.prototype.slice.call(table.querySelectorAll("tbody tr"));
        var dir = th.getAttribute("data-dir") === "asc" ? -1 : 1;
        th.setAttribute("data-dir", dir === 1 ? "asc" : "desc");
        th.setAttribute("aria-sort", dir === 1 ? "ascending" : "descending");
        rows.sort(function (a, b) {
          return dir * a.children[idx].textContent.trim().localeCompare(b.children[idx].textContent.trim(), undefined, { numeric: true });
        });
        rows.forEach(function (r) { table.querySelector("tbody").appendChild(r); });
      });
    });
    document.querySelectorAll("[data-bulk-table]").forEach(function (table) {
      var bar = document.querySelector("[data-bulk-bar]");
      var boxes = table.querySelectorAll("tbody .row-check");
      function sync() {
        var n = 0;
        boxes.forEach(function (b) {
          b.closest("tr").classList.toggle("selected", b.checked);
          if (b.checked) n++;
        });
        if (bar) {
          bar.classList.toggle("show", n > 0);
          var label = bar.querySelector("[data-bulk-count]");
          if (label) label.textContent = n + " selected";
        }
      }
      boxes.forEach(function (b) { b.addEventListener("change", sync); });
      var all = table.querySelector(".check-all");
      if (all) all.addEventListener("change", function () {
        boxes.forEach(function (b) { if (b.closest("tr").style.display !== "none") b.checked = all.checked; }); sync();
      });
    });

    /* Approve / decline / generic action buttons */
    document.querySelectorAll("[data-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var row = btn.closest("[data-action-row]");
        var msg = btn.getAttribute("data-action");
        if (row) {
          row.style.opacity = "0.45";
          row.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
        }
        toast(msg);
      });
    });

    /* Kanban drag & drop */
    var dragged = null;
    document.querySelectorAll(".kcard").forEach(function (card) {
      card.setAttribute("draggable", "true");
      card.addEventListener("dragstart", function () { dragged = card; card.classList.add("dragging"); });
      card.addEventListener("dragend", function () { card.classList.remove("dragging"); dragged = null; });
    });
    document.querySelectorAll(".kcol").forEach(function (col) {
      col.addEventListener("dragover", function (e) { e.preventDefault(); col.classList.add("dragover"); });
      col.addEventListener("dragleave", function () { col.classList.remove("dragover"); });
      col.addEventListener("drop", function (e) {
        e.preventDefault(); col.classList.remove("dragover");
        if (dragged) {
          var from = dragged.closest(".kcol");
          col.appendChild(dragged);
          [from, col].forEach(function (c) {
            if (!c) return;
            var head = c.querySelector(".kcol-head .badge");
            if (head) head.textContent = c.querySelectorAll(".kcard").length;
          });
          toast("Candidate moved to " + col.querySelector(".kcol-head b").textContent);
          dragged = null;
        }
      });
    });

    /* Copy icon name (gallery) */
    document.querySelectorAll(".icon-cell").forEach(function (cell) {
      cell.addEventListener("click", function () {
        var name = cell.getAttribute("data-icon");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(name).then(
            function () { toast("Copied: " + name); },
            function () { toast("Icon: " + name); });
        } else { toast("Icon: " + name); }
      });
    });

    /* Demo forms: never submit anywhere */
    document.querySelectorAll("form[data-demo]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        toast(form.getAttribute("data-demo") || "Saved (demo)");
      });
    });
  });
})();
