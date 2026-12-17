(function () {
  "use strict";

  const REPO_OWNER = "nguyennhattan1808";
  const REPO_NAME = "Mushroom-Revit-Releases";
  const LATEST_API_URL = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;

  const FALLBACK_RELEASE = {
    tag_name: "v1.0.2",
    name: "Mushroom Revit 2024 v1.0.2",
    published_at: "2026-12-16T10:32:55Z",
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v1.0.2`,
    body: "- Phát hành Mushroom Revit 2024 phiên bản 1.0.2 (Stable).",
    assets: [
      {
        name: "Mushroom-Revit2024-Setup-v1.0.2.exe",
        size: 1349632,
        browser_download_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/v1.0.2/Mushroom-Revit2024-Setup-v1.0.2.exe`
      },
      {
        name: "Mushroom-Revit2024-Setup-v1.0.2.zip",
        size: 883437,
        browser_download_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/v1.0.2/Mushroom-Revit2024-Setup-v1.0.2.zip`
      }
    ]
  };

  const I18N = {
    vi: {
      "nav.features": "Tính năng",
      "nav.install": "Cài đặt",
      "nav.notes": "Ghi chú",
      "hero.status.loading": "Đang kiểm tra...",
      "hero.status.live": "Phiên bản mới nhất",
      "hero.status.fallback": "Phiên bản ổn định",
      "hero.heading": "Mushroom Tools cho Autodesk Revit 2024",
      "hero.subtitle": "Tăng tốc quy trình BIM kiến trúc với Dark Glass Ribbon & bộ công cụ WPF hiện đại.",
      "hero.exeLabel": "Tải bộ cài đặt (.exe)",
      "hero.zipLabel": "Gói nén (.zip)",
      "features.heading": "Tính năng nổi bật trong phiên bản hiện tại",
      "features.cad.title": "Quản lý Hiển thị Link CAD",
      "features.cad.desc": "Bật/tắt nhanh Link theo từng View và áp dụng preset hiển thị đồng bộ.",
      "features.q3d.title": "Lọc View 3D & Mini-Bar",
      "features.q3d.desc": "Lọc nhanh View 3D theo tầng, phạm vi cắt và danh mục đối tượng.",
      "features.mcp.title": "Revit MCP Bridge (AI)",
      "features.mcp.desc": "Cầu nối HTTP bảo mật Bearer Token cho phép AI đọc và thao tác mô hình.",
      "features.sys.title": "Đồng bộ Giao diện & Tự cập nhật",
      "features.sys.desc": "Đồng bộ Ribbon Sáng/Tối, song ngữ Việt–Anh và kiểm tra cập nhật trong Cài Đặt.",
      "preview.heading": "Giao diện đồng bộ Dark Glass",
      "install.title": "Hướng dẫn cài đặt 3 bước",
      "install.step1.title": "Đóng Revit 2024",
      "install.step1.desc": "Đảm bảo đã thoát toàn bộ cửa sổ Revit trước khi cài.",
      "install.step2.title": "Vượt SmartScreen: More info → Run anyway",
      "install.step2.desc": "Nhấn <kbd>More info</kbd> rồi chọn <kbd>Run anyway</kbd> để tiếp tục.",
      "install.step3.title": "Chọn Always Load trong Revit",
      "install.step3.desc": "Mở lại Revit 2024 và xác nhận <kbd>Always Load</kbd>.",
      "req.title": "Yêu cầu hệ thống",
      "req.autoUpdate": "Tự động cập nhật & Đồng bộ hóa",
      "notes.title": "Ghi chú phát hành",
      "notes.viewOnGithub": "Xem trên GitHub →",
      "notes.empty": "Chưa có ghi chú phát hành chi tiết cho phiên bản này.",
      "footer.allReleases": "GitHub Releases",
      "footer.copyright": "© 2026 — Được phát triển bởi Nguyễn Nhật Tân"
    },
    en: {
      "nav.features": "Features",
      "nav.install": "Install",
      "nav.notes": "Release Notes",
      "hero.status.loading": "Checking...",
      "hero.status.live": "Latest Release",
      "hero.status.fallback": "Stable Release",
      "hero.heading": "Mushroom Tools for Autodesk Revit 2024",
      "hero.subtitle": "Accelerate architectural BIM workflows with a Dark Glass Ribbon and modern WPF tools.",
      "hero.exeLabel": "Download Installer (.exe)",
      "hero.zipLabel": "Archive (.zip)",
      "features.heading": "Core Features in Current Release",
      "features.cad.title": "CAD Link Display",
      "features.cad.desc": "Toggle linked CAD files per view and apply shared display presets.",
      "features.q3d.title": "3D View Filter & Mini-Bar",
      "features.q3d.desc": "Filter 3D views by level, section box, and model categories.",
      "features.mcp.title": "Revit MCP Bridge (AI)",
      "features.mcp.desc": "Secure local HTTP bridge with Bearer Token auth for AI model access.",
      "features.sys.title": "Theme Sync & Auto-Update",
      "features.sys.desc": "Light/Dark Ribbon sync, bilingual UI, and built-in release updates.",
      "preview.heading": "Unified Dark Glass Interface",
      "install.title": "3-Step Installation Guide",
      "install.step1.title": "Close Revit 2024",
      "install.step1.desc": "Make sure all Revit windows are closed before installing.",
      "install.step2.title": "Bypass SmartScreen: More info → Run anyway",
      "install.step2.desc": "Click <kbd>More info</kbd> then choose <kbd>Run anyway</kbd> to proceed.",
      "install.step3.title": "Select Always Load in Revit",
      "install.step3.desc": "Reopen Revit 2024 and confirm <kbd>Always Load</kbd>.",
      "req.title": "System Requirements",
      "req.autoUpdate": "Auto-Update & Theme Synchronization",
      "notes.title": "Release Notes",
      "notes.viewOnGithub": "View on GitHub →",
      "notes.empty": "No detailed release notes provided for this version.",
      "footer.allReleases": "GitHub Releases",
      "footer.copyright": "© 2026 — Developed by Nguyen Nhat Tan"
    }
  };

  let currentLang = localStorage.getItem("mushroom_lang") === "en" ? "en" : "vi";
  let currentRelease = FALLBACK_RELEASE;
  let isLiveRelease = false;
  let isLoading = true;

  function formatBytes(bytes) {
    if (!bytes || Number.isNaN(bytes)) return "";
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function formatDate(isoString, lang) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return date.toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });
  }

  function stripLeadingV(tag) {
    return (tag || "1.0.2").replace(/^v/i, "");
  }

  function appendFormattedInline(parent, text) {
    const tokenPattern = /(`[^`]+`|\*\*[^*]+\*\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = tokenPattern.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const token = match[0];
      if (token.startsWith("`") && token.endsWith("`")) {
        const code = document.createElement("code");
        code.textContent = token.slice(1, -1);
        parent.appendChild(code);
      } else if (token.startsWith("**") && token.endsWith("**")) {
        const strong = document.createElement("strong");
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      }
      lastIndex = tokenPattern.lastIndex;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function renderReleaseNotes(bodyText) {
    const container = document.getElementById("release-notes-body");
    container.textContent = "";

    const raw = (bodyText || "").trim();
    if (!raw) {
      const p = document.createElement("p");
      p.textContent = I18N[currentLang]["notes.empty"];
      container.appendChild(p);
      return;
    }

    const lines = raw.split(/\r?\n/);
    let currentList = null;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        currentList = null;
        continue;
      }

      if (/^[-*•]\s+/.test(line)) {
        if (!currentList) {
          currentList = document.createElement("ul");
          container.appendChild(currentList);
        }
        const li = document.createElement("li");
        appendFormattedInline(li, line.replace(/^[-*•]\s+/, ""));
        currentList.appendChild(li);
      } else {
        currentList = null;
        const p = document.createElement("p");
        appendFormattedInline(p, line.replace(/^#+\s+/, ""));
        container.appendChild(p);
      }
    }
  }

  function renderRelease() {
    const release = currentRelease || FALLBACK_RELEASE;
    const tag = release.tag_name || "v1.0.2";
    const ver = stripLeadingV(tag);
    const assets = Array.isArray(release.assets) ? release.assets : [];

    const expectedExeName = `Mushroom-Revit2024-Setup-v${ver}.exe`;
    const expectedZipName = `Mushroom-Revit2024-Setup-v${ver}.zip`;

    const exeAsset =
      assets.find((a) => a.name && a.name.toLowerCase() === expectedExeName.toLowerCase()) ||
      assets.find((a) => a.name && a.name.toLowerCase().endsWith(".exe"));

    const zipAsset =
      assets.find((a) => a.name && a.name.toLowerCase() === expectedZipName.toLowerCase()) ||
      assets.find(
        (a) =>
          a.name &&
          a.name.toLowerCase().includes("setup") &&
          a.name.toLowerCase().endsWith(".zip")
      );

    const exeUrl =
      (exeAsset && exeAsset.browser_download_url) ||
      `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/${tag}/${expectedExeName}`;
    const exeSize = exeAsset && exeAsset.size ? formatBytes(exeAsset.size) : "1.29 MB";

    const zipUrl =
      (zipAsset && zipAsset.browser_download_url) ||
      `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/${tag}/${expectedZipName}`;
    const zipSize = zipAsset && zipAsset.size ? formatBytes(zipAsset.size) : "863 KB";

    const formattedDate = formatDate(release.published_at, currentLang);

    document.getElementById("release-date-badge").textContent = formattedDate;
    document.getElementById("notes-tag-inline").textContent = tag;
    document.getElementById("strip-mw-version").textContent = `MushroomWindow ${tag}`;

    const primaryBtn = document.getElementById("primary-download-btn");
    primaryBtn.href = exeUrl;
    primaryBtn.title = (exeAsset && exeAsset.name) || expectedExeName;
    document.getElementById("primary-btn-text").textContent = `${I18N[currentLang]["hero.exeLabel"]} • ${exeSize}`;

    const zipLink = document.getElementById("zip-download-link");
    zipLink.href = zipUrl;
    zipLink.title = (zipAsset && zipAsset.name) || expectedZipName;
    document.getElementById("zip-btn-text").textContent = `${I18N[currentLang]["hero.zipLabel"]} • ${zipSize}`;

    document.getElementById("release-page-link").href =
      release.html_url || `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest`;

    const statusPill = document.getElementById("release-status-pill");
    const statusText = document.getElementById("release-status-text");
    let statusDesc = I18N[currentLang]["hero.status.loading"];
    if (!isLoading) {
      statusDesc = isLiveRelease
        ? I18N[currentLang]["hero.status.live"]
        : I18N[currentLang]["hero.status.fallback"];
    }
    statusPill.classList.toggle("is-fallback", !isLoading && !isLiveRelease);
    statusText.textContent = `${tag} • ${statusDesc}`;

    renderReleaseNotes(release.body);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "vi";
    localStorage.setItem("mushroom_lang", currentLang);
    document.documentElement.lang = currentLang;

    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key.startsWith("install.step") && key.endsWith(".desc")) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderRelease();
  }

  async function fetchLatestRelease() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch(LATEST_API_URL, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (data && data.tag_name) {
        currentRelease = data;
        isLiveRelease = true;
      }
    } catch (_err) {
      currentRelease = FALLBACK_RELEASE;
      isLiveRelease = false;
    } finally {
      clearTimeout(timer);
      isLoading = false;
      renderRelease();
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  applyLanguage(currentLang);
  fetchLatestRelease();
})();
