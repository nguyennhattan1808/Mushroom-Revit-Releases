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

  const SCREENSHOT_TABS = {
    ribbon: {
      src: "./assets/screenshots/tab-ribbon.png",
      pathText: "assets/screenshots/tab-ribbon.png",
      viTitle: "Khung chờ ảnh chụp thanh Ribbon Mushroom Tools",
      enTitle: "Screenshot slot: Mushroom Tools Ribbon",
      alt: "Mushroom Tools Ribbon in Autodesk Revit 2024"
    },
    quick3d: {
      src: "./assets/screenshots/tab-quick3d.png",
      pathText: "assets/screenshots/tab-quick3d.png",
      viTitle: "Khung chờ ảnh chụp công cụ Lọc View 3D & Mini-Bar",
      enTitle: "Screenshot slot: 3D View Filter & Mini-Bar",
      alt: "3D View Filter and Mini-Bar in Autodesk Revit 2024"
    },
    cadlink: {
      src: "./assets/screenshots/tab-cadlink.png",
      pathText: "assets/screenshots/tab-cadlink.png",
      viTitle: "Khung chờ ảnh chụp công cụ Quản lý Hiển thị Link CAD",
      enTitle: "Screenshot slot: CAD Link Display & Presets",
      alt: "CAD Link Display Manager in Autodesk Revit 2024"
    },
    mcp: {
      src: "./assets/screenshots/tab-mcp.png",
      pathText: "assets/screenshots/tab-mcp.png",
      viTitle: "Khung chờ ảnh chụp bảng điều khiển Revit MCP Bridge",
      enTitle: "Screenshot slot: Revit MCP Bridge Console",
      alt: "Revit MCP Bridge Console in Autodesk Revit 2024"
    }
  };

  const I18N = {
    vi: {
      "nav.features": "Tính năng",
      "nav.showcase": "Giao diện",
      "nav.install": "Cài đặt",
      "nav.notes": "Ghi chú",
      "hero.status.loading": "Đang kiểm tra...",
      "hero.status.live": "Phiên bản mới nhất",
      "hero.status.fallback": "Phiên bản ổn định",
      "hero.heading": "Mushroom Tools cho Autodesk Revit 2024",
      "hero.subtitle": "Bộ công cụ kiến trúc giao diện Dark Glass dành riêng cho Revit 2024.",
      "hero.installerSub": "Bộ cài Windows",
      "shot.hero.placeholderTitle": "Khung chờ ảnh chụp thực tế từ Revit 2024",
      "shot.zoom": "Phóng to",
      "features.heading": "Tính năng chính",
      "features.cad.title": "Quản lý Hiển thị Link CAD",
      "features.cad.desc": "Bật/tắt nhanh Link theo View và áp dụng preset hiển thị đồng bộ.",
      "features.q3d.title": "Lọc View 3D & Mini-Bar",
      "features.q3d.desc": "Lọc nhanh View 3D theo tầng, phạm vi cắt và danh mục đối tượng.",
      "features.mcp.title": "Revit MCP Bridge",
      "features.mcp.desc": "Kết nối AI Client cục bộ an toàn để đọc và thao tác mô hình Revit.",
      "features.sys.title": "Đồng bộ Giao diện & Cập nhật",
      "features.sys.desc": "Đồng bộ giao diện Sáng/Tối, song ngữ Việt–Anh và cập nhật tự động.",
      "showcase.heading": "Giao diện thực tế trên Revit 2024",
      "showcase.tab.ribbon": "Ribbon",
      "showcase.tab.quick3d": "Lọc View 3D",
      "showcase.tab.cadlink": "Link CAD",
      "showcase.tab.mcp": "Revit MCP",
      "install.title": "Hướng dẫn cài đặt (3 bước)",
      "install.step1.title": "Đóng hoàn toàn Revit",
      "install.step1.desc": "Thoát hết Autodesk Revit 2024 trước khi chạy bộ cài.",
      "install.step2.title": "Vượt Windows SmartScreen",
      "install.step2.desc": "Nếu có cảnh báo, bấm <kbd>More info</kbd> → <kbd>Run anyway</kbd>.",
      "install.step3.title": "Chọn Always Load trong Revit",
      "install.step3.desc": "Mở lại Revit 2024 và bấm <kbd>Always Load</kbd> khi được hỏi.",
      "req.title": "Yêu cầu hệ thống",
      "req.revit.label": "Phần mềm BIM",
      "req.os.label": "Hệ điều hành",
      "req.update.label": "Cập nhật",
      "req.update.value": "Tích hợp kiểm tra bản mới trong Cài Đặt",
      "notes.title": "Ghi chú phát hành",
      "notes.viewOnGithub": "Xem trên GitHub →",
      "notes.empty": "Chưa có ghi chú phát hành chi tiết cho phiên bản này.",
      "footer.allReleases": "Tất cả phiên bản",
      "footer.minimalVersion": "Bản tải tối giản (v1)"
    },
    en: {
      "nav.features": "Features",
      "nav.showcase": "Preview",
      "nav.install": "Install",
      "nav.notes": "Notes",
      "hero.status.loading": "Checking...",
      "hero.status.live": "Latest Release",
      "hero.status.fallback": "Stable Release",
      "hero.heading": "Mushroom Tools for Autodesk Revit 2024",
      "hero.subtitle": "Dark Glass architectural toolset built for Autodesk Revit 2024.",
      "hero.installerSub": "Windows Installer",
      "shot.hero.placeholderTitle": "Screenshot slot for real Revit 2024 capture",
      "shot.zoom": "Zoom",
      "features.heading": "Core Features",
      "features.cad.title": "CAD Link Display",
      "features.cad.desc": "Toggle linked CAD files per view and apply shared display presets.",
      "features.q3d.title": "3D View Filter & Mini-Bar",
      "features.q3d.desc": "Filter 3D views by level, section box, and model categories.",
      "features.mcp.title": "Revit MCP Bridge",
      "features.mcp.desc": "Secure local HTTP bridge for AI clients to read and edit Revit models.",
      "features.sys.title": "Theme Sync & Auto-Update",
      "features.sys.desc": "Light/Dark Ribbon sync, bilingual UI, and built-in release updates.",
      "showcase.heading": "Real Interface in Revit 2024",
      "showcase.tab.ribbon": "Ribbon",
      "showcase.tab.quick3d": "3D Filter",
      "showcase.tab.cadlink": "CAD Link",
      "showcase.tab.mcp": "Revit MCP",
      "install.title": "3-Step Installation Guide",
      "install.step1.title": "Close Revit Completely",
      "install.step1.desc": "Exit Autodesk Revit 2024 before running the installer.",
      "install.step2.title": "Bypass Windows SmartScreen",
      "install.step2.desc": "If prompted, click <kbd>More info</kbd> → <kbd>Run anyway</kbd>.",
      "install.step3.title": "Select Always Load in Revit",
      "install.step3.desc": "Reopen Revit 2024 and choose <kbd>Always Load</kbd> when prompted.",
      "req.title": "System Requirements",
      "req.revit.label": "BIM Host",
      "req.os.label": "Operating System",
      "req.update.label": "Updates",
      "req.update.value": "Built-in update checker inside Settings",
      "notes.title": "Release Notes",
      "notes.viewOnGithub": "View on GitHub →",
      "notes.empty": "No detailed release notes provided for this version.",
      "footer.allReleases": "All Releases",
      "footer.minimalVersion": "Minimal Download Page (v1)"
    }
  };

  let currentLang = localStorage.getItem("mushroom_lang") === "en" ? "en" : "vi";
  let currentRelease = FALLBACK_RELEASE;
  let isLiveRelease = false;
  let isLoading = true;
  let activeTabKey = "ribbon";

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
    document.getElementById("zip-size").textContent = zipSize;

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

  function wireShotFrame(frameEl, imgEl) {
    imgEl.addEventListener("load", () => {
      if (imgEl.naturalWidth > 0) {
        frameEl.classList.remove("is-missing");
      }
    });
    imgEl.addEventListener("error", () => {
      frameEl.classList.add("is-missing");
    });
    if (imgEl.complete) {
      if (imgEl.naturalWidth === 0) {
        frameEl.classList.add("is-missing");
      } else {
        frameEl.classList.remove("is-missing");
      }
    }
  }

  function updateShowcaseTab(tabKey) {
    const cfg = SCREENSHOT_TABS[tabKey] || SCREENSHOT_TABS.ribbon;
    activeTabKey = tabKey;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-tab") === tabKey;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    const frameEl = document.getElementById("showcase-shot-frame");
    const imgEl = document.getElementById("showcase-shot-img");
    document.getElementById("showcase-ph-title").textContent =
      currentLang === "vi" ? cfg.viTitle : cfg.enTitle;
    document.getElementById("showcase-ph-path").textContent = cfg.pathText;

    frameEl.classList.remove("is-missing");
    imgEl.alt = cfg.alt;
    imgEl.src = cfg.src;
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

    updateShowcaseTab(activeTabKey);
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

  // Screenshot frame listeners & Lightbox
  wireShotFrame(
    document.getElementById("hero-shot-frame"),
    document.getElementById("hero-shot-img")
  );
  wireShotFrame(
    document.getElementById("showcase-shot-frame"),
    document.getElementById("showcase-shot-img")
  );

  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  const modalClose = document.getElementById("lightbox-close");

  function openLightbox(imgEl) {
    if (!imgEl || imgEl.naturalWidth === 0) return;
    modalImg.src = imgEl.src;
    modalImg.alt = imgEl.alt;
    modal.hidden = false;
  }

  function closeLightbox() {
    modal.hidden = true;
    modalImg.src = "";
  }

  document.querySelectorAll("[data-zoom-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-zoom-target");
      openLightbox(document.getElementById(targetId));
    });
  });

  ["hero-shot-img", "showcase-shot-img"].forEach((id) => {
    const img = document.getElementById(id);
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => openLightbox(img));
  });

  modalClose.addEventListener("click", closeLightbox);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeLightbox();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateShowcaseTab(btn.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  applyLanguage(currentLang);
  fetchLatestRelease();
})();
