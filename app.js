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
      "header.title": "Trung tâm Tải về — Revit 2024",
      "hero.status.loading": "Đang kiểm tra bản mới nhất...",
      "hero.status.live": "Phiên bản mới nhất (GitHub Releases)",
      "hero.status.fallback": "Phiên bản ổn định (Dữ liệu dự phòng)",
      "hero.heading": "Mushroom Tools cho Autodesk Revit 2024",
      "hero.subtitle":
        "Bộ công cụ kiến trúc chuyên sâu với giao diện Dark Glass đồng bộ Ribbon, hỗ trợ Lọc View 3D, Trace & Reference và kết nối Revit MCP.",
      "hero.installerSub": "Bộ cài Windows",
      "hero.zipPrefix": "Hoặc tải gói nén (.zip):",
      "install.title": "Hướng dẫn cài đặt (3 bước)",
      "install.step1.title": "Đóng hoàn toàn Revit",
      "install.step1.desc":
        "Thoát hết các cửa sổ Autodesk Revit 2024 trước khi chạy file cài đặt để đảm bảo nạp đầy đủ thư viện.",
      "install.step2.title": "Vượt Windows SmartScreen",
      "install.step2.desc":
        "Nếu Windows hiện thông báo bảo vệ, bấm <kbd>More info</kbd> → chọn <kbd>Run anyway</kbd> để tiến hành cài đặt.",
      "install.step3.title": "Chọn Always Load trong Revit",
      "install.step3.desc":
        "Mở lại Revit 2024. Khi hộp thoại xác nhận Add-in xuất hiện, bấm <kbd>Always Load</kbd> để kích hoạt tab Mushroom Tools.",
      "req.title": "Yêu cầu hệ thống",
      "req.revit.label": "Phần mềm BIM",
      "req.os.label": "Hệ điều hành",
      "req.update.label": "Cập nhật tự động",
      "req.update.value": "Tích hợp kiểm tra phiên bản mới trong Cài Đặt",
      "req.note":
        "Cài đặt trực tiếp vào thư mục Addins 2024 của người dùng hiện tại, không xung đột dự án cũ.",
      "notes.title": "Ghi chú phát hành",
      "notes.viewOnGithub": "Xem trên GitHub →",
      "notes.empty": "Chưa có ghi chú phát hành chi tiết cho phiên bản này.",
      "footer.allReleases": "Tất cả phiên bản"
    },
    en: {
      "header.title": "Download Center — Revit 2024",
      "hero.status.loading": "Checking latest release...",
      "hero.status.live": "Latest Release (GitHub Releases)",
      "hero.status.fallback": "Stable Release (Fallback Data)",
      "hero.heading": "Mushroom Tools for Autodesk Revit 2024",
      "hero.subtitle":
        "Architectural productivity suite for Revit 2024 featuring a Dark Glass Ribbon & WPF shell, 3D View Filter, Trace & Reference, and Revit MCP Bridge.",
      "hero.installerSub": "Windows Installer",
      "hero.zipPrefix": "Or download archive (.zip):",
      "install.title": "3-Step Installation Guide",
      "install.step1.title": "Close Revit Completely",
      "install.step1.desc":
        "Exit all Autodesk Revit 2024 windows before running the installer so every assembly deploys cleanly.",
      "install.step2.title": "Bypass Windows SmartScreen",
      "install.step2.desc":
        "If Windows Defender SmartScreen appears, click <kbd>More info</kbd> → <kbd>Run anyway</kbd> to start setup.",
      "install.step3.title": "Select Always Load in Revit",
      "install.step3.desc":
        "Reopen Revit 2024. When the Add-in security prompt appears, choose <kbd>Always Load</kbd> to enable the Mushroom Tools tab.",
      "req.title": "System Requirements",
      "req.revit.label": "BIM Host",
      "req.os.label": "Operating System",
      "req.update.label": "Auto-Updates",
      "req.update.value": "Built-in update checker inside Mushroom Settings",
      "req.note":
        "Installs cleanly into the current user's Revit 2024 Addins folder without modifying existing projects.",
      "notes.title": "Release Notes",
      "notes.viewOnGithub": "View on GitHub →",
      "notes.empty": "No detailed release notes provided for this version.",
      "footer.allReleases": "All Releases"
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
    const exeName = (exeAsset && exeAsset.name) || expectedExeName;
    const exeSize = exeAsset && exeAsset.size ? formatBytes(exeAsset.size) : "1.29 MB";

    const zipUrl =
      (zipAsset && zipAsset.browser_download_url) ||
      `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/${tag}/${expectedZipName}`;
    const zipName = (zipAsset && zipAsset.name) || expectedZipName;
    const zipSize = zipAsset && zipAsset.size ? formatBytes(zipAsset.size) : "863 KB";

    const formattedDate = formatDate(release.published_at, currentLang);

    document.getElementById("release-version-badge").textContent = tag;
    document.getElementById("release-date-badge").textContent = formattedDate;

    const primaryBtn = document.getElementById("primary-download-btn");
    primaryBtn.href = exeUrl;
    document.getElementById("primary-btn-label").textContent = exeName;
    document.getElementById("primary-btn-sub").textContent = `${I18N[currentLang]["hero.installerSub"]} • ${exeSize}`;

    const zipLink = document.getElementById("zip-download-link");
    zipLink.href = zipUrl;
    document.getElementById("zip-filename").textContent = zipName;
    document.getElementById("zip-size").textContent = `(${zipSize})`;

    document.getElementById("release-page-link").href =
      release.html_url || `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest`;
    document.getElementById("notes-release-name").textContent =
      release.name || `Mushroom Revit 2024 ${tag}`;
    document.getElementById("notes-release-date").textContent = formattedDate;

    const statusPill = document.getElementById("release-status-pill");
    const statusText = document.getElementById("release-status-text");
    if (isLoading) {
      statusPill.classList.remove("is-fallback");
      statusText.textContent = I18N[currentLang]["hero.status.loading"];
    } else if (isLiveRelease) {
      statusPill.classList.remove("is-fallback");
      statusText.textContent = I18N[currentLang]["hero.status.live"];
    } else {
      statusPill.classList.add("is-fallback");
      statusText.textContent = I18N[currentLang]["hero.status.fallback"];
    }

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
