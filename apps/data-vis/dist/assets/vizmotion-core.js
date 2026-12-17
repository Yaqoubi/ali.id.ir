/* VizMotion Core v2 — Apache ECharts 6 + WebGL 3D (ECharts-GL) + GSAP 3 + Offline Fallback */
(function (global) {
  "use strict";

  var L = global.VizLocale;
  var PALETTE_VARS = ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6"];
  var FALLBACK_COLORS = ["#18181b", "#475569", "#64748b", "#94a3b8", "#334155", "#cbd5e1"];

  var UI_TEXT = {
    fa: {
      storyMode: "روایت داستانی تعاملی",
      playerMode: "پلیر موشن‌گرافیک",
      dashboardMode: "داشبورد تحلیلی",
      fullscreen: "تمام‌صفحه",
      exitFullscreen: "خروج از تمام‌صفحه",
      print: "چاپ / PDF",
      themeToggle: "تغییر تم",
      audit: "شناسنامه و منابع داده",
      play: "پخش خودکار",
      pause: "توقف",
      prev: "قبلی",
      next: "بعدی",
      speed: "سرعت",
      sceneOf: "صحنه {i} از {n}",
      takeawayLabel: "به زبان ساده:",
      allFilter: "همه موارد",
      resetFilters: "بازنشانی فیلترها",
      searchPlaceholder: "جستجو در داده‌ها...",
      auditTitle: "شناسنامه منابع و یادداشت‌های شفافیت",
      auditSources: "اسناد و منابع مورد استناد",
      auditWarningsOk: "محدودیت یا ابهام خاصی در داده‌های گزارش ثبت نشده است.",
      auditWarningsTitle: "ملاحظات کیفی و محدودیت‌های داده",
      auditNotes: "یادداشت‌های شفافیت و مبنای نمایش",
      auditTable: "جدول داده‌های مرجع",
      noData: "داده‌ای برای نمایش با فیلتر انتخاب‌شده یافت نشد.",
      autoRotate: "چرخش ۳۶۰°",
      view3d: "نمای سه‌بعدی",
      viewTop: "نمای بالا",
      dragHint3d: "برای چرخش بکشید • اسکرول برای زوم",
      webglFallback: "مرورگر این دستگاه از WebGL سه‌بعدی پشتیبانی نمی‌کند؛ لطفاً شتاب‌سنج گرافیکی را فعال کنید.",
      exportPng: "ذخیره PNG",
      tableCapNotice: "نمایش {shown} سطر نخست از مجموع {total} سطر (برای دیدن همه موارد از فیلتر یا جستجو استفاده کنید).",
      filteredRowsLabel: "در {n} سطر فیلترشده"
    },
    en: {
      storyMode: "Interactive Data Story",
      playerMode: "Motion Briefing Player",
      dashboardMode: "Interactive Dashboard",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit Fullscreen",
      print: "Print / PDF",
      themeToggle: "Theme",
      audit: "Data Provenance",
      play: "Auto-Play",
      pause: "Pause",
      prev: "Prev",
      next: "Next",
      speed: "Speed",
      sceneOf: "Scene {i} of {n}",
      takeawayLabel: "In plain language:",
      allFilter: "All",
      resetFilters: "Reset Filters",
      searchPlaceholder: "Search records...",
      auditTitle: "Data Provenance & Transparency Notes",
      auditSources: "Referenced Source Documents",
      auditWarningsOk: "No data limitations or structural caveats were noted.",
      auditWarningsTitle: "Data Quality & Caveat Notes",
      auditNotes: "Methodology & Presentation Notes",
      auditTable: "Reference Data Table",
      noData: "No matching records for the active filter.",
      autoRotate: "Auto-Rotate 360°",
      view3d: "3D Orbit",
      viewTop: "Top View",
      dragHint3d: "Drag to orbit • Scroll to zoom",
      webglFallback: "WebGL 3D is unavailable in this browser context.",
      exportPng: "Save PNG",
      tableCapNotice: "Showing first {shown} of {total} rows (use filters or search to narrow records).",
      filteredRowsLabel: "across {n} filtered rows"
    }
  };

  var activeRegistry = [];
  var sharedResizeObserver = null;
  var activeColorScope = null;

  function escapeHtml(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeSvg(rawSvg) {
    if (!rawSvg || typeof rawSvg !== "string" || !global.DOMParser) return null;
    try {
      var doc = new DOMParser().parseFromString(rawSvg, "image/svg+xml");
      var root = doc && doc.documentElement;
      if (!root || root.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) {
        return null;
      }
      var blocked = root.querySelectorAll("script, foreignObject, iframe, object, embed");
      for (var i = 0; i < blocked.length; i++) {
        blocked[i].parentNode && blocked[i].parentNode.removeChild(blocked[i]);
      }
      var all = root.querySelectorAll("*");
      var list = [root];
      for (var j = 0; j < all.length; j++) list.push(all[j]);
      list.forEach(function (node) {
        var attrs = Array.prototype.slice.call(node.attributes || []);
        attrs.forEach(function (attr) {
          var name = attr.name.toLowerCase();
          var val = String(attr.value || "").trim().toLowerCase();
          if (name.indexOf("on") === 0) {
            node.removeAttribute(attr.name);
          } else if ((name === "href" || name === "xlink:href") && (val.indexOf("javascript:") === 0 || val.indexOf("data:text/html") === 0)) {
            node.removeAttribute(attr.name);
          }
        });
      });
      return document.importNode(root, true);
    } catch (e) {
      return null;
    }
  }

  function prefersReducedMotion() {
    return global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    return node;
  }

  function resolveThemeTokens(scopeEl) {
    var target = (scopeEl && document.body.contains(scopeEl))
      ? scopeEl
      : (activeColorScope && document.body.contains(activeColorScope) ? activeColorScope : document.documentElement);
    var cs = getComputedStyle(target);
    function pick(name, fb) {
      var v = cs.getPropertyValue(name).trim();
      return v || fb;
    }
    var palette = PALETTE_VARS.map(function (pv, idx) {
      return pick(pv, FALLBACK_COLORS[idx]);
    });
    return {
      bgPage: pick("--bg-page", "#fafafa"),
      surface: pick("--bg-surface", "#ffffff"),
      subtle: pick("--bg-subtle", "#f4f4f5"),
      text: pick("--text-primary", "#09090b"),
      textSecondary: pick("--text-secondary", "#52525b"),
      textMuted: pick("--text-muted", "#71717a"),
      border: pick("--border-color", "#e4e4e7"),
      primary: pick("--brand-primary", "#18181b"),
      accent: pick("--brand-accent", "#475569"),
      positive: pick("--positive", "#15803d"),
      negative: pick("--negative", "#b91c1c"),
      palette: palette
    };
  }

  function getColor(idx, scopeEl) {
    var t = resolveThemeTokens(scopeEl);
    return t.palette[idx % t.palette.length];
  }

  function fmtVal(val, lang, unit) {
    var formatted = L.formatNumber(val, lang);
    return unit ? formatted + " " + unit : formatted;
  }

  function runGsap(fn) {
    if (global.gsap && !prefersReducedMotion()) {
      try { fn(global.gsap); } catch (e) {}
    }
  }

  function ensureResizeObserver() {
    if (sharedResizeObserver || !("ResizeObserver" in global)) return;
    sharedResizeObserver = new ResizeObserver(function (entries) {
      entries.forEach(function (ent) {
        if (global.echarts) {
          var inst = global.echarts.getInstanceByDom(ent.target);
          if (inst && !inst.isDisposed()) inst.resize();
        }
      });
    });
  }

  function cleanupHostChart(host) {
    activeRegistry = activeRegistry.filter(function (entry) {
      if (entry.host === host || !document.body.contains(entry.host)) {
        if (entry.instance && !entry.instance.isDisposed()) {
          entry.instance.dispose();
        }
        return false;
      }
      return true;
    });
  }

  function animateCount(node, target, lang, duration) {
    var num = Number(target);
    if (isNaN(num)) {
      node.textContent = String(target);
      return;
    }
    var start = performance.now();
    var dur = duration || 950;
    var decimals = Math.abs(num % 1) > 0.001 ? 2 : 0;
    function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      node.textContent = L.formatNumber(num * eased, lang, decimals);
      if (t < 1) requestAnimationFrame(frame);
      else node.textContent = L.formatNumber(num, lang, decimals);
    }
    requestAnimationFrame(frame);
  }

  function renderSparkline(values, color) {
    if (!values || values.length < 2) return null;
    var w = 180, h = 38, pad = 4;
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var span = max - min || 1;
    var coords = values.map(function (v, idx) {
      var x = pad + (idx / (values.length - 1)) * (w - pad * 2);
      var y = h - pad - ((v - min) / span) * (h - pad * 2);
      return x.toFixed(1) + "," + y.toFixed(1);
    });
    var svg = svgEl("svg", { viewBox: "0 0 " + w + " " + h });
    var areaPts = coords.join(" ") + " " + (w - pad) + "," + h + " " + pad + "," + h;
    svg.appendChild(svgEl("polygon", { points: areaPts, fill: color, opacity: "0.14" }));
    svg.appendChild(svgEl("polyline", {
      fill: "none",
      stroke: color,
      "stroke-width": "2.4",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      points: coords.join(" ")
    }));
    return svg;
  }

  function renderKpis(container, kpis, lang, opts) {
    if (!container) return;
    if (opts && opts.replace) container.innerHTML = "";
    if (!kpis || !kpis.length) return;
    var animate = !(opts && opts.animate === false);
    activeColorScope = container;
    var grid = el("section", "kpi-grid");
    kpis.forEach(function (kpi, idx) {
      var card = el("article", "kpi-card");
      card.appendChild(el("div", "kpi-label", kpi.label));

      var valRow = el("div", "kpi-value-row");
      var leftGroup = el("div");
      var numSpan = el("span", "kpi-value ltr-num");
      if (animate) {
        animateCount(numSpan, kpi.value, lang, 900 + idx * 90);
      } else {
        var num = Number(kpi.value);
        numSpan.textContent = (kpi.value === null || kpi.value === undefined || isNaN(num))
          ? String(kpi.value === undefined || kpi.value === null ? "—" : kpi.value)
          : L.formatNumber(num, lang);
      }
      leftGroup.appendChild(numSpan);
      if (kpi.unit) leftGroup.appendChild(el("span", "kpi-unit", kpi.unit));
      valRow.appendChild(leftGroup);

      if (kpi.deltaPct !== undefined && kpi.deltaPct !== null) {
        var dir = kpi.deltaPct > 0 ? "up" : (kpi.deltaPct < 0 ? "down" : "flat");
        var arrow = kpi.deltaPct > 0 ? "▲ " : (kpi.deltaPct < 0 ? "▼ " : "• ");
        var sign = kpi.deltaPct > 0 ? "+" : "";
        valRow.appendChild(
          el("span", "kpi-delta " + dir, arrow + sign + L.formatNumber(kpi.deltaPct, lang, 1) + "%")
        );
      }
      card.appendChild(valRow);
      if (kpi.deltaLabel) card.appendChild(el("div", "kpi-unit", kpi.deltaLabel));

      if (kpi.sparkline && kpi.sparkline.length >= 2) {
        var spWrap = el("div", "kpi-spark");
        spWrap.appendChild(renderSparkline(kpi.sparkline, getColor(idx, container)));
        card.appendChild(spWrap);
      }
      grid.appendChild(card);
    });
    container.appendChild(grid);

    if (animate) {
      runGsap(function (gsap) {
        gsap.from(grid.children, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });
      });
    }
  }

  /* ECharts Option Builders across 2D, Timeline & 3D WebGL */
  function baseTextStyle(theme) {
    return { fontFamily: "Vazirmatn, IRANSansX, Tahoma, sans-serif", color: theme.text };
  }

  function baseTooltip(theme, trigger) {
    return {
      trigger: trigger || "item",
      confine: true,
      backgroundColor: theme.surface,
      borderColor: theme.border,
      borderWidth: 1,
      padding: [10, 14],
      textStyle: { color: theme.text, fontFamily: "Vazirmatn, Tahoma, sans-serif", fontSize: 12.5 }
    };
  }

  function escapedItemTooltip(theme, lang, unit, withPercent) {
    return Object.assign(baseTooltip(theme, "item"), {
      formatter: function (p) {
        var name = escapeHtml(p.name || (p.data && p.data.name) || "");
        var raw = Array.isArray(p.value) ? p.value[p.value.length - 1] : p.value;
        var out = (name ? "<strong>" + name + "</strong><br>" : "") + escapeHtml(fmtVal(raw, lang, unit));
        if (withPercent && p.percent !== undefined) {
          out += " (" + L.formatNumber(p.percent, lang, 1) + "%)";
        }
        return out;
      }
    });
  }

  function escapedAxisTooltip(theme, lang, unit, pointerType) {
    return Object.assign(baseTooltip(theme, "axis"), {
      axisPointer: { type: pointerType || "shadow", label: { backgroundColor: theme.primary } },
      formatter: function (params) {
        var list = Array.isArray(params) ? params : [params];
        if (!list.length) return "";
        var head = escapeHtml(list[0].axisValueLabel || list[0].name || "");
        var lines = head ? ["<strong>" + head + "</strong>"] : [];
        list.forEach(function (p) {
          if (p.value === undefined || p.value === null || p.value === "-") return;
          var sName = list.length > 1 && p.seriesName ? escapeHtml(p.seriesName) + ": " : "";
          lines.push((p.marker || "") + sName + escapeHtml(fmtVal(p.value, lang, unit)));
        });
        return lines.join("<br>");
      }
    });
  }

  function makeLinearGrad(colorTop, colorBottom) {
    if (global.echarts && global.echarts.graphic) {
      return new global.echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: colorTop },
        { offset: 1, color: colorBottom }
      ]);
    }
    return colorTop;
  }

  function is3dType(type) {
    return type === "3d-bar" || type === "3d-scatter" || type === "3d-surface";
  }

  function isTimelineType(type) {
    return type === "bar-race" || type === "timeline-scatter" || type === "timeline-dual";
  }

  function buildEChartsOption(chart, lang, theme) {
    var type = chart.type || "bar";
    var unit = chart.unit || "";
    var ts = baseTextStyle(theme);
    var axisLine = { lineStyle: { color: theme.border } };
    var splitLine = { lineStyle: { color: theme.border, type: "dashed", opacity: 0.65 } };
    var axisLabelStyle = { color: theme.textSecondary, fontFamily: "Vazirmatn, Tahoma, sans-serif", fontSize: 11.5 };
    var truncAxisLabel = Object.assign({}, axisLabelStyle, { width: 136, overflow: "truncate", ellipsis: "…" });

    /* 1. Area & Line */
    if (type === "area" || type === "line") {
      var labels = (chart.labels || []).map(function (lb) { return L.formatDateLabel(lb, lang); });
      var seriesList = chart.series && chart.series.length
        ? chart.series
        : [{ name: chart.title || (lang === "fa" ? "مقدار" : "Value"), values: chart.values || [] }];

      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: escapedAxisTooltip(theme, lang, unit, "cross"),
        legend: seriesList.length > 1 ? { top: 4, textStyle: axisLabelStyle } : undefined,
        grid: { left: 16, right: 20, top: seriesList.length > 1 ? 42 : 28, bottom: 16, containLabel: true },
        xAxis: { type: "category", boundaryGap: false, data: labels, axisLine: axisLine, axisLabel: axisLabelStyle },
        yAxis: {
          type: "value",
          axisLabel: Object.assign({}, axisLabelStyle, {
            formatter: function (v) { return L.formatCompact(v, lang); }
          }),
          splitLine: splitLine
        },
        series: seriesList.map(function (s, idx) {
          var c = theme.palette[idx % theme.palette.length];
          return {
            name: s.name,
            type: "line",
            smooth: 0.35,
            symbol: "circle",
            symbolSize: 8,
            data: s.values,
            lineStyle: { width: 3.2, color: c },
            itemStyle: { color: c, borderColor: theme.surface, borderWidth: 2 },
            areaStyle: type === "area"
              ? { opacity: 0.28, color: makeLinearGrad(c, "rgba(255,255,255,0.0)") }
              : undefined,
            markPoint: seriesList.length === 1
              ? {
                  symbolSize: 44,
                  label: { fontFamily: "Vazirmatn, sans-serif", formatter: function (p) { return L.formatCompact(p.value, lang); } },
                  data: [{ type: "max", name: lang === "fa" ? "اوج" : "Peak" }, { type: "min", name: lang === "fa" ? "کمینه" : "Low" }]
                }
              : undefined,
            animationDuration: 1150,
            animationEasing: "cubicOut"
          };
        })
      };
    }

    /* 2. Vertical Bar / Stacked Bar */
    if (type === "bar" || type === "stacked-bar") {
      var bLabels = (chart.labels || []).map(function (lb) { return L.formatDateLabel(lb, lang); });
      var bSeries = chart.series && chart.series.length
        ? chart.series
        : [{ name: chart.title || (lang === "fa" ? "مقدار" : "Value"), values: chart.values || [] }];
      var isStack = type === "stacked-bar";
      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: escapedAxisTooltip(theme, lang, unit, "shadow"),
        legend: bSeries.length > 1 ? { top: 4, textStyle: axisLabelStyle } : undefined,
        grid: { left: 16, right: 16, top: bSeries.length > 1 ? 42 : 24, bottom: 16, containLabel: true },
        xAxis: { type: "category", data: bLabels, axisLine: axisLine, axisLabel: axisLabelStyle },
        yAxis: {
          type: "value",
          axisLabel: Object.assign({}, axisLabelStyle, {
            formatter: function (v) { return L.formatCompact(v, lang); }
          }),
          splitLine: splitLine
        },
        series: bSeries.map(function (s, idx) {
          var c = theme.palette[idx % theme.palette.length];
          return {
            name: s.name,
            type: "bar",
            stack: isStack ? "total" : undefined,
            barMaxWidth: 44,
            data: s.values,
            itemStyle: { color: c, borderRadius: isStack ? [2, 2, 0, 0] : [8, 8, 2, 2] },
            label: bSeries.length === 1 && bLabels.length <= 8
              ? {
                  show: true,
                  position: "top",
                  color: theme.text,
                  fontFamily: "Vazirmatn, sans-serif",
                  fontWeight: 700,
                  formatter: function (p) { return L.formatCompact(p.value, lang); }
                }
              : undefined,
            animationDelay: function (dIdx) { return dIdx * 75; },
            animationDuration: 900
          };
        })
      };
    }

    /* 3. Horizontal Bar */
    if (type === "hbar") {
      var hItems = (chart.items || []).slice();
      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: escapedAxisTooltip(theme, lang, unit, "shadow"),
        grid: { left: 18, right: 72, top: 14, bottom: 14, containLabel: true },
        xAxis: {
          type: "value",
          axisLabel: Object.assign({}, axisLabelStyle, {
            formatter: function (v) { return L.formatCompact(v, lang); }
          }),
          splitLine: splitLine
        },
        yAxis: {
          type: "category",
          inverse: true,
          data: hItems.map(function (it) { return it.label; }),
          axisLine: axisLine,
          axisLabel: truncAxisLabel
        },
        series: [{
          type: "bar",
          barMaxWidth: 26,
          data: hItems.map(function (it, idx) {
            return {
              value: it.value,
              itemStyle: {
                color: it.color || (it.highlight ? theme.accent : theme.palette[0]),
                borderRadius: [0, 8, 8, 0]
              }
            };
          }),
          label: {
            show: true,
            position: "right",
            color: theme.text,
            fontFamily: "Vazirmatn, sans-serif",
            fontWeight: 700,
            formatter: function (p) { return L.formatCompact(p.value, lang); }
          },
          animationDelay: function (dIdx) { return dIdx * 70; },
          animationDuration: 950
        }]
      };
    }

    /* 4. Donut & Nightingale Rose */
    if (type === "donut" || type === "rose") {
      var dItems = (chart.items || []).filter(function (it) { return Number(it.value) > 0; });
      var total = dItems.reduce(function (s, it) { return s + Number(it.value); }, 0);
      var isRose = type === "rose";
      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: escapedItemTooltip(theme, lang, unit, true),
        legend: { bottom: 0, textStyle: axisLabelStyle },
        title: !isRose ? {
          text: L.formatCompact(total, lang),
          subtext: unit || (lang === "fa" ? "جمع کل" : "Total"),
          left: "center",
          top: "39%",
          textStyle: { fontSize: 20, fontWeight: 800, color: theme.text, fontFamily: "Vazirmatn, sans-serif" },
          subtextStyle: { fontSize: 12, color: theme.textMuted, fontFamily: "Vazirmatn, sans-serif" }
        } : undefined,
        series: [{
          type: "pie",
          radius: isRose ? ["22%", "76%"] : ["50%", "76%"],
          center: ["50%", "46%"],
          roseType: isRose ? "area" : undefined,
          padAngle: 3,
          itemStyle: { borderRadius: 8 },
          label: {
            color: theme.text,
            fontFamily: "Vazirmatn, sans-serif",
            formatter: function (p) { return p.name + "\n" + L.formatNumber(p.percent, lang, 1) + "%"; }
          },
          data: dItems.map(function (it) { return { name: it.label, value: it.value }; }),
          animationType: "scale",
          animationDuration: 1000
        }]
      };
    }

    /* 5. Financial Waterfall Bridge */
    if (type === "waterfall") {
      var wItems = chart.items || [];
      var running = 0;
      var baseArr = [], posArr = [], negArr = [], totArr = [];
      wItems.forEach(function (it) {
        var v = Number(it.value) || 0;
        if (it.isTotal) {
          baseArr.push(0);
          totArr.push(v);
          posArr.push("-");
          negArr.push("-");
          running = v;
        } else if (v >= 0) {
          baseArr.push(running);
          posArr.push(v);
          negArr.push("-");
          totArr.push("-");
          running += v;
        } else {
          running += v;
          baseArr.push(running);
          negArr.push(Math.abs(v));
          posArr.push("-");
          totArr.push("-");
        }
      });

      function wfLabel(prefix, pos, col) {
        return {
          show: true,
          position: pos || "top",
          color: col || theme.text,
          fontFamily: "Vazirmatn, sans-serif",
          fontWeight: 700,
          formatter: function (p) {
            return prefix + L.formatCompact(p.value, lang);
          }
        };
      }

      return {
        textStyle: ts,
        tooltip: Object.assign(baseTooltip(theme, "axis"), {
          axisPointer: { type: "shadow" },
          formatter: function (params) {
            var idx = params[0].dataIndex;
            var item = wItems[idx];
            return "<strong>" + escapeHtml(item.label) + "</strong><br>" + escapeHtml(fmtVal(item.value, lang, unit));
          }
        }),
        grid: { left: 16, right: 16, top: 28, bottom: 26, containLabel: true },
        xAxis: {
          type: "category",
          data: wItems.map(function (it) { return it.label; }),
          axisLine: axisLine,
          axisLabel: axisLabelStyle
        },
        yAxis: {
          type: "value",
          axisLabel: Object.assign({}, axisLabelStyle, {
            formatter: function (v) { return L.formatCompact(v, lang); }
          }),
          splitLine: splitLine
        },
        series: [
          { name: "Base", type: "bar", stack: "wf", itemStyle: { color: "transparent" }, emphasis: { disabled: true }, data: baseArr },
          { name: lang === "fa" ? "جمع / پایه" : "Total", type: "bar", stack: "wf", itemStyle: { color: theme.primary, borderRadius: 6 }, label: wfLabel("", "top", theme.text), data: totArr },
          { name: lang === "fa" ? "افزایش" : "Gain", type: "bar", stack: "wf", itemStyle: { color: theme.positive, borderRadius: 6 }, label: wfLabel("+", "top", theme.text), data: posArr },
          { name: lang === "fa" ? "کاهش" : "Cost", type: "bar", stack: "wf", itemStyle: { color: theme.negative, borderRadius: 6 }, label: wfLabel("-", "bottom", theme.negative), data: negArr }
        ]
      };
    }

    /* 6. Funnel */
    if (type === "funnel") {
      var fItems = chart.items || [];
      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: escapedItemTooltip(theme, lang, unit, false),
        series: [{
          type: "funnel",
          left: "10%",
          top: 20,
          bottom: 20,
          width: "80%",
          sort: "descending",
          gap: 4,
          label: {
            show: true,
            position: "inside",
            color: "#ffffff",
            fontFamily: "Vazirmatn, sans-serif",
            fontWeight: 700,
            formatter: function (p) { return p.name + " — " + L.formatNumber(p.value, lang); }
          },
          itemStyle: { borderColor: theme.surface, borderWidth: 2, borderRadius: 6 },
          data: fItems.map(function (it) { return { name: it.label, value: it.value }; }),
          animationDuration: 1000
        }]
      };
    }

    /* 7. Radar */
    if (type === "radar") {
      var indicators = chart.indicators || [];
      var rSeries = chart.series || [];
      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: Object.assign(baseTooltip(theme, "item"), {
          formatter: function (p) {
            var vals = Array.isArray(p.value) ? p.value : [];
            var rows = ["<strong>" + escapeHtml(p.name || "") + "</strong>"];
            indicators.forEach(function (ind, i) {
              rows.push(escapeHtml(ind.name) + ": " + escapeHtml(L.formatNumber(vals[i], lang)));
            });
            return rows.join("<br>");
          }
        }),
        legend: { bottom: 0, textStyle: axisLabelStyle },
        radar: {
          center: ["50%", "46%"],
          radius: "66%",
          indicator: indicators,
          axisName: { color: theme.textSecondary, fontFamily: "Vazirmatn, sans-serif", fontWeight: 600 },
          splitArea: { areaStyle: { color: [theme.surface, theme.subtle] } },
          splitLine: { lineStyle: { color: theme.border } }
        },
        series: [{
          type: "radar",
          data: rSeries.map(function (s, idx) {
            return {
              name: s.name,
              value: s.values,
              areaStyle: { opacity: 0.22 },
              lineStyle: { width: 2.5 }
            };
          }),
          animationDuration: 1000
        }]
      };
    }

    /* 8. Gauge */
    if (type === "gauge") {
      var maxV = chart.max || 100;
      return {
        textStyle: ts,
        series: [{
          type: "gauge",
          startAngle: 205,
          endAngle: -25,
          min: 0,
          max: maxV,
          progress: { show: true, width: 18, roundCap: true, itemStyle: { color: theme.primary } },
          pointer: { show: true, length: "58%", width: 5, itemStyle: { color: theme.accent } },
          axisLine: { roundCap: true, lineStyle: { width: 18, color: [[1, theme.subtle]] } },
          axisTick: { show: false },
          splitLine: { length: 10, lineStyle: { width: 2, color: theme.border } },
          axisLabel: {
            distance: 22,
            color: theme.textMuted,
            fontSize: 11,
            formatter: function (v) { return L.formatNumber(v, lang); }
          },
          detail: {
            valueAnimation: true,
            fontSize: 26,
            fontWeight: 800,
            fontFamily: "Vazirmatn, sans-serif",
            color: theme.text,
            offsetCenter: [0, "62%"],
            formatter: function (v) { return fmtVal(v, lang, unit); }
          },
          title: { offsetCenter: [0, "84%"], fontSize: 13, color: theme.textSecondary, fontFamily: "Vazirmatn, sans-serif" },
          data: [{ value: chart.value || 0, name: chart.label || "" }],
          animationDuration: 1300
        }]
      };
    }

    /* 9. Sankey Flow */
    if (type === "sankey") {
      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: escapedItemTooltip(theme, lang, unit, false),
        series: [{
          type: "sankey",
          left: 16,
          right: 24,
          top: 16,
          bottom: 16,
          emphasis: { focus: "adjacency" },
          data: chart.nodes || [],
          links: chart.links || [],
          label: { color: theme.text, fontFamily: "Vazirmatn, sans-serif", fontWeight: 600 },
          lineStyle: { color: "gradient", curveness: 0.5, opacity: 0.48 },
          itemStyle: { borderWidth: 1, borderColor: theme.surface }
        }]
      };
    }

    /* 10. Treemap / Sunburst */
    if (type === "treemap" || type === "sunburst") {
      return {
        color: theme.palette,
        textStyle: ts,
        tooltip: escapedItemTooltip(theme, lang, unit, false),
        series: [{
          type: type,
          radius: type === "sunburst" ? ["18%", "88%"] : undefined,
          roam: false,
          nodeClick: "zoomToNode",
          breadcrumb: type === "treemap" ? { show: true, itemStyle: { color: theme.subtle, textStyle: { color: theme.text } } } : undefined,
          label: { color: "#ffffff", fontFamily: "Vazirmatn, sans-serif", fontWeight: 700 },
          itemStyle: { borderColor: theme.surface, borderWidth: 2, borderRadius: 6 },
          data: chart.data || []
        }]
      };
    }

    /* 11. Heatmap */
    if (type === "heatmap") {
      var hmVals = chart.values || [];
      var nums = hmVals.map(function (v) { return v[2]; });
      var minH = Math.min.apply(null, nums), maxH = Math.max.apply(null, nums);
      return {
        textStyle: ts,
        tooltip: Object.assign(baseTooltip(theme, "item"), {
          formatter: function (p) {
            return escapeHtml(chart.yLabels[p.value[1]] || "") + " • " + escapeHtml(chart.xLabels[p.value[0]] || "") +
              "<br><strong>" + escapeHtml(fmtVal(p.value[2], lang, unit)) + "</strong>";
          }
        }),
        grid: { left: 16, right: 20, top: 16, bottom: 52, containLabel: true },
        xAxis: { type: "category", data: chart.xLabels || [], splitArea: { show: true }, axisLabel: axisLabelStyle },
        yAxis: { type: "category", data: chart.yLabels || [], splitArea: { show: true }, axisLabel: truncAxisLabel },
        visualMap: {
          min: minH,
          max: maxH,
          orient: "horizontal",
          left: "center",
          bottom: 0,
          textStyle: axisLabelStyle,
          inRange: { color: ["#f4f4f5", "#e4e4e7", "#cbd5e1", "#94a3b8"] }
        },
        series: [{
          type: "heatmap",
          data: hmVals,
          label: {
            show: true,
            color: theme.text,
            fontFamily: "Vazirmatn, sans-serif",
            formatter: function (p) { return L.formatNumber(p.value[2], lang); }
          }
        }]
      };
    }

    /* 12. Animated Bar Chart Race (ECharts Timeline + realtimeSort) */
    if (type === "bar-race") {
      var frames = chart.frames || [];
      var maxRaceVal = 0;
      frames.forEach(function (f) {
        (f.items || []).forEach(function (it) { maxRaceVal = Math.max(maxRaceVal, Number(it.value) || 0); });
      });
      var colorMap = {};
      var cCounter = 0;
      frames.forEach(function (f) {
        (f.items || []).forEach(function (it) {
          if (!colorMap[it.label]) {
            colorMap[it.label] = theme.palette[cCounter % theme.palette.length];
            cCounter++;
          }
        });
      });

      return {
        textStyle: ts,
        baseOption: {
          timeline: {
            axisType: "category",
            autoPlay: true,
            playInterval: 1700,
            loop: true,
            bottom: 4,
            left: 24,
            right: 24,
            data: frames.map(function (f) { return L.formatDateLabel(f.period, lang); }),
            label: { color: theme.textSecondary, fontFamily: "Vazirmatn, sans-serif" },
            lineStyle: { color: theme.border },
            controlStyle: { color: theme.primary, borderColor: theme.primary },
            checkpointStyle: { color: theme.primary, borderColor: theme.surface }
          },
          tooltip: escapedAxisTooltip(theme, lang, unit, "shadow"),
          grid: { left: 16, right: 64, top: 20, bottom: 58, containLabel: true },
          xAxis: {
            type: "value",
            max: Math.ceil(maxRaceVal * 1.15) || 100,
            axisLabel: Object.assign({}, axisLabelStyle, {
              formatter: function (v) { return L.formatCompact(v, lang); }
            }),
            splitLine: splitLine
          },
          yAxis: {
            type: "category",
            inverse: true,
            animationDuration: 300,
            animationDurationUpdate: 300,
            axisLabel: truncAxisLabel
          },
          series: [{
            type: "bar",
            realtimeSort: true,
            barMaxWidth: 28,
            label: {
              show: true,
              position: "right",
              valueAnimation: true,
              color: theme.text,
              fontFamily: "Vazirmatn, sans-serif",
              fontWeight: 800,
              formatter: function (p) { return fmtVal(p.value, lang, unit); }
            }
          }],
          animationDuration: 0,
          animationDurationUpdate: 900,
          animationEasingUpdate: "linear"
        },
        options: frames.map(function (f) {
          var sorted = (f.items || []).slice().sort(function (a, b) { return b.value - a.value; });
          return {
            yAxis: { data: sorted.map(function (it) { return it.label; }) },
            graphic: [{
              type: "text",
              right: 28,
              bottom: 66,
              style: {
                text: L.formatDateLabel(f.period, lang),
                font: "800 32px Vazirmatn, sans-serif",
                fill: theme.textMuted,
                opacity: 0.28
              }
            }],
            series: [{
              data: sorted.map(function (it) {
                return { value: it.value, itemStyle: { color: colorMap[it.label], borderRadius: [0, 8, 8, 0] } };
              })
            }]
          };
        })
      };
    }

    /* 13. Gapminder 2-Parameter / 3-Parameter Timeline Scatter (2 parameters changing over time!) */
    if (type === "timeline-scatter") {
      var sFrames = chart.seriesData || [];
      var xs = [], ys = [], sizes = [];
      var cats = {};
      sFrames.forEach(function (sf) {
        (sf.points || []).forEach(function (pt) {
          xs.push(Number(pt.x) || 0);
          ys.push(Number(pt.y) || 0);
          sizes.push(Number(pt.size) || 24);
          var cName = pt.category || pt.name;
          if (!cats[cName]) cats[cName] = Object.keys(cats).length;
        });
      });
      var maxS = Math.max.apply(null, sizes) || 1;
      var minX = Math.min(0, Math.min.apply(null, xs)), maxX = Math.max.apply(null, xs) * 1.15 || 100;
      var minY = Math.min(0, Math.min.apply(null, ys)), maxY = Math.max.apply(null, ys) * 1.15 || 100;

      return {
        baseOption: {
          color: theme.palette,
          textStyle: ts,
          timeline: {
            axisType: "category",
            autoPlay: true,
            playInterval: 1900,
            loop: true,
            bottom: 4,
            left: 24,
            right: 24,
            data: sFrames.map(function (sf) { return L.formatDateLabel(sf.period, lang); }),
            label: { color: theme.textSecondary, fontFamily: "Vazirmatn, sans-serif" },
            lineStyle: { color: theme.border },
            controlStyle: { color: theme.primary, borderColor: theme.primary },
            checkpointStyle: { color: theme.primary, borderColor: theme.surface }
          },
          tooltip: Object.assign(baseTooltip(theme, "item"), {
            formatter: function (p) {
              var d = p.data;
              return "<strong>" + escapeHtml(d.name) + "</strong><br>" +
                escapeHtml(chart.xLabel || "X") + ": " + escapeHtml(fmtVal(d.value[0], lang, chart.xUnit)) + "<br>" +
                escapeHtml(chart.yLabel || "Y") + ": " + escapeHtml(fmtVal(d.value[1], lang, chart.yUnit)) +
                (chart.sizeLabel ? "<br>" + escapeHtml(chart.sizeLabel) + ": " + escapeHtml(fmtVal(d.value[2], lang, chart.sizeUnit)) : "");
            }
          }),
          grid: { left: 20, right: 24, top: 34, bottom: 86, containLabel: true },
          xAxis: {
            type: "value",
            name: chart.xLabel || "",
            nameLocation: "middle",
            nameGap: 28,
            nameTextStyle: axisLabelStyle,
            min: minX,
            max: Math.ceil(maxX),
            axisLabel: Object.assign({}, axisLabelStyle, {
              formatter: function (v) { return L.formatCompact(v, lang); }
            }),
            splitLine: splitLine
          },
          yAxis: {
            type: "value",
            name: chart.yLabel || "",
            nameTextStyle: axisLabelStyle,
            min: minY,
            max: Math.ceil(maxY),
            axisLabel: Object.assign({}, axisLabelStyle, {
              formatter: function (v) { return L.formatCompact(v, lang); }
            }),
            splitLine: splitLine
          },
          series: [{
            type: "scatter",
            symbolSize: function (val) {
              var rawSize = val[2] || 20;
              return Math.max(16, Math.min(58, (rawSize / maxS) * 52));
            },
            label: {
              show: true,
              position: "top",
              color: theme.text,
              fontFamily: "Vazirmatn, sans-serif",
              fontWeight: 700,
              formatter: function (p) { return p.data.name; }
            },
            emphasis: { scale: 1.25 }
          }],
          animationDurationUpdate: 1100,
          animationEasingUpdate: "cubicInOut"
        },
        options: sFrames.map(function (sf) {
          return {
            graphic: [{
              type: "text",
              right: 28,
              top: 22,
              style: {
                text: L.formatDateLabel(sf.period, lang),
                font: "800 34px Vazirmatn, sans-serif",
                fill: theme.textMuted,
                opacity: 0.25
              }
            }],
            series: [{
              data: (sf.points || []).map(function (pt) {
                var cIdx = cats[pt.category || pt.name] || 0;
                return {
                  name: pt.name,
                  value: [pt.x, pt.y, pt.size || 24],
                  itemStyle: {
                    color: theme.palette[cIdx % theme.palette.length],
                    opacity: 0.85,
                    shadowBlur: 12,
                    shadowColor: "rgba(0,0,0,0.18)"
                  }
                };
              })
            }]
          };
        })
      };
    }

    /* 14. Dual-Parameter Synchronized Timeline (Bars + Line unfolding over time!) */
    if (type === "timeline-dual") {
      var periods = (chart.periods || []).map(function (p) { return L.formatDateLabel(p, lang); });
      var bm = chart.barMetric || { name: "Metric A", values: [] };
      var lm = chart.lineMetric || { name: "Metric B", values: [] };
      var maxB = Math.ceil(Math.max.apply(null, (bm.values || [1]).concat([1])) * 1.15);
      var minL = Math.floor(Math.min(0, Math.min.apply(null, lm.values || [0])));
      var maxL = Math.ceil(Math.max.apply(null, (lm.values || [1]).concat([1])) * 1.15);

      return {
        textStyle: ts,
        baseOption: {
          color: [theme.primary, theme.palette[2]],
          timeline: {
            axisType: "category",
            autoPlay: true,
            playInterval: 1500,
            loop: true,
            bottom: 4,
            left: 24,
            right: 24,
            data: periods,
            label: { color: theme.textSecondary, fontFamily: "Vazirmatn, sans-serif" },
            lineStyle: { color: theme.border },
            controlStyle: { color: theme.primary, borderColor: theme.primary },
            checkpointStyle: { color: theme.primary, borderColor: theme.surface }
          },
          tooltip: Object.assign(baseTooltip(theme, "axis"), {
            axisPointer: { type: "cross" },
            formatter: function (params) {
              var list = Array.isArray(params) ? params : [params];
              if (!list.length) return "";
              var head = escapeHtml(list[0].axisValueLabel || list[0].name || "");
              var lines = head ? ["<strong>" + head + "</strong>"] : [];
              list.forEach(function (p) {
                if (p.value === undefined || p.value === null) return;
                var u = p.seriesIndex === 0 ? bm.unit : lm.unit;
                lines.push((p.marker || "") + escapeHtml(p.seriesName || "") + ": " + escapeHtml(fmtVal(p.value, lang, u)));
              });
              return lines.join("<br>");
            }
          }),
          legend: { top: 4, data: [bm.name, lm.name], textStyle: axisLabelStyle },
          grid: { left: 18, right: 20, top: 64, bottom: 64, containLabel: true },
          xAxis: { type: "category", data: periods, axisLine: axisLine, axisLabel: axisLabelStyle },
          yAxis: [
            {
              type: "value",
              name: bm.unit || "",
              max: maxB,
              nameTextStyle: axisLabelStyle,
              axisLabel: Object.assign({}, axisLabelStyle, {
                formatter: function (v) { return L.formatCompact(v, lang); }
              }),
              splitLine: splitLine
            },
            {
              type: "value",
              name: lm.unit || "",
              min: minL,
              max: maxL,
              nameTextStyle: axisLabelStyle,
              axisLabel: Object.assign({}, axisLabelStyle, {
                formatter: function (v) { return L.formatNumber(v, lang); }
              }),
              splitLine: { show: false }
            }
          ],
          series: [
            {
              name: bm.name,
              type: "bar",
              yAxisIndex: 0,
              barMaxWidth: 34,
              itemStyle: { color: theme.primary, borderRadius: [6, 6, 2, 2] }
            },
            {
              name: lm.name,
              type: "line",
              yAxisIndex: 1,
              smooth: 0.3,
              symbolSize: 8,
              itemStyle: { color: theme.palette[2] },
              lineStyle: { width: 3, color: theme.palette[2] }
            }
          ],
          animationDurationUpdate: 650
        },
        options: periods.map(function (pName, stepIdx) {
          return {
            graphic: [{
              type: "text",
              left: "center",
              top: 32,
              style: {
                text: pName,
                font: "800 22px Vazirmatn, sans-serif",
                fill: theme.textMuted,
                opacity: 0.25
              }
            }],
            series: [
              { data: bm.values.map(function (v, idx) { return idx <= stepIdx ? v : null; }) },
              { data: lm.values.map(function (v, idx) { return idx <= stepIdx ? v : null; }) }
            ]
          };
        })
      };
    }

    /* 15. 3D Bar (ECharts-GL WebGL) */
    if (type === "3d-bar") {
      var xL = (chart.xLabels || []).map(function (x) { return L.formatDateLabel(x, lang); });
      var yL = chart.yLabels || [];
      var vals3d = chart.values || [];
      var zMax = Math.max.apply(null, vals3d.map(function (p) { return p[2]; }).concat([1]));
      return {
        textStyle: ts,
        tooltip: Object.assign(baseTooltip(theme, "item"), {
          formatter: function (p) {
            var v = p.value;
            return "<strong>" + escapeHtml(yL[v[1]] || "") + " • " + escapeHtml(xL[v[0]] || "") + "</strong><br>" +
              escapeHtml(fmtVal(v[2], lang, unit));
          }
        }),
        visualMap: {
          max: zMax,
          show: true,
          left: 10,
          bottom: 16,
          itemHeight: 84,
          text: [L.formatCompact(zMax, lang), L.formatCompact(0, lang)],
          textStyle: axisLabelStyle,
          inRange: { color: ["#e4e4e7", "#94a3b8", "#475569", "#18181b"] }
        },
        xAxis3D: { type: "category", data: xL, name: chart.xLabel || "", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        yAxis3D: { type: "category", data: yL, name: chart.yLabel || "", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        zAxis3D: {
          type: "value",
          name: chart.zLabel || unit,
          nameTextStyle: axisLabelStyle,
          axisLabel: Object.assign({}, axisLabelStyle, {
            formatter: function (v) { return L.formatCompact(v, lang); }
          })
        },
        grid3D: {
          boxWidth: 132,
          boxDepth: 92,
          boxHeight: 74,
          viewControl: { alpha: 24, beta: 40, distance: 278, autoRotate: Boolean(chart.autoRotate), autoRotateSpeed: 10 },
          light: { main: { intensity: 1.25, shadow: true }, ambient: { intensity: 0.45 } }
        },
        series: [{
          type: "bar3D",
          data: vals3d,
          shading: "lambert",
          label: { show: false },
          emphasis: { label: { show: true, textStyle: { fontSize: 13, color: theme.text } } }
        }]
      };
    }

    /* 16. 3D Scatter / Bubble (ECharts-GL WebGL) */
    if (type === "3d-scatter") {
      var pts3d = chart.points || [];
      var cat3d = {};
      pts3d.forEach(function (pt) {
        var c = pt.category || pt.name;
        if (!cat3d[c]) cat3d[c] = Object.keys(cat3d).length;
      });
      return {
        textStyle: ts,
        tooltip: Object.assign(baseTooltip(theme, "item"), {
          formatter: function (p) {
            var d = p.data;
            return "<strong>" + escapeHtml(d.name) + "</strong><br>" +
              escapeHtml(chart.xLabel || "X") + ": " + escapeHtml(fmtVal(d.value[0], lang, chart.xUnit)) + "<br>" +
              escapeHtml(chart.yLabel || "Y") + ": " + escapeHtml(fmtVal(d.value[1], lang, chart.yUnit)) + "<br>" +
              escapeHtml(chart.zLabel || "Z") + ": " + escapeHtml(fmtVal(d.value[2], lang, chart.zUnit));
          }
        }),
        xAxis3D: { type: "value", name: chart.xLabel || "X", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        yAxis3D: { type: "value", name: chart.yLabel || "Y", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        zAxis3D: { type: "value", name: chart.zLabel || "Z", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        grid3D: {
          boxWidth: 120,
          boxDepth: 120,
          boxHeight: 100,
          viewControl: { alpha: 22, beta: 38, distance: 220, autoRotate: Boolean(chart.autoRotate), autoRotateSpeed: 10 },
          light: { main: { intensity: 1.2 }, ambient: { intensity: 0.5 } }
        },
        series: [{
          type: "scatter3D",
          symbolSize: function (val) { return Math.max(12, Math.min(34, (val[3] || 18))); },
          data: pts3d.map(function (pt) {
            var cIdx = cat3d[pt.category || pt.name] || 0;
            return {
              name: pt.name,
              value: [pt.x, pt.y, pt.z, pt.size || 18],
              itemStyle: { color: theme.palette[cIdx % theme.palette.length], opacity: 0.9 }
            };
          })
        }]
      };
    }

    /* 17. 3D Surface (ECharts-GL WebGL) */
    if (type === "3d-surface") {
      var ptsSurf = chart.points || [];
      if (!ptsSurf.length && chart.matrix) {
        chart.matrix.forEach(function (row, yi) {
          row.forEach(function (zv, xi) { ptsSurf.push([xi, yi, zv]); });
        });
      }
      var zVals = ptsSurf.map(function (p) { return p[2]; });
      var minZ = Math.min.apply(null, zVals.concat([0])), maxZ = Math.max.apply(null, zVals.concat([1]));
      return {
        textStyle: ts,
        tooltip: escapedItemTooltip(theme, lang, unit, false),
        visualMap: {
          min: minZ,
          max: maxZ,
          left: 10,
          bottom: 16,
          itemHeight: 84,
          textStyle: axisLabelStyle,
          inRange: { color: ["#e4e4e7", "#94a3b8", "#475569", "#18181b"] }
        },
        xAxis3D: { type: "value", name: chart.xLabel || "X", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        yAxis3D: { type: "value", name: chart.yLabel || "Y", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        zAxis3D: { type: "value", name: chart.zLabel || "Z", nameTextStyle: axisLabelStyle, axisLabel: axisLabelStyle },
        grid3D: {
          boxWidth: 120,
          boxDepth: 120,
          boxHeight: 75,
          viewControl: { alpha: 26, beta: 42, distance: 260, autoRotate: Boolean(chart.autoRotate), autoRotateSpeed: 9 }
        },
        series: [{
          type: "surface",
          wireframe: { show: true, lineStyle: { opacity: 0.25 } },
          data: ptsSurf
        }]
      };
    }

    return null;
  }

  /* Lightweight Inline Fallback (only used if window.echarts wasn't loaded) */
  function renderLiteFallback(host, chart, lang) {
    var items = chart.items || (chart.labels || []).map(function (lb, i) {
      var vals = chart.values || (chart.series && chart.series[0] ? chart.series[0].values : []);
      return { label: L.formatDateLabel(lb, lang), value: vals[i] || 0 };
    });
    if (!items.length) {
      host.appendChild(el("div", "viz-subtitle", UI_TEXT[lang].noData));
      return;
    }
    var list = el("div", "hbar-list");
    var maxVal = Math.max.apply(null, items.map(function (it) { return Math.abs(Number(it.value) || 0); })) || 1;
    items.forEach(function (it, idx) {
      var row = el("div", "hbar-row");
      row.appendChild(el("div", "hbar-label", it.label));
      var track = el("div", "hbar-track");
      var fill = el("div", "hbar-fill");
      fill.style.background = getColor(idx, host);
      track.appendChild(fill);
      row.appendChild(track);
      row.appendChild(el("div", "hbar-val ltr-num", fmtVal(it.value, lang, chart.unit)));
      list.appendChild(row);
      requestAnimationFrame(function () {
        fill.style.width = Math.max(2, (Math.abs(Number(it.value) || 0) / maxVal) * 100) + "%";
      });
    });
    host.appendChild(list);
  }

  function renderChart(host, chart, lang) {
    cleanupHostChart(host);
    host.innerHTML = "";
    host.classList.remove("is-3d", "is-timeline");
    if (!chart) return;
    activeColorScope = host;
    var type = chart.type || "bar";
    var is3d = is3dType(type);
    var isTl = isTimelineType(type);
    if (is3d) host.classList.add("is-3d");
    if (isTl) host.classList.add("is-timeline");

    if (!global.echarts) {
      renderLiteFallback(host, chart, lang);
      return;
    }

    var t = UI_TEXT[lang];
    var rotateOn = Boolean(chart.autoRotate);
    var instRef = null;
    var theme = resolveThemeTokens(host);
    var option = buildEChartsOption(chart, lang, theme);
    if (!option) {
      renderLiteFallback(host, chart, lang);
      return null;
    }

    var btnPng = el("button", "viz-btn sm chart-export-png-btn", t.exportPng);

    if (is3d) {
      var bar3d = el("div", "chart-3d-bar");
      bar3d.appendChild(el("span", "viz-subtitle", t.dragHint3d));
      var ctrls = el("div", "viz-controls");
      var btnRot = el("button", "viz-btn sm" + (rotateOn ? " active" : ""), t.autoRotate);
      var btnOrbit = el("button", "viz-btn sm", t.view3d);
      var btnTop = el("button", "viz-btn sm", t.viewTop);
      ctrls.appendChild(btnRot);
      ctrls.appendChild(btnOrbit);
      ctrls.appendChild(btnTop);
      ctrls.appendChild(btnPng);
      bar3d.appendChild(ctrls);
      host.appendChild(bar3d);

      btnRot.addEventListener("click", function () {
        rotateOn = !rotateOn;
        btnRot.classList.toggle("active", rotateOn);
        if (instRef && !instRef.isDisposed()) {
          instRef.setOption({ grid3D: { viewControl: { autoRotate: rotateOn } } });
        }
      });
      btnOrbit.addEventListener("click", function () {
        if (instRef && !instRef.isDisposed()) {
          instRef.setOption({ grid3D: { viewControl: { alpha: 24, beta: 40 } } });
        }
      });
      btnTop.addEventListener("click", function () {
        if (instRef && !instRef.isDisposed()) {
          instRef.setOption({ grid3D: { viewControl: { alpha: 84, beta: 0 } } });
        }
      });
    } else {
      var actionsBar = el("div", "chart-actions-bar");
      actionsBar.appendChild(btnPng);
      host.appendChild(actionsBar);
    }

    var canvas = el("div", "chart-canvas");
    host.appendChild(canvas);

    btnPng.addEventListener("click", function () {
      if (!instRef || instRef.isDisposed()) return;
      try {
        var dataUrl = instRef.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: theme.surface || "#ffffff" });
        global.__vizLastExportPng = dataUrl;
        var a = document.createElement("a");
        a.href = dataUrl;
        a.download = "vizmotion-" + (type || "chart") + ".png";
        a.click();
      } catch (e) {}
    });

    try {
      var instance = global.echarts.init(canvas, null, { renderer: "canvas" });
      instRef = instance;
      instance.setOption(option);
      ensureResizeObserver();
      if (sharedResizeObserver) sharedResizeObserver.observe(canvas);
      activeRegistry.push({ host: host, canvas: canvas, chartSpec: chart, lang: lang, instance: instance });
      return instance;
    } catch (err) {
      canvas.innerHTML = "";
      if (is3d) {
        host.appendChild(el("div", "audit-alert", t.webglFallback));
      } else {
        renderLiteFallback(host, chart, lang);
      }
      return null;
    }
  }

  function refreshAllChartsTheme() {
    activeRegistry.forEach(function (entry) {
      if (!document.body.contains(entry.host) || !entry.instance || entry.instance.isDisposed()) return;
      var theme = resolveThemeTokens(entry.host);
      var opt = buildEChartsOption(entry.chartSpec, entry.lang, theme);
      if (opt) {
        try { entry.instance.setOption(opt, true); } catch (e) {}
      }
    });
  }

  /* Interactive Sortable Data Table */
  function renderDataTable(host, headers, rows, lang) {
    host.innerHTML = "";
    var t = UI_TEXT[lang];
    if (!rows || !rows.length) {
      host.appendChild(el("div", "empty-state-box", t.noData));
      return;
    }
    if (!headers || !headers.length) return;
    var MAX_ROWS = 150;
    if (rows.length > MAX_ROWS) {
      host.appendChild(el(
        "div",
        "table-cap-notice",
        t.tableCapNotice
          .replace("{shown}", L.formatNumber(MAX_ROWS, lang))
          .replace("{total}", L.formatNumber(rows.length, lang))
      ));
    }
    var wrap = el("div", "viz-table-wrap");
    var tbl = el("table", "viz-table");
    var thead = el("thead");
    var trHead = el("tr");
    var sortState = { col: null, asc: true };

    function buildBody(dataRows) {
      var oldBody = tbl.querySelector("tbody");
      if (oldBody) oldBody.remove();
      var tbody = el("tbody");
      dataRows.slice(0, MAX_ROWS).forEach(function (r) {
        var tr = el("tr");
        headers.forEach(function (h) {
          var val = r[h];
          var isNum = typeof val === "number";
          var td = el("td", isNum ? "ltr-num" : "");
          td.textContent = isNum ? L.formatNumber(val, lang) : String(val === undefined || val === null ? "" : val);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
    }

    headers.forEach(function (h) {
      var th = el("th", "", h);
      th.addEventListener("click", function () {
        sortState.asc = sortState.col === h ? !sortState.asc : true;
        sortState.col = h;
        var sorted = rows.slice().sort(function (a, b) {
          var va = a[h], vb = b[h];
          if (typeof va === "number" && typeof vb === "number") return sortState.asc ? va - vb : vb - va;
          return sortState.asc ? String(va || "").localeCompare(String(vb || "")) : String(vb || "").localeCompare(String(va || ""));
        });
        buildBody(sorted);
      });
      trHead.appendChild(th);
    });
    thead.appendChild(trHead);
    tbl.appendChild(thead);
    buildBody(rows);
    wrap.appendChild(tbl);
    host.appendChild(wrap);
  }

  /* Mode 1: Interactive Data Story */
  function renderStoryMode(main, spec, lang) {
    var t = UI_TEXT[lang];
    var scenes = spec.scenes || [];
    if (!scenes.length) return;

    var toolbar = el("div", "story-toolbar");
    var playBtn = el("button", "viz-btn primary", t.play);
    var prevBtn = el("button", "viz-btn", t.prev);
    var nextBtn = el("button", "viz-btn", t.next);
    var status = el("span", "viz-subtitle", t.sceneOf.replace("{i}", "1").replace("{n}", String(scenes.length)));
    var track = el("div", "story-progress-track");
    var fill = el("div", "story-progress-fill");
    track.appendChild(fill);
    toolbar.appendChild(playBtn);
    toolbar.appendChild(prevBtn);
    toolbar.appendChild(nextBtn);
    toolbar.appendChild(track);
    toolbar.appendChild(status);
    main.appendChild(toolbar);

    var list = el("div", "story-list");
    var sceneNodes = [];
    var rendered = {};
    var activeIdx = 0;
    var autoTimer = null;

    scenes.forEach(function (sc, idx) {
      var card = el("article", "story-scene");
      card.dataset.idx = String(idx);

      var textCol = el("div");
      if (sc.badge) textCol.appendChild(el("span", "scene-badge", sc.badge));
      textCol.appendChild(el("h2", "scene-title", sc.title));
      textCol.appendChild(el("p", "scene-explanation", sc.plainExplanation || ""));
      if (sc.takeaway) {
        var tk = el("div", "scene-takeaway");
        tk.appendChild(el("strong", "", t.takeawayLabel + " "));
        tk.appendChild(document.createTextNode(sc.takeaway));
        textCol.appendChild(tk);
      }

      var chartCol = el("div", "chart-box");
      card.appendChild(textCol);
      card.appendChild(chartCol);
      list.appendChild(card);
      sceneNodes.push({ card: card, chartCol: chartCol, scene: sc });
    });
    main.appendChild(list);

    function activateScene(idx, scrollInto) {
      activeIdx = Math.max(0, Math.min(scenes.length - 1, idx));
      sceneNodes.forEach(function (entry, i) {
        entry.card.classList.toggle("is-active", i === activeIdx);
        if (i === activeIdx) {
          entry.card.classList.add("is-visible");
          if (!rendered[i]) {
            rendered[i] = true;
            renderChart(entry.chartCol, entry.scene.chart, lang);
          }
        }
      });
      fill.style.width = (((activeIdx + 1) / scenes.length) * 100).toFixed(1) + "%";
      status.textContent = t.sceneOf.replace("{i}", L.formatNumber(activeIdx + 1, lang)).replace("{n}", L.formatNumber(scenes.length, lang));
      if (scrollInto) sceneNodes[activeIdx].card.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function renderAllStoryScenes() {
      sceneNodes.forEach(function (entry, i) {
        entry.card.classList.add("is-visible");
        if (!rendered[i]) {
          rendered[i] = true;
          renderChart(entry.chartCol, entry.scene.chart, lang);
        }
      });
    }

    global.addEventListener("beforeprint", renderAllStoryScenes);
    global.__vizPreparePrint = renderAllStoryScenes;

    if ("IntersectionObserver" in global) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (ent) {
          if (ent.isIntersecting) {
            var i = Number(ent.target.dataset.idx);
            ent.target.classList.add("is-visible");
            if (!rendered[i]) {
              rendered[i] = true;
              renderChart(sceneNodes[i].chartCol, sceneNodes[i].scene.chart, lang);
              runGsap(function (gsap) {
                gsap.from(ent.target, { y: 20, opacity: 0.5, duration: 0.5, ease: "power2.out", clearProps: "transform,opacity" });
              });
            }
            activateScene(i, false);
          }
        });
      }, { threshold: 0.25 });
      sceneNodes.forEach(function (entry) { io.observe(entry.card); });
    } else {
      renderAllStoryScenes();
    }
    activateScene(0, false);

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
        playBtn.textContent = t.play;
      }
    }

    playBtn.addEventListener("click", function () {
      if (autoTimer) stopAuto();
      else {
        playBtn.textContent = t.pause;
        autoTimer = setInterval(function () {
          if (activeIdx + 1 >= scenes.length) stopAuto();
          else activateScene(activeIdx + 1, true);
        }, 4800);
      }
    });
    prevBtn.addEventListener("click", function () { stopAuto(); activateScene(activeIdx - 1, true); });
    nextBtn.addEventListener("click", function () { stopAuto(); activateScene(activeIdx + 1, true); });
  }

  /* Mode 2: Video-like Motion Timeline Player */
  function renderPlayerMode(main, spec, lang) {
    var t = UI_TEXT[lang];
    var scenes = spec.scenes || [];
    if (!scenes.length) return;

    var shell = el("section", "player-shell");
    var stage = el("div", "player-stage");
    var printAll = el("div", "player-print-all");
    var transport = el("div", "player-transport");
    var scrubRow = el("div", "player-scrubber-row");
    var dots = el("div", "player-dots");
    var status = el("span", "viz-subtitle");
    scrubRow.appendChild(dots);
    scrubRow.appendChild(status);

    var ctrlRow = el("div", "player-controls-row");
    var leftCtrls = el("div", "viz-controls");
    var playBtn = el("button", "viz-btn primary", t.pause);
    var prevBtn = el("button", "viz-btn", t.prev);
    var nextBtn = el("button", "viz-btn", t.next);
    leftCtrls.appendChild(prevBtn);
    leftCtrls.appendChild(playBtn);
    leftCtrls.appendChild(nextBtn);

    var speedSelect = el("select", "dash-select");
    [["0.75", "0.75x"], ["1", "1x"], ["1.5", "1.5x"], ["2", "2x"]].forEach(function (pair) {
      var opt = el("option", "", t.speed + " " + pair[1]);
      opt.value = pair[0];
      if (pair[0] === "1") opt.selected = true;
      speedSelect.appendChild(opt);
    });
    ctrlRow.appendChild(leftCtrls);
    ctrlRow.appendChild(speedSelect);

    transport.appendChild(scrubRow);
    transport.appendChild(ctrlRow);
    shell.appendChild(stage);
    shell.appendChild(transport);
    shell.appendChild(printAll);
    main.appendChild(shell);

    var idx = 0;
    var playing = true;
    var speed = 1;
    var progress = 0;
    var baseMs = 6800;
    var lastTick = performance.now();
    var activeChartInst = null;
    var printPrepared = false;

    function getSceneTimelineStepMs(scChart) {
      var ct = (scChart && scChart.type) || "";
      if (ct === "timeline-scatter") return 1900;
      if (ct === "bar-race") return 1700;
      if (ct === "timeline-dual") return 1500;
      return 1600;
    }

    function syncActiveTimeline(inst, scChart) {
      if (!inst || inst.isDisposed() || !scChart || !isTimelineType(scChart.type || "")) return;
      try {
        inst.setOption({ timeline: { playInterval: Math.round(getSceneTimelineStepMs(scChart) / speed) } });
        inst.dispatchAction({ type: "timelinePlayChange", playState: Boolean(playing) });
      } catch (e) {}
    }

    var printInstances = [];
    function preparePlayerPrint() {
      if (!printPrepared) {
        printPrepared = true;
        printAll.innerHTML = "";
        scenes.forEach(function (sc) {
          var card = el("article", "player-print-card");
          if (sc.badge) card.appendChild(el("span", "scene-badge", sc.badge));
          card.appendChild(el("h2", "scene-title", sc.title));
          if (sc.plainExplanation) card.appendChild(el("p", "scene-explanation", sc.plainExplanation));
          if (sc.takeaway) {
            var tk = el("div", "scene-takeaway");
            tk.appendChild(el("strong", "", t.takeawayLabel + " "));
            tk.appendChild(document.createTextNode(sc.takeaway));
            card.appendChild(tk);
          }
          var box = el("div", "chart-box");
          card.appendChild(box);
          printAll.appendChild(card);
          var inst = renderChart(box, sc.chart, lang);
          if (inst) printInstances.push(inst);
        });
      }
      var targetW = printAll.clientWidth > 200 ? printAll.clientWidth - 40 : 760;
      printInstances.forEach(function (inst) {
        if (inst && !inst.isDisposed()) {
          try { inst.resize({ width: targetW }); } catch (e) {}
        }
      });
    }

    global.addEventListener("beforeprint", preparePlayerPrint);
    if (global.matchMedia) {
      var printMql = global.matchMedia("print");
      var onPrintMql = function (e) { if (e && e.matches) preparePlayerPrint(); };
      if (printMql.addEventListener) printMql.addEventListener("change", onPrintMql);
      else if (printMql.addListener) printMql.addListener(onPrintMql);
    }
    global.__vizPreparePrint = preparePlayerPrint;

    var dotBtns = scenes.map(function (sc, sIdx) {
      var btn = el("button", "player-dot");
      btn.title = sc.title;
      var fill = el("span", "player-dot-fill");
      btn.appendChild(fill);
      btn.addEventListener("click", function () { goTo(sIdx); });
      dots.appendChild(btn);
      return { btn: btn, fill: fill };
    });

    function goTo(newIdx) {
      idx = (newIdx + scenes.length) % scenes.length;
      progress = 0;
      var sc = scenes[idx];
      stage.innerHTML = "";

      var textCol = el("div");
      if (sc.badge) textCol.appendChild(el("span", "scene-badge", sc.badge));
      textCol.appendChild(el("h2", "scene-title", sc.title));
      textCol.appendChild(el("p", "scene-explanation", sc.plainExplanation || ""));
      if (sc.takeaway) {
        var tk = el("div", "scene-takeaway");
        tk.appendChild(el("strong", "", t.takeawayLabel + " "));
        tk.appendChild(document.createTextNode(sc.takeaway));
        textCol.appendChild(tk);
      }

      var chartCol = el("div", "chart-box");
      stage.appendChild(textCol);
      stage.appendChild(chartCol);
      activeChartInst = renderChart(chartCol, sc.chart, lang);
      syncActiveTimeline(activeChartInst, sc.chart);

      runGsap(function (gsap) {
        gsap.from([textCol, chartCol], { y: 18, opacity: 0, duration: 0.55, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity" });
      });

      status.textContent = t.sceneOf.replace("{i}", L.formatNumber(idx + 1, lang)).replace("{n}", L.formatNumber(scenes.length, lang));
      dotBtns.forEach(function (d, dIdx) {
        d.btn.classList.toggle("done", dIdx < idx);
        d.btn.classList.toggle("current", dIdx === idx);
        d.fill.style.width = dIdx < idx ? "100%" : "0%";
      });
    }

    function tick(now) {
      var dt = now - lastTick;
      lastTick = now;
      if (playing && document.body.contains(shell)) {
        var scChart = (scenes[idx] && scenes[idx].chart) || {};
        var scType = scChart.type || "";
        var frameCount = (scChart.frames && scChart.frames.length)
          || (scChart.seriesData && scChart.seriesData.length)
          || (scChart.periods && scChart.periods.length)
          || 0;
        var sceneDur = (isTimelineType(scType) && frameCount > 1)
          ? Math.max(baseMs, frameCount * getSceneTimelineStepMs(scChart) + 1400)
          : (is3dType(scType) ? baseMs * 1.45 : baseMs);
        progress += (dt * speed) / sceneDur;
        if (progress >= 1) goTo(idx + 1);
        else dotBtns[idx].fill.style.width = (progress * 100).toFixed(1) + "%";
      }
      requestAnimationFrame(tick);
    }

    goTo(0);
    requestAnimationFrame(tick);

    playBtn.addEventListener("click", function () {
      playing = !playing;
      playBtn.textContent = playing ? t.pause : t.play;
      syncActiveTimeline(activeChartInst, scenes[idx] && scenes[idx].chart);
    });
    prevBtn.addEventListener("click", function () { goTo(idx - 1); });
    nextBtn.addEventListener("click", function () { goTo(idx + 1); });
    speedSelect.addEventListener("change", function () {
      speed = Number(speedSelect.value) || 1;
      syncActiveTimeline(activeChartInst, scenes[idx] && scenes[idx].chart);
    });

    document.addEventListener("keydown", function (e) {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;
      if (e.code === "Space") { e.preventDefault(); playBtn.click(); }
      else if (e.code === "ArrowRight") goTo(lang === "fa" ? idx - 1 : idx + 1);
      else if (e.code === "ArrowLeft") goTo(lang === "fa" ? idx + 1 : idx - 1);
    });
  }

  /* Mode 3: Animated Interactive BI Dashboard */
  function renderDashboardMode(main, spec, lang, kpiHost) {
    var t = UI_TEXT[lang];
    var dash = spec.dashboard || {};
    var records = dash.records || [];
    var filterDefs = dash.filters || [];
    var chartSpecs = dash.charts || [];
    var baseKpis = spec.kpis || [];
    var firstPaint = true;

    var filterBar = el("div", "dash-filters");
    var activeFilters = {};
    var selects = [];

    filterDefs.forEach(function (f) {
      var grp = el("div", "dash-filter-group");
      grp.appendChild(el("label", "", f.label + ":"));
      var sel = el("select", "dash-select");
      var optAll = el("option", "", t.allFilter);
      optAll.value = "__ALL__";
      sel.appendChild(optAll);
      (f.options || []).forEach(function (optVal) {
        var opt = el("option", "", String(optVal));
        opt.value = String(optVal);
        sel.appendChild(opt);
      });
      sel.addEventListener("change", function () {
        activeFilters[f.column] = sel.value;
        updateDashboard();
      });
      grp.appendChild(sel);
      filterBar.appendChild(grp);
      selects.push({ sel: sel, column: f.column });
    });

    var searchInput = el("input", "dash-input");
    searchInput.type = "search";
    searchInput.placeholder = t.searchPlaceholder;
    searchInput.addEventListener("input", updateDashboard);
    filterBar.appendChild(searchInput);

    var resetBtn = el("button", "viz-btn", t.resetFilters);
    resetBtn.addEventListener("click", function () {
      selects.forEach(function (s) { s.sel.value = "__ALL__"; activeFilters[s.column] = "__ALL__"; });
      searchInput.value = "";
      updateDashboard();
    });
    filterBar.appendChild(resetBtn);
    main.appendChild(filterBar);

    var grid = el("section", "dash-grid");
    main.appendChild(grid);

    var tableCard = el("section", "dash-card wide");
    tableCard.appendChild(el("h3", "dash-card-title", dash.tableTitle || t.auditTable));
    var tableHost = el("div");
    tableCard.appendChild(tableHost);
    main.appendChild(tableCard);

    function filterRecords() {
      var q = searchInput.value.trim().toLowerCase();
      return records.filter(function (row) {
        for (var col in activeFilters) {
          if (activeFilters[col] && activeFilters[col] !== "__ALL__" && String(row[col]) !== activeFilters[col]) {
            return false;
          }
        }
        if (q) {
          var hit = Object.keys(row).some(function (k) {
            return String(row[k] || "").toLowerCase().indexOf(q) !== -1;
          });
          if (!hit) return false;
        }
        return true;
      });
    }

    function aggregateChart(cSpec, filteredRows) {
      if (!cSpec.groupBy || !cSpec.valueCol) return cSpec;
      var sums = {};
      var counts = {};
      var aggMode = cSpec.agg || "sum";
      filteredRows.forEach(function (r) {
        var key = String(r[cSpec.groupBy] || "—");
        var raw = r[cSpec.valueCol];
        var num = Number(raw);
        if (!isNaN(num) && raw !== null && raw !== "") {
          sums[key] = (sums[key] || 0) + num;
          counts[key] = (counts[key] || 0) + 1;
        } else if (!counts[key]) {
          sums[key] = sums[key] || 0;
          counts[key] = counts[key] || 0;
        }
      });
      var valuesMap = {};
      var keys = Object.keys(sums);
      keys.forEach(function (k) {
        if (aggMode === "count") valuesMap[k] = counts[k];
        else if (aggMode === "avg") valuesMap[k] = counts[k] ? Math.round((sums[k] / counts[k]) * 10) / 10 : 0;
        else valuesMap[k] = Math.round(sums[k] * 100) / 100;
      });
      if (cSpec.sortBy === "time") keys.sort(function (a, b) { return L.temporalRank(a) - L.temporalRank(b); });
      else keys.sort(function (a, b) { return valuesMap[b] - valuesMap[a]; });

      if (cSpec.type === "line" || cSpec.type === "area" || cSpec.type === "bar") {
        return { type: cSpec.type, unit: cSpec.unit, labels: keys, values: keys.map(function (k) { return valuesMap[k]; }) };
      }
      return {
        type: cSpec.type || "hbar",
        unit: cSpec.unit,
        items: keys.slice(0, 12).map(function (k) { return { label: k, value: valuesMap[k] }; })
      };
    }

    function resolveDashboardKpis(filtered) {
      if (!records.length) return baseKpis;
      var isFiltered = filtered.length !== records.length;
      return baseKpis.map(function (kpi) {
        if (!kpi.sourceCol) return kpi;
        var out = Object.assign({}, kpi);
        var nums = [];
        filtered.forEach(function (r) {
          var v = Number(r[kpi.sourceCol]);
          if (r[kpi.sourceCol] !== null && r[kpi.sourceCol] !== "" && !isNaN(v)) nums.push(v);
        });
        if (!nums.length) {
          out.value = 0;
          out.deltaPct = null;
          out.deltaLabel = t.noData;
          out.sparkline = null;
          return out;
        }
        var agg = kpi.agg || "sum";
        var total = nums.reduce(function (a, b) { return a + b; }, 0);
        if (agg === "count") out.value = nums.length;
        else if (agg === "avg") out.value = Math.round((total / nums.length) * 10) / 10;
        else out.value = Math.round(total * 100) / 100;
        if (isFiltered) {
          out.deltaPct = null;
          out.deltaLabel = t.filteredRowsLabel.replace("{n}", L.formatNumber(filtered.length, lang));
          out.sparkline = null;
        }
        return out;
      });
    }

    function updateDashboard() {
      var filtered = filterRecords();
      if (kpiHost) {
        renderKpis(kpiHost, resolveDashboardKpis(filtered), lang, { replace: true, animate: firstPaint });
      }
      firstPaint = false;
      grid.innerHTML = "";
      chartSpecs.forEach(function (cSpec) {
        var card = el("article", "dash-card" + (cSpec.wide ? " wide" : ""));
        card.appendChild(el("h3", "dash-card-title", cSpec.title));
        if (records.length && !filtered.length) {
          card.appendChild(el("div", "empty-state-box", t.noData));
          grid.appendChild(card);
          return;
        }
        var box = el("div", "chart-box");
        card.appendChild(box);
        grid.appendChild(card);
        var resolved = (records.length && cSpec.groupBy) ? aggregateChart(cSpec, filtered) : cSpec;
        renderChart(box, resolved, lang);
      });
      var headers = dash.headers || (records[0] ? Object.keys(records[0]) : []);
      renderDataTable(tableHost, headers, filtered, lang);
    }

    updateDashboard();
  }

  /* Audit Drawer */
  function setupAuditDrawer(audit, lang) {
    var t = UI_TEXT[lang];
    var backdrop = el("div", "audit-backdrop");
    var drawer = el("aside", "audit-drawer");
    drawer.setAttribute("aria-label", t.auditTitle);

    var head = el("div", "audit-head");
    head.appendChild(el("h3", "dash-card-title", t.auditTitle));
    var closeBtn = el("button", "viz-btn", "✕");
    head.appendChild(closeBtn);
    drawer.appendChild(head);

    var body = el("div", "audit-body");
    var warnings = (audit && audit.warnings) || [];
    var alertBox = el("div", "audit-alert" + (warnings.length ? "" : " ok"));
    if (!warnings.length) {
      alertBox.textContent = t.auditWarningsOk;
    } else {
      alertBox.appendChild(el("strong", "", t.auditWarningsTitle + ":"));
      var ul = el("ul");
      ul.style.margin = "8px 0 0";
      ul.style.paddingInlineStart = "18px";
      warnings.forEach(function (w) { ul.appendChild(el("li", "", w)); });
      alertBox.appendChild(ul);
    }
    body.appendChild(alertBox);

    if (audit && audit.sources && audit.sources.length) {
      var srcSec = el("div");
      srcSec.appendChild(el("h4", "dash-card-title", t.auditSources));
      audit.sources.forEach(function (s) {
        var line = typeof s === "string" ? s : ((s.title || s.filename || "Source") + ((s.detail || s.description) ? " — " + (s.detail || s.description) : ""));
        srcSec.appendChild(el("div", "viz-subtitle", line));
      });
      body.appendChild(srcSec);
    }

    var notesList = (audit && ((audit.notes && audit.notes.length && audit.notes) || (audit.formulas && audit.formulas.length && audit.formulas))) || [];
    if (notesList.length) {
      var nSec = el("div");
      nSec.appendChild(el("h4", "dash-card-title", t.auditNotes));
      var nList = el("ul");
      nList.style.margin = "0";
      nList.style.paddingInlineStart = "18px";
      notesList.forEach(function (item) {
        var li = el("li");
        li.style.fontSize = "13px";
        if (typeof item === "string") {
          li.textContent = item;
        } else {
          var lbl = item.label || item.title || "";
          var txt = item.detail || item.text || item.formula || "";
          li.textContent = lbl ? (lbl + ": " + txt) : txt;
        }
        nList.appendChild(li);
      });
      nSec.appendChild(nList);
      body.appendChild(nSec);
    }

    if (audit && audit.tables && audit.tables.length) {
      audit.tables.forEach(function (tbl) {
        var tSec = el("div");
        tSec.appendChild(el("h4", "dash-card-title", t.auditTable + (tbl.name ? " — " + tbl.name : "")));
        var tHost = el("div");
        renderDataTable(tHost, tbl.headers || [], tbl.rows || [], lang);
        tSec.appendChild(tHost);
        body.appendChild(tSec);
      });
    }

    drawer.appendChild(body);
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("tabindex", "-1");
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    var lastTrigger = null;
    function open(triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      backdrop.classList.add("open");
      drawer.classList.add("open");
      closeBtn.focus();
    }
    function close() {
      backdrop.classList.remove("open");
      drawer.classList.remove("open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        try { lastTrigger.focus(); } catch (e) {}
      }
    }
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        close();
      }
    });
    return { open: open, close: close };
  }

  /* Bootstrap */
  function initReport() {
    var rawScript = document.getElementById("viz-story-data");
    if (!rawScript) return;
    var spec = JSON.parse(rawScript.textContent || "{}");
    var meta = spec.meta || {};
    var lang = meta.language === "en" ? "en" : "fa";
    var t = UI_TEXT[lang];

    var rawAuditScript = document.getElementById("report-audit-data");
    var domAudit = {};
    if (rawAuditScript && rawAuditScript.textContent && rawAuditScript.textContent.trim()) {
      try { domAudit = JSON.parse(rawAuditScript.textContent); } catch (e) {}
    }
    var auditData = Object.assign({}, domAudit, spec.audit || {});

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.direction || (lang === "fa" ? "rtl" : "ltr");

    var drawerCtrl = setupAuditDrawer(auditData, lang);

    var titleEl = document.getElementById("viz-report-title");
    if (titleEl) titleEl.textContent = meta.title || "Report";
    var orgEl = document.getElementById("viz-org-name");
    if (orgEl) orgEl.textContent = (meta.branding && meta.branding.orgName) || "";
    var logoSlot = document.getElementById("viz-logo-slot");
    if (logoSlot && meta.branding && meta.branding.logoSvg) {
      var safeLogo = sanitizeSvg(meta.branding.logoSvg);
      if (safeLogo) {
        logoSlot.innerHTML = "";
        logoSlot.appendChild(safeLogo);
      }
    }

    var btnFull = document.getElementById("btn-fullscreen");
    var btnPrint = document.getElementById("btn-print");
    var btnAudit = document.getElementById("btn-audit");

    if (btnFull) {
      btnFull.querySelector("span").textContent = t.fullscreen;
      btnFull.addEventListener("click", function () {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
          btnFull.querySelector("span").textContent = t.exitFullscreen;
        } else {
          document.exitFullscreen && document.exitFullscreen();
          btnFull.querySelector("span").textContent = t.fullscreen;
        }
      });
    }
    if (btnPrint) {
      btnPrint.querySelector("span").textContent = t.print;
      btnPrint.addEventListener("click", function () {
        if (typeof global.__vizPreparePrint === "function") global.__vizPreparePrint();
        global.print();
      });
    }
    if (btnAudit) {
      btnAudit.querySelector("span").textContent = t.audit;
      var warnCount = (auditData.warnings && auditData.warnings.length) || 0;
      if (warnCount > 0) btnAudit.appendChild(el("span", "viz-badge-warn", L.formatNumber(warnCount, lang)));
      btnAudit.addEventListener("click", function () { drawerCtrl.open(btnAudit); });
    }

    var main = document.getElementById("viz-main");
    if (!main) return;
    main.innerHTML = "";

    var hero = el("section", "viz-hero");
    var heroMeta = el("div", "viz-hero-meta");
    var modeName = meta.mode === "player" ? t.playerMode : (meta.mode === "dashboard" ? t.dashboardMode : t.storyMode);
    heroMeta.appendChild(el("span", "viz-mode-pill", modeName));
    if (meta.periodLabel) heroMeta.appendChild(el("span", "viz-subtitle", meta.periodLabel));
    hero.appendChild(heroMeta);
    if (meta.subtitle) hero.appendChild(el("p", "viz-subtitle", meta.subtitle));
    main.appendChild(hero);

    runGsap(function (gsap) {
      gsap.from(hero, { y: 16, opacity: 0, duration: 0.55, ease: "power3.out", clearProps: "transform,opacity" });
    });

    if (meta.mode === "dashboard") {
      var dashKpiHost = el("div", "dash-kpi-host");
      main.appendChild(dashKpiHost);
      renderDashboardMode(main, spec, lang, dashKpiHost);
    } else {
      renderKpis(main, spec.kpis || [], lang);
      if (meta.mode === "player") renderPlayerMode(main, spec, lang);
      else renderStoryMode(main, spec, lang);
    }
  }

  global.VizMotion = {
    initReport: initReport,
    renderChart: renderChart,
    renderKpis: renderKpis,
    refreshAllChartsTheme: refreshAllChartsTheme
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initReport);
  } else {
    initReport();
  }
})(window);
