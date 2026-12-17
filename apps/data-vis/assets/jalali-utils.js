/* VizLocale: Zero-dependency Persian/English number formatting & Jalali date utilities */
(function (global) {
  "use strict";

  var FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  var FA_MONTHS = [
    "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
    "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
  ];
  var EN_MONTHS = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
    "jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"
  ];

  function toPersianDigits(input) {
    return String(input).replace(/\d/g, function (d) {
      return FA_DIGITS[Number(d)];
    });
  }

  function toAsciiDigits(input) {
    return String(input)
      .replace(/[۰-۹]/g, function (ch) {
        return String(FA_DIGITS.indexOf(ch));
      })
      .replace(/[٠-٩]/g, function (ch) {
        return String(ch.charCodeAt(0) - 1632);
      });
  }

  function formatNumber(num, lang, maxDecimals) {
    if (num === null || num === undefined || isNaN(Number(num))) return "—";
    var val = Number(num);
    var dec = typeof maxDecimals === "number" ? maxDecimals : (Math.abs(val % 1) > 0.001 ? 2 : 0);
    try {
      var locale = lang === "fa" ? "fa-IR" : "en-US";
      return new Intl.NumberFormat(locale, {
        maximumFractionDigits: dec
      }).format(val);
    } catch (e) {
      var fixed = dec > 0 ? val.toFixed(dec).replace(/\.?0+$/, "") : String(Math.round(val));
      var parts = fixed.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, lang === "fa" ? "٬" : ",");
      var joined = parts.join(lang === "fa" ? "٫" : ".");
      return lang === "fa" ? toPersianDigits(joined) : joined;
    }
  }

  function formatCompact(num, lang) {
    if (num === null || num === undefined || isNaN(Number(num))) return "—";
    var val = Number(num);
    var abs = Math.abs(val);
    var sign = val < 0 ? "-" : "";
    if (lang === "fa") {
      if (abs >= 1e9) return sign + formatNumber(abs / 1e9, "fa", 2) + " میلیارد";
      if (abs >= 1e6) return sign + formatNumber(abs / 1e6, "fa", 2) + " میلیون";
      if (abs >= 1e4) return sign + formatNumber(abs / 1e3, "fa", 1) + " هزار";
      return formatNumber(val, "fa");
    }
    if (abs >= 1e9) return sign + formatNumber(abs / 1e9, "en", 2) + "B";
    if (abs >= 1e6) return sign + formatNumber(abs / 1e6, "en", 2) + "M";
    if (abs >= 1e4) return sign + formatNumber(abs / 1e3, "en", 1) + "K";
    return formatNumber(val, "en");
  }

  function gregorianToJalali(gy, gm, gd) {
    var g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    var gy2 = gm > 2 ? gy + 1 : gy;
    var days =
      355666 +
      365 * gy +
      Math.floor((gy2 + 3) / 4) -
      Math.floor((gy2 + 99) / 100) +
      Math.floor((gy2 + 399) / 400) +
      gd +
      g_d_m[gm - 1];
    var jy = -1595 + 33 * Math.floor(days / 12053);
    days %= 12053;
    jy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if (days > 365) {
      jy += Math.floor((days - 1) / 365);
      days = (days - 1) % 365;
    }
    var jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
    var jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
    return { jy: jy, jm: jm, jd: jd };
  }

  function formatDateLabel(raw, lang) {
    var str = String(raw || "").trim();
    if (!str) return "";
    if (lang !== "fa") return str;
    var ascii = toAsciiDigits(str);
    var isoMatch = ascii.match(/^(\d{4})[-/](\d{1,2})(?:[-/](\d{1,2}))?$/);
    if (isoMatch) {
      var year = Number(isoMatch[1]);
      var month = Number(isoMatch[2]);
      var day = Number(isoMatch[3] || 1);
      if (year >= 1900 && year <= 2150) {
        var j = gregorianToJalali(year, month, day);
        if (!isoMatch[3]) {
          return FA_MONTHS[j.jm - 1] + " " + toPersianDigits(j.jy);
        }
        return (
          toPersianDigits(j.jy) +
          "/" +
          toPersianDigits(String(j.jm).padStart(2, "0")) +
          "/" +
          toPersianDigits(String(j.jd).padStart(2, "0"))
        );
      }
      return toPersianDigits(str);
    }
    return toPersianDigits(str);
  }

  var FA_SEASONS = [
    ["بهار", 1],
    ["تابستان", 2],
    ["پاییز", 3],
    ["پائیز", 3],
    ["زمستان", 4]
  ];
  var FA_ORDINALS = [
    ["اول", 1],
    ["نخست", 1],
    ["دوم", 2],
    ["سوم", 3],
    ["چهارم", 4]
  ];

  function temporalRank(label) {
    var s = toAsciiDigits(String(label || "")).replace(/\u064a/g, "ی").replace(/\u0643/g, "ک").trim().toLowerCase();
    var faYr = s.match(/(13\d{2}|14\d{2})/);
    var enYr = s.match(/(19\d{2}|20\d{2})/);

    for (var i = 0; i < FA_MONTHS.length; i++) {
      if (s.indexOf(FA_MONTHS[i]) !== -1) {
        return (faYr ? Number(faYr[1]) * 100 : 0) + (i + 1);
      }
    }
    for (var fs = 0; fs < FA_SEASONS.length; fs++) {
      if (s.indexOf(FA_SEASONS[fs][0]) !== -1) {
        return (faYr ? Number(faYr[1]) * 100 : 0) + FA_SEASONS[fs][1];
      }
    }
    var faslNum = s.match(/(?:فصل|سه[\s\u200c]*ماهه)\s*([1-4])/);
    if (faslNum) {
      return (faYr ? Number(faYr[1]) * 100 : 0) + Number(faslNum[1]);
    }
    if (s.indexOf("فصل") !== -1 || s.indexOf("سه ماهه") !== -1 || s.indexOf("سه‌ماهه") !== -1) {
      for (var fo = 0; fo < FA_ORDINALS.length; fo++) {
        if (s.indexOf(FA_ORDINALS[fo][0]) !== -1) {
          return (faYr ? Number(faYr[1]) * 100 : 0) + FA_ORDINALS[fo][1];
        }
      }
    }
    for (var j = 0; j < EN_MONTHS.length; j++) {
      if (s.indexOf(EN_MONTHS[j]) !== -1) {
        return (enYr ? Number(enYr[1]) * 100 : 0) + ((j % 12) + 1);
      }
    }
    var m = s.match(/^(\d{4})[-/](\d{1,2})(?:[-/](\d{1,2}))?$/);
    if (m) return Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3] || 0);
    var q = s.match(/q([1-4])/);
    if (q) return (enYr ? Number(enYr[1]) * 100 : 0) + Number(q[1]);
    return Number.MAX_SAFE_INTEGER;
  }

  global.VizLocale = {
    FA_MONTHS: FA_MONTHS,
    toPersianDigits: toPersianDigits,
    toAsciiDigits: toAsciiDigits,
    formatNumber: formatNumber,
    formatCompact: formatCompact,
    gregorianToJalali: gregorianToJalali,
    formatDateLabel: formatDateLabel,
    temporalRank: temporalRank
  };
})(window);
